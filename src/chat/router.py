"""Intent routing: decide what KIND of message this is before answering it.

The bot used to treat every message as a factual question — retrieve group
context, then elaborate. The live logs show what that produced: `Ahahhha` got a
77-word analysis of group dynamics, `hey` got a roast aimed at the wrong person.
Handed a pile of member profiles and told to elaborate, the model picks someone
at random and riffs.

So each message is classified first, and the mode selects three things together:

    mode      retrieval        prompt                    length
    banter    none             short, in-voice           ~48 tokens
    mixed     reduced top-k    conversational            ~128 tokens
    general   none             ordinary assistant        256 tokens
    factual   full (as today)  today's elaborate prompt  256 tokens

`general` exists because `factual` used to swallow every question that was not
banter, including the ones with nothing to do with the group. "quem é melhor,
Ronaldo ou Messi?" retrieved group context and every member profile, and came
back as a sourced report about the Kaya group. A question about the world is
answered like any assistant would answer it, with no group memory attached.

`command` is not a conversational mode — it is an explicit instruction
("responde só em áudio", "/clear") handled in code rather than generated.

Classification is one small generation against the already-loaded model. It
deliberately does NOT take the GPU lock: the caller holds it for the whole turn,
so routing plus answering costs one lock acquisition, not two. That matters
because `whatsapp_server._process` DROPS a message when the lock is contended
rather than queueing it — taking the lock twice would double the drop rate in a
busy group.

The same call also rewrites the message as a **standalone question** (`Q:`),
because a follow-up is unroutable and unretrievable on its own words. The live
logs show both halves failing at once: mid-thread about Bernardo, "Muda a tua
opinião, agora que entendeste que é o bana?" was classified GENERAL — the one
mode whose prompt forbids naming a member — and "E de bater na mãe?" was embedded
into the vector store as that literal string. The rewrite is for the router and
the embedder; the model still reads the message the person actually wrote.

Any failure falls back to `factual`, i.e. exactly the previous behaviour, and a
missing `Q:` line simply leaves the raw message as the retrieval query.
"""
from __future__ import annotations

import re
import unicodedata
from dataclasses import dataclass, replace
from typing import Any, Dict, List, Optional, Sequence

BANTER = "banter"
MIXED = "mixed"
GENERAL = "general"
FACTUAL = "factual"
ROAST = "roast"
DEBATE = "debate"
MODES = (BANTER, MIXED, GENERAL, FACTUAL, ROAST, DEBATE)

CMD_AUDIO = "audio"
CMD_AUDIO_ONCE = "audio_once"
CMD_TEXT = "text"
CMD_CLEAR = "clear"
CMD_IMAGE = "image"
CMD_COUNT = "count"
CMD_STATS = "stats"
CMD_RECAP = "recap"
CMD_POLL = "poll"
CMD_POLL_STATUS = "poll_status"

# The router answers with one of these bare tokens.
_LABELS = {
    "BANTER": (BANTER, None),
    "MIXED": (MIXED, None),
    "GENERAL": (GENERAL, None),
    "FACTUAL": (FACTUAL, None),
    "ROAST": (ROAST, None),
    "DEBATE": (DEBATE, None),
    "CMD_AUDIO": (None, CMD_AUDIO),
    "CMD_AUDIO_ONCE": (None, CMD_AUDIO_ONCE),
    "CMD_TEXT": (None, CMD_TEXT),
    "CMD_CLEAR": (None, CMD_CLEAR),
    "CMD_IMAGE": (None, CMD_IMAGE),
    "CMD_COUNT": (None, CMD_COUNT),
    "CMD_STATS": (None, CMD_STATS),
    "CMD_RECAP": (None, CMD_RECAP),
    "CMD_POLL": (None, CMD_POLL),
    "CMD_POLL_STATUS": (None, CMD_POLL_STATUS),
}

_ROUTER_SYSTEM = """You classify messages sent to a friend-group chatbot. Answer with EXACTLY ONE of these tokens on the first line:

BANTER — social noise with no question in it: greetings, compliments, laughter, emoji, reactions, agreement, and insults or jokes aimed at the bot or the group. Naming a member does not change that when nothing about them has to be looked up. Examples: greetings and warm chat "hey", "boa noite", "good morning bro", "curto bué de ti"; reactions "Ahahhha", "😂😂😂", "lol"; insults and quick insult requests "és burro", "roast me", "manda o Gil para o caralho", "diz mal deste aqui".
MIXED — chat that references a person or event but is not really asking to be informed. Examples: "o Rafa outra vez a fazer disso", "ainda me lembro daquele jantar".
FACTUAL — a request for information, memory or detail about THE GROUP: its members, its history, what was said or shared in it. Examples: "Quem é o Peter?", "quando foi o jantar?", "what does Gil do for work?", "quem mandou aquela foto do barco?".
ROAST — asking the bot to mock, insult or pick on someone in the group, or for an unflattering verdict or ranking. The answer is aimed AT a member rather than being information about one. Examples: "quem é o mais burro?", "roast the Gil", "quem tem o search history mais sus?", "diz mal do Pedro", "quem é que ganha uma luta aqui?", "who's the biggest loser here?". A FRIENDLY ranking or compliment about members is not a roast: "quem é o mais engraçado?", "quem é o melhor cozinheiro do grupo?" -> FACTUAL.
GENERAL — a question, task or opinion about anything OUTSIDE the group: world knowledge, current events, football, advice, cooking, writing, code, maths. Nobody from the group needs to be looked up to answer it. Examples: "quem é melhor, Ronaldo ou Messi?", "explica-me a inflação", "escreve-me um poema sobre o Porto", "o que faço para o jantar?", "who won the Champions League?", "como é que se muda um pneu?".
DEBATE — asking the bot to ARGUE a position, to judge who is right in a running argument, or to fact-check a claim. The answer is a case backed by evidence, not a quick opinion and not a jab at somebody. Only when it is actually asked for. Examples: "debate me", "u choose topic", "I'll defend communism u capitalism", "defende o contrário", "argumenta contra isto", "quem tem razão nisto?", "vê lá essa conversa e diz quem tem razão, sê analítico", "fact-check isso", "isso é mesmo verdade? mostra fontes", "prova lá".
CMD_AUDIO — a STANDING instruction to change how the bot replies from now on, to voice. Examples: "responde-me só em áudio", "a partir de agora fala comigo por voz", "manda sempre áudio".
CMD_TEXT — a STANDING instruction to go back to replying in text. Examples: "volta a responder por texto", "chega de áudios, escreve".
CMD_AUDIO_ONCE — asking for THIS one answer as a voice note, without changing the default. Examples: "explica isso num áudio", "manda um áudio a explicar", "responde a esta por voz".
CMD_CLEAR — asking the bot to forget or reset the recent conversation.
CMD_IMAGE — asking the bot to MAKE or ALTER a picture. Examples: "faz uma imagem de um gato astronauta", "põe o Rafa vestido de rei", "edita esta foto e mete-lhe uma coroa", "gera uma foto disto", "photoshop this".
CMD_COUNT — asking HOW MANY TIMES a word or expression was used in the chat, or who used it most. It needs every message counted, not a few remembered. Examples: "quantas vezes é que o Rafa disse isso?", "quem é que diz mais caralho?", "conta quantas vezes dissemos X", "dá-me a lista de todos e quantas vezes cada um disse Y", "how many times did we say that?".
CMD_STATS — asking for ACTIVITY numbers about the members: who sends the most messages, a top N or a ranking of the chat, one person's stats, who sends the most stickers, photos or voice notes, who is up at night, who laughs or swears most (in general, no word named), who talks to the bot most, when the group talks most (hours, weekdays, months, years), who starts conversations, who writes in capitals or uses emojis, several of these at once, or a word count with a condition (a percentage, a time of day, weekends, per day, per message). It is counted from every message, never remembered. Examples: "quem é o mais ativo do grupo?", "top 5 de quem fala mais", "quantas mensagens mandou o Gil?", "stats do Rafa", "as minhas estatísticas", "quem manda mais stickers?", "quem é que está sempre acordado de noite?", "who's the most active?", "count the messages", "what's the top 3?".
CMD_RECAP — asking the bot to SUM UP what the chat said about one subject: what was decided, what is still open, who wanted what. It needs every message on that subject read, not a few remembered. Examples: "resume o que dissemos sobre o almoço de natal", "o que é que decidimos?", "ponto de situação do jantar", "o que é que cada um disse sobre o restaurante?", "where did we land on the trip?".
CMD_POLL — asking the bot to CREATE a WhatsApp poll (sondagem, votação) from what the chat has been discussing. Only an explicit request to make one. Examples: "faz uma sondagem com os restaurantes", "cria uma votação com as opções que demos", "mete isso numa poll", "faz um poll para escolhermos o dia", "make a poll with the options".
CMD_POLL_STATUS — asking about the RESULTS or the VOTERS of a poll the bot created in this chat: who is winning, who has voted, who is missing. The answer is built by code from the recorded votes, so it is a command, not a generated reply. Examples: "quem está a ganhar a votação?", "quem falta votar?", "quem já votou?", "como está a sondagem?", "qual é o resultado da poll?".

FACTUAL and GENERAL differ only in whether the group is the subject. If answering needs the group's own memory it is FACTUAL; otherwise it is GENERAL, even when a group member is mentioned in passing:
  "o Gil também acha que o Ronaldo é melhor, e tu?" -> GENERAL (the question is about Ronaldo)
  "o Gil joga à bola?" -> FACTUAL (the question is about Gil)
  "manda o Gil para o caralho, e já agora quem ganhou a Champions?" -> GENERAL (nothing has to be looked up about Gil)

A CORRECTION about a member — their name, who they are, what they do, what they
said — is FACTUAL even though it is not phrased as a question, because answering
it means checking it against what is known about that member, and only FACTUAL is
given that to check against:
  "esse não é o Gil, é o Peter" -> FACTUAL
  "este bernardo é o bana, não é o benny pereira" -> FACTUAL
  "o Romano nunca trabalhou na Glovo" -> FACTUAL
  "estás enganado" -> the mode the thread is in
  "escreveste isso mal" -> BANTER (about the message, not about a member)

FACTUAL and ROAST differ in what the answer is FOR. Information about a member is FACTUAL; a verdict aimed at one is ROAST:
  "o que faz o Gil?" -> FACTUAL (asking to be informed)
  "porque é que o Gil é tão paneleiro?" -> ROAST (asking for a verdict)
  "quem é o mais burro?" -> ROAST (an unflattering ranking of the members)
  "quem é o mais engraçado?" -> FACTUAL (a friendly ranking: an opinion about members, not a roast)
  "quantos membros tem o grupo?" -> FACTUAL

An insult, a dare or a taunt wrapped around a question is classified by the
QUESTION, never by the insult. ROAST needs an actual request to roast, rank, judge
or mock somebody; being insulted while asked something is not one:
  "tu és tão burro que nem sabes o que é o jogo do titz, explica lá" -> FACTUAL (asking what one of the group's games is)
  "nem sabes quem ganhou a Champions, burro" -> GENERAL
  "és um inútil, quando foi o jantar?" -> FACTUAL
  "não explicaste o jogo do titz, como é que poderias saber?" -> FACTUAL (still asking what the game is)
  "roast o Gil, esse burro" -> ROAST

DEBATE and ROAST are both verdicts, and this is the distinction that matters most.
A ROAST is aimed at a PERSON: the subject is what someone is like. A DEBATE is aimed
at a CLAIM: the subject is whether something is true. Somebody being named in the
argument does not make it a roast:
  "quem é o mais burro?" -> ROAST (a verdict about people)
  "quem tem razão sobre a inflação?" -> DEBATE (a verdict about a claim)
  "vê lá a conversa entre o Pedro e o Bana e diz quem tem razão, sê analítico" -> DEBATE
  "diz mal do Pedro" -> ROAST
  "o Pedro está errado sobre isso? prova" -> DEBATE
A request to be ANALYTICAL, to check facts, or to research is never a roast.

DEBATE and GENERAL differ in what is being asked for. GENERAL answers a question;
DEBATE takes or judges a POSITION and has to back it up. Only an explicit request to
argue, to judge an argument or to fact-check is DEBATE:
  "quem é melhor, Ronaldo ou Messi?" -> GENERAL (asking for an opinion)
  "defende que o Messi é melhor, eu defendo o Ronaldo" -> DEBATE (asking for a case)
  "explica-me a inflação" -> GENERAL
  "o Bernardo diz que a comida subiu 100%, isso bate certo?" -> DEBATE (fact-checking a claim)
The bot never puts itself into an argument that nobody invited it into. If the
message is somebody arguing with somebody else and not asking the bot for anything,
it is BANTER or MIXED, never DEBATE.

A command must be an instruction about how the bot should reply FROM NOW ON. Merely mentioning audio, voice or text is NOT a command — classify those as BANTER, MIXED or FACTUAL:
  "o áudio estava mau" -> BANTER (an opinion about a recording)
  "não gosto de áudios" -> BANTER (a preference, not an instruction)
  "ouvi o teu áudio ontem" -> MIXED (talking about a past message)
  "manda um áudio a explicar isso" -> CMD_AUDIO_ONCE (answer THIS one by voice, without changing the default)
  "audio" -> BANTER (a bare word, not an instruction)

The same rule applies to pictures. Only an actual request to produce or alter one is CMD_IMAGE:
  "que foto marada" -> BANTER (a reaction to an image)
  "quem está nesta foto?" -> FACTUAL (a question ABOUT an image, not a request to change it)
  "manda a foto do jantar" -> FACTUAL (asking for an existing photo, not a new one)
  "põe-me a andar de camelo" -> CMD_IMAGE (asking for an edit)

CMD_COUNT is only for questions that need TALLYING every message. A question about the group answerable from memory is FACTUAL:
  "quantos membros tem o grupo?" -> FACTUAL (a fact, not a tally of messages)
  "quantas vezes é que o Gil falou de correr?" -> CMD_COUNT (every message has to be counted)
  "o Rafa diz muito isso" -> MIXED (an observation, not a request for a number)
CMD_COUNT counts a WORD or EXPRESSION; CMD_STATS counts MESSAGES and activity, with no word to look for:
  "quem é que diz mais caralho?" -> CMD_COUNT (a word to count)
  "quem é que diz mais palavrões?" -> CMD_STATS (swearing in general is an activity stat; a named word is CMD_COUNT)
  "quem manda mais mensagens?" -> CMD_STATS
  "quem é o mais ativo, bitch?" -> CMD_STATS (an insult around a question is classified by the question; this is not a roast)
  "count the messages and shit" -> CMD_STATS
  "quem é o mais ativo este ano?" -> CMD_STATS
  "quem é que diz mais bom dia de manhã?" -> CMD_STATS (a word with a condition: only the morning)
  "quem é que diz mais 'bro', em percentagem?" -> CMD_STATS (a word as a share of each one's messages)
  "quem é que escreve mais em maiúsculas?" -> CMD_STATS (a way of writing, no word)
  "a que horas é que o grupo fala mais?" -> CMD_STATS
  "consegues mandar áudios?" -> BANTER (asking the bot what it can do is not a stats question)
  "quem é o mais chato do grupo?" -> ROAST (a verdict about a person, nothing to count)
A follow-up to a stats answer is still CMD_STATS: "e o top 5?", "diz o número de cada um", "só tens o meu?", "e eu?", "e este ano?" right after the bot gave numbers.

CMD_RECAP is for a SUMMARY of a discussion. A single fact is FACTUAL, a number is CMD_COUNT, a verdict on who is right is DEBATE:
  "quando é o almoço de natal?" -> FACTUAL (one fact)
  "o que é que decidimos sobre o almoço de natal?" -> CMD_RECAP
  "quantas vezes falámos do jantar?" -> CMD_COUNT
  "quem tem razão sobre o restaurante?" -> DEBATE
  "resume lá isto" -> CMD_RECAP (the subject is whatever the recent conversation is about)
  "o que é que se discutiu?" / "o que foi discutido aqui?" -> CMD_RECAP
  "resume o que decidimos" / "em que ficámos?" / "tl;dr?" -> CMD_RECAP
  "o que é que falámos ontem?" -> CMD_RECAP
  "o que é que o Gil disse sobre o restaurante?" -> CMD_RECAP (what one person said in a discussion)
  "quem propôs o Fuso?" -> CMD_RECAP (who said what in a discussion)
  "quem é o Peter?" -> FACTUAL (a fact about a person, not a discussion)
  "temos de decidir isto" / "precisamos de escolher um sítio" -> MIXED (a statement, not a request for a summary)

CMD_POLL is only for a request to MAKE a poll, naming it (sondagem, votação, poll). Talking about a poll, voting, deciding, or asking which option is best is not:
  "faz uma sondagem com os sítios que falámos" -> CMD_POLL
  "vamos votar?" -> BANTER (people talking about voting, not asking the bot for a poll)
  "votem lá" -> BANTER
  "kaya ajuda-nos a decidir" -> MIXED (help with the choice, not a poll)
  "a sondagem do Pedro estava mal feita" -> BANTER (an opinion about a poll)
  "votei no Chico" -> BANTER
  "quem é que já votou?" -> CMD_POLL_STATUS (a question about the poll, not a request to make one)
  "qual é o melhor restaurante para o almoço?" -> GENERAL (asking for an opinion, not a poll)
The bot never suggests or creates a poll that was not asked for.
For CMD_POLL always write the Q: line, naming what the poll is about:
  "faz uma poll com isso" -> Q: sondagem com os restaurantes propostos para o almoço de Natal

CMD_POLL_STATUS is only for a poll the bot itself put up in this chat. "Quem está
a ganhar?" right after a poll or a reminder about one is CMD_POLL_STATUS; the same
words about a game, a bet or the world are GENERAL. Saying you voted is a reaction,
not a question:
  "quem está a ganhar a votação?" after a poll -> CMD_POLL_STATUS
  "quem falta votar?" -> CMD_POLL_STATUS
  "quem está a ganhar o jogo?" -> GENERAL (a match, not the bot's poll)
  "já votei" -> BANTER (a statement, not a request for the result)

A message is often a CONTINUATION of the recent conversation rather than a new
subject: a pronoun with no antecedent, an ellipsis, a challenge, a bare "e o X?".
Classify those by what the recent conversation is ABOUT, not by the isolated
sentence. Given a recent thread about the Bernardo:
  "e ele?" -> the mode the thread is in, not BANTER
  "muda a tua opinião, agora que percebeste?" -> FACTUAL (still about Bernardo)
  "porquê?" -> the mode the thread is in
  "e de bater na mãe?" after "quem tinha mais probabilidade de virar monge?" -> ROAST
A message that starts a genuinely new subject is classified on its own, even if
the recent conversation was about something else.

"Kaya Bot" is the bot itself. Its lines in the recent conversation, and a quote
marked "[a responder a Kaya Bot: ...]", are its own earlier replies, never a
member's claim to be judged.

But most of a group chat is people reacting to each other, and a reaction stays
BANTER however much the thread around it is about somebody. Agreement, laughter,
a jab, a protest and a throwaway aside are social noise even mid-conversation, and
nothing has to be looked up to answer them. In a thread about the Gustavo being a
bad programmer:
  "É isso mesmo. É o chamado fala barato" -> BANTER (agreeing, not asking)
  "Conheço uns quantos ya" -> BANTER (an aside about nobody in particular)
  "Calma crl. Tava a elogiar te" -> BANTER (protesting at the bot)
  "ja sao amiguinhos e o crl" -> BANTER (a jab at the exchange itself)
  "o Gustavo até programava bem no outro projeto" -> MIXED (an actual claim about him)
MIXED needs the message to say something ABOUT a person or an episode. If the
subject only exists in the lines above it, it is BANTER.

Then, on a SECOND line, write "Q: " followed by the message rewritten as a
standalone question or request, with every pronoun and ellipsis resolved from the
recent conversation, naming the people it is about. "eu", "me", "mim", "I" and
"me" are the person who wrote the message. "tu", "te", "ti", "contigo", "você"
and "you" are the bot itself, because the message is addressed to it: write
"a Kaya" for them, never a member's name, even when the conversation above is
about somebody else. "teu", "tua", "teus", "tuas" and "your" are the bot's. The
bot's chefe, patrão, dono, criador or pai, "quem te fez", "quem te programou" or
"quem manda em ti" is {maintainer}, who made the bot and runs it on his PC: write
his name, never "o chefe do {maintainer}". This is used to search the group's
memory, so it must stand on its own without the conversation:
  "achas que o teu chefe tem capacidade?" -> Q: o {maintainer}, o criador da Kaya, tem capacidade?
  "e ele?" -> Q: o Bernardo também faz isso?
  "quem fez merda tu ou o fred?" -> Q: quem fez asneira, a Kaya ou o Frederico?
  "e de bater na mãe?" -> Q: quem do grupo tinha maior probabilidade de bater na mãe?
  "quem é o Peter?" -> Q: quem é o Peter?
  "do que se trata a minha start up?" -> Q: do que se trata a startup do Pedro?
For CMD_RECAP the Q: line names only the SUBJECT the message names, never the request itself. A general request that names no subject gets NO Q: line: the bot then sums up the recent conversation of the chat:
  "resume o que dissemos sobre a viagem" -> Q: viagem
  "o que é que o Gil disse sobre o restaurante?" -> Q: restaurante
  "quem propôs o Fuso?" -> Q: Fuso
  "o que é que decidimos?" / "o que se discutiu?" / "faz um resumo" -> no Q: line
Omit the Q: line entirely when there is nothing to look up — for BANTER and for
pure commands other than CMD_POLL. Do not invent a question that was not asked:
  "Conheço uns quantos ya" -> no Q: line (nobody asked anything)
  "Ahahhha" -> no Q: line

Reply with the token, and the Q: line when there is one. Nothing else."""


def router_system(config: Optional[Dict[str, Any]] = None) -> str:
    """The router's instructions with the bot's maker filled in (``chat.maintainer``).

    On 2026-11-19 a member asked "achas que o teu chefe tem capacidade?" and the
    rewrite came back as "o chefe do Gustavo", so the bot said it had no idea who
    Gustavo's boss was. "Teu" is the bot's, and the bot's boss is the person who
    built it; the name comes from the config, like the maintainer clause.
    """
    name = str(((config or {}).get("chat") or {}).get("maintainer") or "").strip()
    return _ROUTER_SYSTEM.replace("{maintainer}", name or "the person who made the bot")


@dataclass
class Route:
    """The routing decision for one inbound message.

    ``query`` is the message rewritten to stand on its own, used for retrieval
    and for working out who the turn is about. Empty when the router did not
    supply one, in which case every caller falls back to the raw message.
    """

    mode: str
    command: Optional[str] = None
    raw: str = ""
    fallback: bool = False
    query: str = ""
    reconciled_from: str = ""

    @property
    def retrieval_enabled(self) -> bool:
        return self.mode not in (BANTER, GENERAL)


def _router_config(config: Dict[str, Any]) -> Dict[str, Any]:
    return (config.get("chat", {}) or {}).get("router", {}) or {}


def mode_config(config: Dict[str, Any], mode: str) -> Dict[str, Any]:
    """Per-mode settings (retrieval / length / prompt override) from config.yaml."""
    modes = (config.get("chat", {}) or {}).get("modes", {}) or {}
    return modes.get(mode, {}) or {}


_QUERY_RE = re.compile(r"^\s*Q\s*:\s*(.+?)\s*$", re.IGNORECASE | re.MULTILINE)

# A rewrite longer than this is the model answering the question instead of
# restating it, and feeding a paragraph to the embedder is worse than feeding the
# original message.
_MAX_QUERY_WORDS = 40


def _parse_query(text: str) -> str:
    """The standalone rewrite, or "" when the router did not give a usable one."""
    match = _QUERY_RE.search(text or "")
    if not match:
        return ""
    query = " ".join(match.group(1).split())
    if not query or len(query.split()) > _MAX_QUERY_WORDS:
        return ""
    return query


def _parse(text: str) -> Optional[Route]:
    """Pull a known label out of the model's output, tolerating stray tokens.

    The label scan runs over the first line only. It used to see the whole
    output, which was safe when the output WAS the label; now that a ``Q:`` line
    follows it, a rewrite like "quem é o mais burro do grupo?" would otherwise
    let a stray word in the restated question outvote the label the model chose.
    """
    if not text:
        return None
    head = text.strip().splitlines()[0] if text.strip() else ""
    upper = head.upper()
    # Longest labels first so CMD_TEXT is not shadowed by a bare TEXT match.
    for label in sorted(_LABELS, key=len, reverse=True):
        if re.search(rf"\b{label}\b", upper):
            mode, command = _LABELS[label]
            return Route(mode=mode or FACTUAL, command=command, raw=text.strip(),
                         query=_parse_query(text))
    return None


def reconcile(route: Route, named_in_message: Sequence[str],
              named_in_recent: Sequence[str]) -> Route:
    """Correct a GENERAL that is really the middle of a thread about a member.

    `general` exists to answer the world with no group retrieval and no member
    profiles, and its prompt says so outright: "não menciones membros do grupo".
    The live logs show it firing 11 times on turns that named one anyway. The
    clearest case is a follow-up: a thread about the Bernardo, then "Muda a tua
    opinião, agora que entendeste que é o bana?" — classified GENERAL, answered
    entirely about Bernardo, with retrieval switched off.

    Deliberately narrow and stateless. A member named in the message is not
    enough on its own: "o Gil também acha que o Ronaldo é melhor, e tu?" is a
    question about Ronaldo and must stay GENERAL. It only downgrades when that
    same member is ALREADY in the recent conversation, which is what makes the
    message a continuation rather than a new subject.

    `mixed` rather than `factual`: the turn is still chat, so it retrieves and
    keeps the member profiles but answers short.
    """
    if route.mode != GENERAL or route.command:
        return route
    in_recent = {str(name).lower() for name in named_in_recent}
    if not any(str(name).lower() in in_recent for name in named_in_message):
        return route
    return replace(route, mode=MIXED, reconciled_from=GENERAL)


_POLL_WORDS = re.compile(r"\b(sondage\w*|votac\w*|polls?|enquetes?|inqueritos?)\b|\ba votos\b")


def asks_for_poll(message: str) -> bool:
    """Whether the message names a poll. CMD_POLL needs it: the router has read
    "vamos votar?" and "ajuda-nos a decidir" as requests for one (2026-10-15),
    and a poll nobody asked for is posted to the whole group."""
    folded = "".join(ch for ch in unicodedata.normalize("NFD", (message or "").lower())
                     if unicodedata.category(ch) != "Mn")
    return bool(_POLL_WORDS.search(folded))


def classify(
    backend: Any,
    config: Dict[str, Any],
    message: str,
    recent_lines: Optional[List[str]] = None,
    speaker: str = "",
) -> Route:
    """Classify one message. Never raises — falls back to FACTUAL.

    ``speaker`` is who wrote it. The router used to be shown only the words, so
    "do the same for me" had no "me": on 2026-09-28 the same live turn rewrote
    to a roast of Rafa or of Peter depending on nothing in the message.

    Does not acquire the GPU lock; the caller is expected to already hold it.
    """
    rcfg = _router_config(config)
    fallback_mode = rcfg.get("fallback_mode", FACTUAL)

    if not rcfg.get("enabled", True):
        return Route(mode=fallback_mode, raw="(router disabled)", fallback=True)

    text = (message or "").strip()
    if not text:
        return Route(mode=BANTER, raw="(empty)", fallback=True)

    # Enough context that a follow-up is read as one. Two lines was not: a
    # thread about the Bernardo, then "Muda a tua opinião, agora que entendeste
    # que é o bana?", and the two lines in front of the router held the bot's own
    # last answer and nothing that said who the thread was about. Still bounded —
    # this call runs on every message and re-prefills from scratch.
    context = ""
    if recent_lines:
        window = max(1, int(rcfg.get("context_lines", 6)))
        context = "Recent conversation:\n" + "\n".join(recent_lines[-window:]) + "\n\n"

    messages = [
        {"role": "system", "content": router_system(config)},
        {"role": "user", "content": (
            f"{context}Message to classify, written by {speaker}:\n{text}"
            if speaker and speaker != "User" else
            f"{context}Message to classify:\n{text}")},
    ]
    try:
        raw = backend.generate(
            messages,
            max_new_tokens=int(rcfg.get("max_new_tokens", 48)),
            sampling={
                "temperature": float(rcfg.get("temperature", 0.0)),
                "top_p": 1.0,
                "top_k": 0,
                "repetition_penalty": 1.0,
            },
        )
    except Exception as exc:  # noqa: BLE001 — routing must never drop a reply
        print(f"⚠️  intent router failed ({type(exc).__name__}); falling back to {fallback_mode}")
        return Route(mode=fallback_mode, raw=f"error: {exc}", fallback=True)

    route = _parse(raw)
    if route is None:
        return Route(mode=fallback_mode, raw=(raw or "").strip(), fallback=True)
    return route
