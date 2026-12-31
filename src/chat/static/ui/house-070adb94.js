var cs={projects:[{id:"kaya",group:"talk",opened:"2025-12",en:{name:"Friends agent",desc:"A member of my friends' WhatsApp group that never interrupts. It reads along, remembers years of conversation and answers when someone calls it: by text or by voice, about a photo, a voice note or a shared document. The group's messages stay home; only a question that needs the web, and names no member, goes out to a search service.",how:["Answers when named or replied to; sorts each message into banter, a fact, a roast or a debate","Counts who talks most, sends the most stickers or stays up latest, straight from the history: the model plans what to count, even a stat nobody listed, and code counts it, so it only says numbers it counted","Retrieval over years of group history, with what it knows about each member; new facts about someone are kept only when two of the group's own messages say so, and anything personal waits for my yes","Voice in and voice out; reads photos, voice notes and PDFs, citing the page","/help lists what works in that chat, from one list every project adds its own commands to; a mistyped command gets the closest one"],built:["Gemma 4","Ollama","ChromaDB","BGE-M3","Whisper","Piper","FastAPI","Python"],runs:"Always on; a Raspberry Pi keeps the messages while the main machine sleeps",short:"Friends",tag:"Lives in my friends' group chat. Remembers years of it and answers when called.",flow:["A friend writes in the WhatsApp group","Kaya reads it and sorts it by intention","It retrieves what the group already said","It answers, text or voice"]},pt:{name:"Agente dos amigos",desc:"Um membro do grupo de WhatsApp dos meus amigos que nunca se intromete. L\xEA tudo, lembra-se de anos de conversa e responde quando o chamam: por texto ou por voz, sobre uma foto, um \xE1udio ou um documento partilhado. As mensagens do grupo ficam em casa; s\xF3 uma pergunta que precise da web, e que n\xE3o nomeie ningu\xE9m do grupo, vai a um servi\xE7o de pesquisa.",how:["Responde quando a chamam ou lhe respondem; classifica cada mensagem: brincadeira, facto, roast ou debate","Conta quem fala mais, quem manda mais stickers ou quem fica acordado at\xE9 mais tarde, a partir do hist\xF3rico: o modelo decide o que contar, at\xE9 uma estat\xEDstica que ningu\xE9m listou, e o c\xF3digo conta, por isso s\xF3 diz n\xFAmeros que contou","Pesquisa em anos de conversa do grupo, com o que sabe de cada membro; um facto novo sobre algu\xE9m s\xF3 fica quando duas mensagens do grupo o dizem, e o que \xE9 pessoal espera pelo meu sim","Voz \xE0 entrada e \xE0 sa\xEDda; l\xEA fotos, \xE1udios e PDFs, citando a p\xE1gina","O /help mostra o que funciona naquela conversa, a partir de uma lista onde cada projeto p\xF5e os seus comandos; um comando mal escrito recebe o mais parecido"],built:["Gemma 4","Ollama","ChromaDB","BGE-M3","Whisper","Piper","FastAPI","Python"],runs:"Sempre ligada; uma Raspberry Pi guarda as mensagens enquanto a m\xE1quina principal dorme",short:"Amigos",tag:"Vive no grupo dos meus amigos. Lembra-se de anos de conversa e responde quando a chamam.",flow:["Um amigo escreve no grupo de WhatsApp","Kaya l\xEA e classifica pela inten\xE7\xE3o","Procura no hist\xF3rico do grupo","Responde, por texto ou por voz"]}},{id:"lab-assistant",group:"talk",opened:"2026-10",en:{name:"Kaya, the orchestrator",desc:"Kaya is my assistant: I talk to all of it from my phone, with a voice note or a text in plain language, and it hands each request to the right agent or tool. It answers questions straight away and asks for my yes before it changes anything.",how:["Voice notes are transcribed at home; Kaya picks the tool","Each project exposes its own MCP server: flights, prices, series, notes, Kaya itself","Questions are answered at once; changes wait for my yes","When the PC starts, a Claude and an Antigravity coding session are waiting for me on my phone"],built:["Qwen4","faster-whisper","MCP","Python"],runs:"On demand, from my WhatsApp, plus a daily check of my follow-ups",short:"Orchestrator",tag:"I send a voice note. Kaya finds the right agent and answers.",flow:["A voice note arrives, by DM","Kaya transcribes it at home","Kaya picks the tool","It answers, or waits for my yes"]},pt:{name:"Kaya, a orquestradora",desc:"A Kaya \xE9 a minha assistente: falo com ela toda pelo telem\xF3vel, com um \xE1udio ou uma mensagem em linguagem normal, e ela entrega cada pedido ao agente ou \xE0 ferramenta certa. Responde logo \xE0s perguntas e pede o meu sim antes de mudar seja o que for.",how:["Os \xE1udios s\xE3o transcritos em casa; Kaya escolhe a ferramenta","Cada projeto tem o seu servidor MCP: voos, pre\xE7os, s\xE9ries, notas, a pr\xF3pria Kaya","As perguntas t\xEAm resposta logo; as mudan\xE7as esperam pelo meu sim","Quando o PC liga, tenho \xE0 espera no telem\xF3vel uma sess\xE3o de programa\xE7\xE3o Claude e outra Antigravity"],built:["Qwen4","faster-whisper","MCP","Python"],runs:"Quando eu quiser, pelo meu WhatsApp, mais uma verifica\xE7\xE3o di\xE1ria dos lembretes que pedi",short:"Orquestradora",tag:"Mando um \xE1udio. A Kaya encontra o agente certo e responde.",flow:["Chega um \xE1udio, por DM","\xC9 transcrito em casa","Kaya escolhe a ferramenta","Responde, ou espera pelo teu sim"]}},{id:"lab-notes",group:"talk",opened:"2026-10",en:{name:"Notes agent",desc:"I dictate a note, a recipe or a game tip on a walk and it lands on the right page of my notebook. Private sections stay locked, whatever the request.",how:["A dictated note lands on the right notebook page through Microsoft Graph","News clips: a screenshot, a one-line gist and the link","Every saved link gets a line on what it is about: a reel or video (Instagram, TikTok, YouTube, X\u2026) from its caption and its speech, transcribed locally; a post, an article or a shop page from its own text. Several links in a row are confirmed with one yes","Work and credential pages are locked in the server itself"],built:["Microsoft Graph","OneNote","MCP","Python"],runs:"On demand, by voice",short:"Notes",tag:"I dictate on a walk, and it lands on the right page.",flow:["You dictate a note, or write it down, on WhatsApp","Kaya transcribes it","It lands on the right OneNote page"]},pt:{name:"Agente de notas",desc:"Dito uma nota, uma receita ou uma dica de um jogo durante um passeio e ela vai parar \xE0 p\xE1gina certa do meu caderno. As sec\xE7\xF5es privadas ficam fechadas, pe\xE7a-se o que se pedir.",how:["Uma nota ditada vai para a p\xE1gina certa do caderno, pelo Microsoft Graph","Recortes de not\xEDcias: uma captura, o essencial numa linha e o link","Cada link guardado ganha uma linha sobre o que \xE9: um reel ou v\xEDdeo (Instagram, TikTok, YouTube, X\u2026) pela legenda e pela fala, transcrita localmente; um post, um artigo ou uma p\xE1gina de loja pelo pr\xF3prio texto. V\xE1rios links seguidos confirmam-se com um s\xF3 sim","As p\xE1ginas do trabalho e de credenciais est\xE3o fechadas no pr\xF3prio servidor"],built:["Microsoft Graph","OneNote","MCP","Python"],runs:"Quando eu quiser, por voz",short:"Notas",tag:"Dito durante um passeio e vai parar \xE0 p\xE1gina certa.",flow:["Ditas uma nota, ou escreves, no WhatsApp","\xC9 transcrita","Vai para a p\xE1gina certa do caderno"]}},{id:"lab-browser",group:"talk",opened:"2026-11",en:{name:"Browser agent",desc:"A local model that uses my own browser for me, by voice: it reads my inbox, opens the third post on a forum, checks my HR portal. When something would be sent or posted, it stops, shows me the exact draft, and waits for one word from me. It also drafts Reddit comments, and answers to people who replied to mine, in my own voice, and lends the browser to the other agents when they need one.",how:["One action at a time, checked by rules in code, not by the model","Never types a password, stays on the sites I allow, banks are read-only","Tested on a fake site that tries to trick it, before it ever touches mine","Other agents call on it when a page needs a real browser: the notes agent, the podcast, the games watcher and the watchlist agent read through it, the notes server on the Pi through a read-only relay"],built:["Qwen4","Python","Playwright","MCP"],runs:"When I ask, by voice or text",short:"Browser",tag:"Uses my own browser for me and the other agents, and stops before anything is sent.",flow:["I ask by voice: reply to that post, how many unread emails","A local model works in my browser, one checked step at a time","It answers, or shows me the draft and waits for my word"]},pt:{name:"Agente de browser",desc:"Um modelo local que usa o meu pr\xF3prio browser por mim, por voz: l\xEA o meu email, abre o terceiro post de um f\xF3rum, consulta o portal de RH. Quando algo ia ser enviado ou publicado, para, mostra-me o rascunho exato e espera por uma palavra minha. Tamb\xE9m escreve rascunhos de coment\xE1rios no Reddit, e respostas a quem respondeu aos meus, com a minha voz, e empresta o browser aos outros agentes quando precisam de um.",how:["Uma a\xE7\xE3o de cada vez, verificada por regras em c\xF3digo, n\xE3o pelo modelo","Nunca escreve uma password, fica nos sites que eu permito, bancos s\xF3 em leitura","Testado num site falso que o tenta enganar, antes de tocar nos meus","Os outros agentes recorrem a ele quando uma p\xE1gina precisa de um browser a s\xE9rio: o agente de notas, o podcast, o vigia de jogos e o agente da lista para ver leem atrav\xE9s dele, o servidor de notas no Pi por um relay s\xF3 de leitura"],built:["Qwen4","Python","Playwright","MCP"],runs:"Quando eu pe\xE7o, por voz ou texto",short:"Browser",tag:"Usa o meu browser por mim e pelos outros agentes, e para antes de enviar seja o que for.",flow:["Pe\xE7o por voz: responde a esse post, quantos emails por ler","Um modelo local trabalha no meu browser, um passo verificado de cada vez","Responde, ou mostra-me o rascunho e espera pela minha palavra"]}},{id:"idea-pipeline",group:"build",opened:"2026-09",en:{name:"Idea pipeline agent",desc:"I send an idea from my phone, by voice or text, with a link or a photo if I have one. A planning agent asks the questions it needs and writes the plan; an implementation agent builds it in a sandbox with no network; a QA agent reviews it and opens a draft pull request for my yes. This page started that way.",how:["A link or a photo comes along: it reads Reddit posts, YouTube videos and Instagram, TikTok, X or Facebook reels (their speech transcribed by Whisper), and looks at photos; the models that cannot see get a local vision model's description instead","A planning agent maps the idea to the right repository and asks its questions on WhatsApp","The implementation agent writes the code in a sandbox with no network, tests included","A QA step grades every pull request: for my own ideas Claude Opus and Gemini Neon debate the grade and Gemini Neon has the last word; the lab's automatic fixes are graded by the local Qwen4. Up to three automatic fix rounds follow, then the pull request opens for my review","A pull request that brings in a new third-party GitHub repository has it checked for the signs of a fake project first, and one WhatsApp a day lists what has waited on me for more than a day"],built:["Claude Opus","Gemini Neon","DeepSeek","GLM","Muse Glimmer 1.5","Qwen4","Basalt-Ampere","llama.cpp","Qwen3-VL","Whisper","Claude Code","Docker","GitHub"],runs:"Whenever I send an idea, day or night",short:"Idea pipeline",tag:"An idea from my phone comes back as a pull request.",flow:["I send an idea from my phone, by voice","A planning agent asks the questions and writes a plan","The implementation agent builds it in a sandbox","A QA agent reviews it and opens a pull request for my review"]},pt:{name:"Agente do pipeline de ideias",desc:"Envio uma ideia pelo telem\xF3vel, com um link ou uma foto se tiver. Os agentes fazem-me as perguntas de que precisam, escrevem um plano, constroem-no numa sandbox isolada, rev\xEAem o pr\xF3prio trabalho e abrem um rascunho para eu aprovar. Esta p\xE1gina come\xE7ou assim.",how:["Um link ou uma foto v\xEAm junto: l\xEA posts do Reddit, v\xEDdeos do YouTube e reels do Instagram, TikTok, X ou Facebook (com a fala transcrita pelo Whisper), e olha para as fotos; os modelos que n\xE3o veem imagens recebem a descri\xE7\xE3o de um modelo de vis\xE3o local","Um agente de planeamento liga a ideia ao reposit\xF3rio certo e faz as perguntas pelo WhatsApp","O agente de implementa\xE7\xE3o escreve o c\xF3digo numa sandbox sem rede, com testes","Uma etapa de QA avalia cada pull request: nas minhas ideias, o Claude Opus e o Gemini Neon debatem a nota e o Gemini Neon tem a \xFAltima palavra; as corre\xE7\xF5es autom\xE1ticas do laborat\xF3rio s\xE3o avaliadas pelo Qwen4 local. Seguem-se at\xE9 tr\xEAs rondas de corre\xE7\xE3o autom\xE1tica, e depois o pull request abre para eu rever","Um pull request que traga um reposit\xF3rio novo de terceiros do GitHub s\xF3 avan\xE7a depois de este ser verificado quanto a sinais de projeto falso, e um WhatsApp por dia lista o que est\xE1 \xE0 minha espera h\xE1 mais de um dia"],built:["Claude Opus","Gemini Neon","DeepSeek","GLM","Muse Glimmer 1.5","Qwen4","Basalt-Ampere","llama.cpp","Qwen3-VL","Whisper","Claude Code","Docker","GitHub"],runs:"Sempre que envio uma ideia, de dia ou de noite",short:"Pipeline de ideias",tag:"Uma ideia enviada do telem\xF3vel volta como pull request.",flow:["Envio uma ideia pelo telem\xF3vel, por voz ou texto","Um agente de planeamento faz as perguntas e escreve um plano","O agente de implementa\xE7\xE3o constr\xF3i-o numa sandbox","Um agente de QA rev\xEA-o e abre um pull request para eu rever"]}},{id:"lab-medic",group:"build",opened:"2026-10",en:{name:"Medic agent",desc:"Throughout the day it reads every project's logs and opens every website the way a visitor would. When the same error keeps coming back in my own code, or a scraper stops reading a site, it proposes a fix, and nothing ships until I say yes.",how:["Reads every service's logs and opens each site in a headless browser","Fingerprints errors and sets outside hiccups aside","Watches the dashboard's warnings too: a scraper whose page changed gets a fix built from the failing page, and a site that blocks it gets one smarter try before it backs off","A bug that keeps coming back becomes a fix pull request, at most two a day"],built:["Playwright","Qwen4","Python"],runs:"Every 30 minutes through the day",short:"Medic",tag:"Reads every log, opens every site and proposes the fix.",flow:["It reads every log and site","It fingerprints the errors","A recurring bug becomes a fix","Nothing ships until you say yes"]},pt:{name:"Agente m\xE9dico",desc:"Ao longo do dia l\xEA os registos de todos os projetos e abre cada site como um visitante. Quando o mesmo erro volta no meu pr\xF3prio c\xF3digo, ou um scraper deixa de ler um site, prop\xF5e uma corre\xE7\xE3o, e nada sai sem o meu sim.",how:["L\xEA os registos de cada servi\xE7o e abre cada site num browser sem ecr\xE3","D\xE1 uma impress\xE3o digital a cada erro e p\xF5e de lado as falhas de fora","Tamb\xE9m vigia os avisos do painel: um scraper cuja p\xE1gina mudou recebe uma corre\xE7\xE3o feita a partir da p\xE1gina que falhou, e um site que o bloqueia tem mais uma tentativa antes de o deixar em paz","Um erro que volta torna-se um pull request de corre\xE7\xE3o, no m\xE1ximo dois por dia"],built:["Playwright","Qwen4","Python"],runs:"De 30 em 30 minutos, ao longo do dia",short:"M\xE9dico",tag:"L\xEA todos os registos, abre todos os sites e prop\xF5e a corre\xE7\xE3o.",flow:["L\xEA os registos e os sites","D\xE1 uma impress\xE3o digital aos erros","Um erro recorrente vira corre\xE7\xE3o","Nada sai sem o teu sim"]}},{id:"labwatch",group:"build",opened:"2026-09",en:{name:"Dashboard, aka labwatch",desc:"One page for all of Kaya: what is running, what each project did this week, the energy it used and what it cost. It is also the map other agents read before they build anything, so they reuse what already exists.",how:["Electricity measured at the wall, priced with my real tariff","Splits each electricity bill so the lab pays its own share every month, with what it would cost at full price","Every model's tokens, local or hosted, and what the same work would cost elsewhere","Maps every project, component and model in an interactive knowledge graph with a grounded Q&A agent that cites only verified nodes, so other agents reuse what already exists","Once a week it reads this page and checks every card against the lab's own records; anything out of date becomes a fix waiting for my yes","Watches the PC come back by itself after a crash or a freeze, with the graphics cards rested for 30 minutes","Tests every new local model and inference engine on my own ideas before giving it a job; Muse Glimmer 1.5 handles coding, deep planning and uncensored writing (a single-card Basalt-Ampere build when Kaya needs the second card, scaling to a two-card Q8_0 build with speculative decoding \u2014 plus an 8 MB uncensored LoRA \u2014 on llama.cpp when both cards are free), while Qwen4 on Basalt-Ampere runs everyday agents","And a lot of other metrics"],built:["FastAPI","SQLite","uPlot","MCP","Muse Glimmer 1.5","Qwen4","Python"],runs:"Every 10 seconds",short:"Dashboard",tag:"What is running, what it did and what it cost.",flow:["An agent samples the machines","A hub keeps the numbers in memory","Money, power and tokens are worked out","One dashboard shows it all"]},pt:{name:"Painel, ou labwatch",desc:"Uma p\xE1gina para toda a Kaya: o que est\xE1 a correr, o que cada projeto fez esta semana, a energia que gastou e quanto custou. \xC9 tamb\xE9m o mapa que os outros agentes leem antes de construir, para reutilizarem o que j\xE1 existe.",how:["Eletricidade medida na tomada, com o pre\xE7o do meu tarif\xE1rio","Divide cada fatura da luz para o laborat\xF3rio pagar a sua parte todos os meses, e mostra quanto custaria a pre\xE7o cheio","Cada token de cada modelo, local ou na nuvem, e quanto custaria o mesmo trabalho noutro lado","Mapeia cada projeto, componente e modelo num grafo de conhecimento interativo com um agente de perguntas e respostas que s\xF3 cita n\xF3s verificados, para os outros agentes reutilizarem o que j\xE1 existe","Uma vez por semana l\xEA esta p\xE1gina e confere cada cart\xE3o com os registos do pr\xF3prio laborat\xF3rio; o que estiver desatualizado passa a uma corre\xE7\xE3o \xE0 espera do meu sim","Acompanha o PC a recuperar sozinho de um crash ou de um bloqueio, com as placas gr\xE1ficas em pausa 30 minutos","Testa cada modelo local e motor de infer\xEAncia nas minhas pr\xF3prias ideias antes de lhe dar trabalho; o Muse Glimmer 1.5 trata de programa\xE7\xE3o, planeamento profundo e escrita sem censura (numa s\xF3 placa com Basalt-Ampere quando a Kaya usa a segunda, e em duas placas a Q8_0 com descodifica\xE7\xE3o especulativa \u2014 mais um LoRA de 8 MB sem censura \u2014 em llama.cpp quando ambas est\xE3o livres), enquanto o Qwen4 em Basalt-Ampere corre os agentes do dia a dia","E muitas outras m\xE9tricas"],built:["FastAPI","SQLite","uPlot","MCP","Muse Glimmer 1.5","Qwen4","Python"],runs:"De 10 em 10 segundos",short:"Painel",tag:"O que est\xE1 a correr, o que fez e quanto custou.",flow:["Um agente recolhe das m\xE1quinas","Um hub guarda os n\xFAmeros em mem\xF3ria","Dinheiro, energia e tokens s\xE3o calculados","Um painel mostra tudo"]}},{id:"flight-deals",group:"scout",opened:"2026-09",en:{name:"Flights watcher",desc:"Watches return fares from Lisbon, short and long haul, and sends one message a day when something is genuinely cheap.",how:["Short haul from airline sites and a meta-search, long haul from a meta-search","Remembers what each trip usually costs and flags the outliers","Long haul only on holiday windows, in each destination's good season"],built:["Python","SQLite","FastAPI","htmx","Playwright"],runs:"Several sweeps a day, one message",short:"Flights watcher",tag:"Knows what each trip usually costs, so it knows when one is cheap.",flow:["It sweeps airline prices","Compares to what each trip usually costs","Flags the outliers","One message a day when it's cheap"]},pt:{name:"Vigia de voos",desc:"Vigia os pre\xE7os de ida e volta a partir de Lisboa, curto e longo curso, e manda uma mensagem por dia quando h\xE1 algo mesmo barato.",how:["Curto curso em sites das companhias e num meta-buscador, longo curso num meta-buscador","Lembra-se de quanto cada viagem costuma custar e assinala as exce\xE7\xF5es","Longo curso s\xF3 em janelas de feriados, na boa \xE9poca de cada destino"],built:["Python","SQLite","FastAPI","htmx","Playwright"],runs:"V\xE1rias pesquisas por dia, uma mensagem",short:"Vigia de voos",tag:"Sabe quanto costuma custar cada viagem, por isso sabe quando est\xE1 barata.",flow:["Pesquisa pre\xE7os de voos","Compara com o custo habitual","Assinala as exce\xE7\xF5es","Uma mensagem por dia quando \xE9 barato"]}},{id:"price-scout",group:"scout",opened:"2026-10",en:{name:"Prices watcher",desc:"Follows the things I want to buy across several shops, keeps their price history and tells me when one hits my target or a new low.",how:["Several shops, matched by EAN and model number, sellers I trust only","Spec searches: any product that meets the spec, not one listing","A second-hand tab: new listings, the usual asking price and what sold"],built:["Python","Playwright","SQLite","FastAPI"],runs:"Daily",short:"Prices watcher",tag:"Follows what I want to buy and tells me when to buy it.",flow:["It follows the items you want","Keeps each price history","A target or a new low is hit","You get a ping"]},pt:{name:"Vigia de pre\xE7os",desc:"Segue o que quero comprar em v\xE1rias lojas, guarda o hist\xF3rico de pre\xE7os e avisa-me quando chega ao meu alvo ou a um novo m\xEDnimo.",how:["V\xE1rias lojas, comparadas por EAN e n\xFAmero de modelo, s\xF3 vendedores de confian\xE7a","Pesquisa por especifica\xE7\xE3o: qualquer produto que a cumpra, n\xE3o um an\xFAncio","Um separador de usados: an\xFAncios novos, o pre\xE7o habitual e o que se vendeu"],built:["Python","Playwright","SQLite","FastAPI"],runs:"Todos os dias",short:"Vigia de pre\xE7os",tag:"Segue o que quero comprar e diz-me quando comprar.",flow:["Segue os artigos que queres","Guarda o hist\xF3rico de pre\xE7os","Atinge o alvo ou um novo m\xEDnimo","Recebes um aviso"]}},{id:"series-watch",group:"scout",opened:"2026-10",en:{name:"Series watcher",desc:"Follows my series and the big franchise slates, and messages me when a season is confirmed, gets a date or comes out, with where to watch it.",how:["Official release data only, no guessing","Confirmed, dated, released (with where to stream in Portugal) or ended","Add a show; a digest on the first of each month"],built:["Python","SQLite","FastAPI","MCP"],runs:"Daily",short:"Series watcher",tag:"Tells me when a season is confirmed, dated or out.",flow:["It watches the release slates","A season is confirmed, dated or out","You get told, with where to watch"]},pt:{name:"Vigia de s\xE9ries",desc:"Segue as minhas s\xE9ries e os grandes universos, e avisa-me quando uma temporada \xE9 confirmada, ganha data ou estreia, com onde ver.",how:["S\xF3 dados oficiais de estreias, sem palpites","Confirmada, com data, estreada (com onde ver em Portugal) ou terminada","Junto uma s\xE9rie; um resumo no dia 1 de cada m\xEAs"],built:["Python","SQLite","FastAPI","MCP"],runs:"Todos os dias",short:"Vigia de s\xE9ries",tag:"Avisa-me quando uma temporada \xE9 confirmada, ganha data ou estreia.",flow:["Vigia os calend\xE1rios de estreias","Uma temporada \xE9 confirmada, datada ou estreia","Ficas a saber, com onde ver"]}},{id:"game-alerts",group:"scout",opened:"2026-10",en:{name:"Games watcher",desc:"Watches official game news and Reddit for the limited-time events I care about, and pings me when one is announced, talked about, or goes live.",how:["Official news, plus the newest posts in the game's Reddit communities, where XP weekends show up first","Limited-time events: bonus XP weekends (2x, 3x, 4x\u2026), special modes like URF","Big releases: the moment GTA 6 is announced for PC, from Rockstar's own page and Steam","A ping when announced and again at go-live, in Lisbon time"],built:["Python","RSS"],runs:"Reddit every 3 hours, official news daily, and around each event",short:"Games watcher",tag:"Catches limited-time game events before they end.",flow:["It watches game news and Reddit","A limited-time event is announced or talked about","You get a ping, then another at go-live"]},pt:{name:"Vigia de jogos",desc:"Vigia as not\xEDcias oficiais dos jogos e o Reddit \xE0 procura dos eventos tempor\xE1rios que me interessam, e avisa-me quando um \xE9 anunciado, quando se fala dele, ou quando come\xE7a.",how:["Not\xEDcias oficiais, e os posts mais recentes nas comunidades do jogo no Reddit, onde os fins de semana de XP aparecem primeiro","Eventos tempor\xE1rios: fins de semana de XP extra (2x, 3x, 4x\u2026), modos especiais como o URF","Grandes lan\xE7amentos: o momento em que o GTA 6 \xE9 anunciado para PC, pela p\xE1gina da Rockstar e pelo Steam","Um aviso no an\xFAncio e outro no arranque, \xE0 hora de Lisboa"],built:["Python","RSS"],runs:"Reddit de 3 em 3 horas, not\xEDcias oficiais todos os dias, e \xE0 volta de cada evento",short:"Vigia de jogos",tag:"Apanha os eventos tempor\xE1rios dos jogos antes de acabarem.",flow:["Vigia as not\xEDcias dos jogos e o Reddit","Um evento tempor\xE1rio \xE9 anunciado ou comentado","Recebes um aviso, e outro no arranque"]}},{id:"paywatch",group:"scout",opened:"2026-11",en:{name:"Payslip checker",desc:"Reads my monthly payslip as soon as it arrives and checks it against the Portuguese tax and Social Security rules and the days I actually worked, then drafts a note for HR when something doesn't add up. The reading is done by plain code written for that payslip, not by an AI model, so my salary never reaches one.",how:["Tax withholding, Social Security, meal allowance and sick days, rule by rule","Days worked cross-checked between the HR portal, my calendar and the payslip itself","A missing or wrong payslip becomes a note ready to send to HR"],built:["Python","SQLite","FastAPI","Playwright","MCP"],runs:"Daily, one message per payslip",short:"Payslip checker",tag:"Checks my payslip line by line, with plain code: no AI model ever sees it.",flow:["The payslip arrives by email","Each line is checked against the rules and the days I worked","All good, or a note ready for HR"]},pt:{name:"Verificador de recibos",desc:"L\xEA o meu recibo de vencimento assim que chega e confere-o com as regras do IRS e da Seguran\xE7a Social e com os dias que trabalhei de facto; quando algo n\xE3o bate certo, prepara uma nota para os RH. Quem o l\xEA \xE9 c\xF3digo simples, escrito para aquele recibo, e n\xE3o um modelo de IA: o meu ordenado nunca chega a nenhum.",how:["Reten\xE7\xE3o de IRS, Seguran\xE7a Social, subs\xEDdio de refei\xE7\xE3o e baixas, regra a regra","Dias trabalhados cruzados entre o portal de RH, o meu calend\xE1rio e o pr\xF3prio recibo","Um recibo em falta ou errado vira uma nota pronta a enviar aos RH"],built:["Python","SQLite","FastAPI","Playwright","MCP"],runs:"Todos os dias, uma mensagem por recibo",short:"Verificador de recibos",tag:"Confere o meu recibo de vencimento linha a linha, com c\xF3digo simples: nenhum modelo de IA o v\xEA.",flow:["O recibo chega por email","Cada linha \xE9 conferida com as regras e os dias trabalhados","Tudo certo, ou uma nota pronta para os RH"]}},{id:"redditcast",group:"side",opened:"2026-09",en:{name:"Podcast",desc:"A weekly two-host podcast about the AI and news communities I follow, written and voiced by local models and delivered as a voice note on Monday morning.",how:["The week's top posts from the communities I choose","A local model writes a two-host script","Voiced at home as one conversation, delivered as a WhatsApp voice note"],built:["Muse Glimmer 1.5","VibeVoice","Python"],runs:"Monday mornings",short:"Podcast",tag:"A two-host show about the communities I follow, every Monday.",flow:["The week's top posts are collected","A model writes a two-host script","It is voiced at home","A voice note lands on Monday"]},pt:{name:"Podcast",desc:"Um podcast semanal a duas vozes sobre as comunidades de IA e de not\xEDcias que sigo, escrito e narrado por modelos locais e entregue como \xE1udio na segunda de manh\xE3.",how:["Os melhores posts da semana das comunidades que escolho","Um modelo local escreve um gui\xE3o a duas vozes","Narrado em casa como uma conversa e entregue como \xE1udio no WhatsApp"],built:["Muse Glimmer 1.5","VibeVoice","Python"],runs:"Segundas de manh\xE3",short:"Podcast",tag:"Um programa a duas vozes sobre as comunidades que sigo, todas as segundas.",flow:["Recolhe os melhores posts da semana","Um modelo escreve um gui\xE3o a duas vozes","\xC9 narrado em casa","Um \xE1udio chega na segunda"]}},{id:"subs",group:"side",opened:"2025-09",en:{name:"Subtitle translator",desc:"Gives every series and film on the TV subtitles in European Portuguese by itself: it finds what has none, takes the English ones and translates them with a local model, keeping each series' characters and terms consistent from episode to episode.",how:["Every hour it looks for videos on the TV without Portuguese subtitles","Uses the video's own English subtitles, or finds them online","Subtitles in, European Portuguese out, in validated batches","Per-series context: characters, genders and a glossary; a new series is researched first","Checks every line: timing, leftover English, Brazilian forms, reading speed"],built:["Qwen4","Python","Kodi"],runs:"Hourly while the PCs are on, or when asked",short:"Subtitle translator",tag:"European Portuguese subtitles for everything on the TV.",flow:["A video on the TV has no Portuguese subtitles","English subtitles found and translated","Each line is checked","European Portuguese out"]},pt:{name:"Tradutor de legendas",desc:"D\xE1 legendas em portugu\xEAs europeu, sozinho, a todas as s\xE9ries e filmes da televis\xE3o: encontra o que n\xE3o as tem, vai buscar as inglesas e tradu-las com um modelo local, mantendo as personagens e os termos de cada s\xE9rie coerentes de epis\xF3dio para epis\xF3dio.",how:["De hora a hora procura v\xEDdeos da televis\xE3o sem legendas em portugu\xEAs","Usa as legendas inglesas do pr\xF3prio v\xEDdeo, ou encontra-as na internet","Legendas \xE0 entrada, portugu\xEAs europeu \xE0 sa\xEDda, em lotes validados","Contexto por s\xE9rie: personagens, g\xE9neros e um gloss\xE1rio; uma s\xE9rie nova \xE9 estudada primeiro","Verifica cada linha: tempos, ingl\xEAs esquecido, formas do Brasil, velocidade de leitura"],built:["Qwen4","Python","Kodi"],runs:"De hora a hora com os PCs ligados, ou quando eu pedir",short:"Tradutor de legendas",tag:"Legendas em portugu\xEAs europeu para tudo o que passa na televis\xE3o.",flow:["Um v\xEDdeo da televis\xE3o n\xE3o tem legendas em portugu\xEAs","Legendas inglesas encontradas e traduzidas","Cada linha \xE9 verificada","Sai portugu\xEAs europeu"]}},{id:"watchlist",group:"side",opened:"2026-12",en:{name:"Watchlist agent",desc:"Turns the films and series I jot down in my notes into a library on the TV: it finds the right title and the best version, asks me when its rules can't decide, and says in the note itself when one is ready to watch.",how:["A new line in my watchlist is matched to the right film or series","Strict rules pick the version: full HD or better, original audio, season one unless I ask","Web pages are data, not orders: code reads them; the local model that picks has no tools","Anything the rules can't settle becomes one question to me on WhatsApp","Delivered to the TV and checked file by file, then the note says it is ready"],built:["Python","Qwen4","Kodi"],runs:"Hourly when the watchlist grows; delivers while the PCs are on",short:"Watchlist",tag:"What I note down to watch turns up on the TV, ready.",flow:["I add a film or series to my watchlist note","Kaya finds the right title and the best version","Rules check the pick; doubts come to me as a question","It lands on the TV, and the note says it is ready"]},pt:{name:"Agente da lista para ver",desc:"Transforma os filmes e s\xE9ries que aponto nas notas numa biblioteca na televis\xE3o: encontra o t\xEDtulo certo e a melhor vers\xE3o, pergunta-me quando as regras n\xE3o chegam para decidir, e avisa na pr\xF3pria nota quando j\xE1 se pode ver.",how:["Cada linha nova da lista \xE9 associada ao filme ou \xE0 s\xE9rie certa","Regras r\xEDgidas escolhem a vers\xE3o: full HD ou melhor, \xE1udio original, s\xF3 a primeira temporada se n\xE3o pedir mais","As p\xE1ginas da web s\xE3o dados, n\xE3o ordens: \xE9 o c\xF3digo que as l\xEA; o modelo local que escolhe n\xE3o tem ferramentas","O que as regras n\xE3o resolvem passa a ser uma pergunta para mim no WhatsApp","Entregue na televis\xE3o e verificado ficheiro a ficheiro; depois a nota diz que j\xE1 se pode ver"],built:["Python","Qwen4","Kodi"],runs:"De hora a hora quando a lista cresce; entrega com os PCs ligados",short:"Lista para ver",tag:"O que aponto para ver aparece na televis\xE3o, pronto a ver.",flow:["Junto um filme ou uma s\xE9rie \xE0 minha lista para ver","Kaya encontra o t\xEDtulo certo e a melhor vers\xE3o","As regras confirmam a escolha; as d\xFAvidas chegam-me como pergunta","Fica na televis\xE3o, e a nota diz que j\xE1 se pode ver"]}},{id:"personal-hub",group:"side",opened:"2026-11",en:{name:"Personal dashboard",desc:"One page per year with my pay, the days I worked and the home bills, month by month and with charts. It asks the other projects for their numbers instead of copying them, and grows one section at a time.",how:["Pay and days come from the payslip check","Electricity from the bills Kaya already reads; water and gas as I add them","Charts and tables drawn from the same numbers"],built:["Python","FastAPI","SQLite","uPlot"],runs:"Always on, at home and over my private network",short:"Personal dashboard",tag:"Pay, days worked and home bills on one page a year.",flow:["Each project keeps its own numbers","The dashboard asks them when I open it","One page per year, with charts"]},pt:{name:"Painel pessoal",desc:"Uma p\xE1gina por ano com o meu ordenado, os dias que trabalhei e as contas da casa, m\xEAs a m\xEAs e com gr\xE1ficos. Pede os n\xFAmeros aos outros projetos em vez de os copiar, e cresce uma sec\xE7\xE3o de cada vez.",how:["Ordenado e dias v\xEAm da verifica\xE7\xE3o dos recibos","Eletricidade das faturas que o lab j\xE1 l\xEA; \xE1gua e g\xE1s \xE0 medida que os junto","Gr\xE1ficos e tabelas desenhados a partir dos mesmos n\xFAmeros"],built:["Python","FastAPI","SQLite","uPlot"],runs:"Sempre ligado, em casa e pela minha rede privada",short:"Painel pessoal",tag:"Ordenado, dias trabalhados e contas da casa numa p\xE1gina por ano.",flow:["Cada projeto guarda os seus n\xFAmeros","O painel pergunta-lhes quando o abro","Uma p\xE1gina por ano, com gr\xE1ficos"]}},{id:"home-dns",group:"side",opened:"2026-12",en:{name:"Ad blocker",desc:"Refuses ads, trackers, pop-ups and known scam sites before a phone or tablet at home even loads them.",how:["Looks at the name of each server a page asks for, never at the page","Community blocklists, refreshed every day","Counts only: the names people look up are never written to disk"],built:["AdGuard Home","Docker"],runs:"Always on",short:"Ad blocker",tag:"Ads and scam sites are stopped before they load.",flow:["A page asks for an ad server","The name is on a blocklist, so it gets no answer","The page loads without the ad"]},pt:{name:"Bloqueador de an\xFAncios",desc:"Recusa an\xFAncios, rastreadores, pop-ups e sites de burla conhecidos antes de um telem\xF3vel ou tablet de casa sequer os carregar.",how:["Olha para o nome de cada servidor que uma p\xE1gina pede, nunca para a p\xE1gina","Listas de bloqueio da comunidade, atualizadas todos os dias","S\xF3 contagens: os nomes que as pessoas procuram nunca s\xE3o escritos em disco"],built:["AdGuard Home","Docker"],runs:"Sempre ligado",short:"Bloqueador de an\xFAncios",tag:"An\xFAncios e sites de burla s\xE3o travados antes de carregarem.",flow:["Uma p\xE1gina pede um servidor de an\xFAncios","O nome est\xE1 numa lista de bloqueio e n\xE3o tem resposta","A p\xE1gina abre sem o an\xFAncio"]}}],parts:[{id:"voice",en:["Voice","Hears a voice note and turns it into text, at home."],pt:["Voz","Ouve um \xE1udio e passa-o a texto, em casa."],used:["kaya","lab-assistant","lab-notes","idea-pipeline","lab-browser"]},{id:"yes",en:["My yes","Shows me exactly what will happen and waits for one word."],pt:["O meu sim","Mostra-me exatamente o que vai acontecer e espera por uma palavra."],used:["lab-assistant","lab-browser","idea-pipeline","lab-medic"]},{id:"model",en:["Local model","One open model at home, shared by everything that needs to think."],pt:["Modelo local","Um modelo aberto, em casa, partilhado por tudo o que precisa de pensar."],used:["kaya","lab-assistant","lab-browser","idea-pipeline","lab-medic","labwatch","redditcast","subs","watchlist"]},{id:"mcp",en:["Common plug","Every project offers its tools the same way (MCP), so any agent can use them: the other projects, Claude Code or any coding CLI."],pt:["Ficha comum","Cada projeto oferece as suas ferramentas da mesma maneira (MCP), por isso qualquer agente as pode usar: os outros projetos, o Claude Code ou qualquer CLI de programa\xE7\xE3o."],used:["flight-deals","kaya","lab-assistant","lab-browser","lab-notes","labwatch","paywatch","price-scout","series-watch"]},{id:"browser",en:["Real browser","Opens pages the way a person would (Playwright)."],pt:["Browser a s\xE9rio","Abre p\xE1ginas como uma pessoa abriria (Playwright)."],used:["lab-browser","lab-medic","flight-deals","price-scout","paywatch"]}]},kn=()=>document.documentElement.lang.startsWith("pt")?"pt":"en";function Gn(e){let t=globalThis.window?.KAYA_SHOWCASE?.products||{},{projects:i,parts:r}=cs;return{projects:i.map(({id:a,group:s,opened:n,[e]:o})=>({id:a,group:s,opened:n,...o,stats:t[a]?.stats||[]})),parts:r.map(({id:a,used:s,[e]:[n,o]})=>({id:a,used:s,name:n,what:o}))}}function ta(e,t){let i=new Intl.NumberFormat(t==="pt"?"pt-PT":"en",{maximumFractionDigits:0}).format(e.value);return t==="pt"?`${i}${e.pt.startsWith("%")?"":" "}${e.pt.replace(", desde sempre"," at\xE9 agora")}`:e.en==="average idea to pull request, minutes"?`${i} minutes from idea to pull request, on average`:e.en==="pull requests passing their final grade, %"?`${i}% of pull requests passed their final grade`:`${i} ${e.en.replace(", all time"," so far")}`}function Vn(e,t){let i=Object.fromEntries(e.map(r=>[r.id,r.stats]));document.querySelectorAll("[data-stat]").forEach(r=>{let a=i[r.dataset.stat][0];a&&(r.textContent=ta(a,t),r.classList.add("live"))}),document.querySelectorAll("[data-stats]").forEach(r=>r.append(...i[r.dataset.stats].slice(0,+r.dataset.max).map(a=>{let s=document.createElement("li");return s.textContent=ta(a,t),s})))}var bi=cs.projects.length,Bn={en:{16:"Sixteen",17:"Seventeen",18:"Eighteen",19:"Nineteen",20:"Twenty"},pt:{16:"Dezasseis",17:"Dezassete",18:"Dezoito",19:"Dezanove",20:"Vinte"}},Qt={en:Bn.en[bi]||String(bi),pt:Bn.pt[bi]||String(bi)},Si={en:Qt.en.toLowerCase(),pt:Qt.pt.toLowerCase()},ea=cs.projects.filter(e=>e.group==="scout").length,zn={en:{5:"Five",6:"Six",7:"Seven",8:"Eight"},pt:{5:"Cinco",6:"Seis",7:"Sete",8:"Oito"}},Hn={en:{groups:{talk:"Interactive agents",build:"Builder agents",scout:"Scout agents",side:"Side projects"},runs:"Runs",built:"Built with",close:"Close",photo:"Gustavo Abreu, smiling, sitting on a light sofa",form:{name:"Your name",email:"Your email",message:"Your message",send:"Send"},story:["In December 2025 I started a chatbot for my friends' WhatsApp group. It reads along, remembers years of conversation and answers when someone calls it. I trained a model on our own messages, tested it against an untouched one, and the untouched one won. So I dropped mine.","Then I wanted to ask it about other things: flights, prices, my notes. Every new wish needed the same parts. Something that hears a voice note. Something that asks me before it acts. A way for each project to know what the others can already do. I built those parts once and kept reusing them.","In September 2026 I built the agent that builds the others. I send it an idea from my phone. It asks its questions, writes a plan, writes the code and opens a pull request for me to read. Fourteen projects have joined since that month, and this website started as a message to it.","By day I am a forward deployed engineer at KI performance in Lisbon, taking AI products from the first talk with a client to the day they are handed over. Kaya is the same job at home, with me as the client. It is still growing."],jobs:[["2026 to now","Forward Deployed Engineer","KI performance, Lisbon"],["2022 to 2025","Machine Learning Engineer, then AI Engineer","Axians Portugal"],["2017 to 2021","Tutor and assistant teacher","Tira Teimas, Oeiras"]],principles:[["Private by default","My friends' messages, photos and voice notes are processed at home and are never sent to a cloud AI."],["Agents propose, a person approves","Anything that writes, merges or deploys waits for my yes."],["Measured, not assumed","Changes to the group chat are checked against a test set before they go live."],["Open to any agent","WhatsApp is how I talk to it, but every service also speaks MCP, so Claude Code or any coding CLI, from any provider, can use it, and the services use each other the same way."]],offer:"full-stack websites, data architecture for companies, hardware and IoT projects, multilingual and cross-platform products",portrait:{title:"Gustavo Abreu, AI engineer",about:`Gustavo Abreu builds AI agents. ${Qt.en} of his projects run at home, under the name Kaya.`,nav:["Work","All projects","My story","Contact"],h1:"I build AI agents that do real work.",intro:`I'm Gustavo Abreu, an AI and forward deployed engineer in Lisbon. At home I run Kaya: ${Si.en} projects that answer my friends, watch prices, write code, and ask me before they act.`,go:"See the work",three:"Three that show how I work",idea:"It reads links and photos, asks its questions on WhatsApp, writes the plan, builds it with no network access, and grades its own work before I see it.",friends:"It counts instead of guessing, cites the page of a shared PDF, and keeps a new fact about someone only when two of the group's own messages say so. Only a question that needs the web, and names no member, leaves home.",browser:"One action at a time, checked by rules in code and not by the model. It never types a password, and banks are read-only.",chat:["@Kaya who still owes money for the dinner?","Two people. You paid for six on Friday, and four have said they sent it.","and who picked that restaurant","You did. Twice."],invented:"Invented conversation, to show the idea.",draft:["Draft reply","Hi, Thursday at 15:00 works for me. See you then.","Waiting for my word","send","Sent, because you said so","sent","Try it. Nothing goes out until someone says so."],all:`All ${Si.en}`,under:"The numbers come from the projects themselves and update on their own.",story:"My story",worked:"Where I've worked",hold:"What I hold on to",touch:"Get in touch",ask:"About a role, a talk, a project, or a question on how any of this works. It reaches me directly.",also:"I also take on work: "},metro:{title:"Kaya network map",about:`${Qt.en} projects drawn as a transit map, with Kaya as the central station. By Gustavo Abreu.`,nav:["Shared parts","Timetable","History","Help point"],h1:`${Qt.en} AI projects, one network.`,intro:"I'm Gustavo Abreu, an AI engineer in Lisbon. I built these at home. Every message I send changes trains at Kaya.",ride:"Take a ride",rides:[["lab-notes","Dictate a note"],["idea-pipeline","Send an idea"],["flight-deals","Catch a cheap flight"],["redditcast","Monday's podcast"]],grow:"Watch it grow",lines:{talk:"Interactive line",build:"Builder line",scout:"Scout line",side:"Side line"},map:`Map of the ${Si.en} projects`,parts:"Built once, used by many",partsText:"Most projects are made from the same few parts. Pick one to see every station that uses it.",stations:"stations",times:"Timetable",timesText:"When each one runs, and what it has done. The numbers update on their own.",cols:["Station","Runs","So far"],none:"Not counted yet",story:"How the network grew",who:"Network planner and builder",rules:"House rules",help:"Help point",ask:"Ask about a role, a talk, a project, or how any of this works. It reaches me directly.",also:"I also take on work: ",grown:(e,t,i)=>`${e}: ${t}. ${i} of ${bi}.`,used:(e,t)=>`${e}: used by ${t} of ${bi} projects`,shared:"Shared parts"},house:{title:"Kaya, the house",about:`A small 3D house where ${Si.en} AI projects live. Built by Gustavo Abreu.`,lamp:"Switch the lights",h1:`${Qt.en} AI projects live in my house.`,intro:"I'm Gustavo Abreu, an AI engineer in Lisbon. This is Kaya, the system I built at home. Come in and touch things.",go:"Come in",clock:{day:e=>`It is ${e} in Lisbon, so the sun is up.`,night:e=>`It is ${e} in Lisbon, so the lights are on.`},rooms:[["talk","The living room","Where people talk to it. The sofa belongs to my friends, the rest is mine."],["build","The workshop","Where new projects get made, repaired and measured."],["scout","The lookout",`${zn.en[ea]||ea} watchers with one job each: say something only when it is worth it.`],["side","The TV room","Things I wanted at home, so I built them."]],story:"Who lives here",rules:"House rules",bell:"Ring the bell",ask:"About a role, a talk, a project, or how any of this works. I also take on work: ",ring:"Ring"}},pt:{groups:{talk:"Agentes interativos",build:"Agentes construtores",scout:"Agentes batedores",side:"Projetos paralelos"},runs:"Corre",built:"Feito com",close:"Fechar",photo:"Gustavo Abreu, a sorrir, sentado num sof\xE1 claro",form:{name:"O teu nome",email:"O teu email",message:"A tua mensagem",send:"Enviar"},story:["Em dezembro de 2025 comecei um chatbot para o grupo de WhatsApp dos meus amigos. L\xEA tudo, lembra-se de anos de conversa e responde quando algu\xE9m o chama. Treinei um modelo com as nossas mensagens, comparei-o com um modelo de base, e ganhou o de base. Deitei o meu fora.","Depois quis perguntar-lhe outras coisas: voos, pre\xE7os, as minhas notas. Cada novo desejo precisava das mesmas pe\xE7as. Algo que ouvisse um \xE1udio. Algo que me perguntasse antes de agir. Uma forma de cada projeto saber o que os outros j\xE1 sabem fazer. Constru\xED essas pe\xE7as uma vez e fui-as reutilizando.","Em setembro de 2026 constru\xED o agente que constr\xF3i os outros. Mando-lhe uma ideia do telem\xF3vel. Faz as suas perguntas, escreve um plano, escreve o c\xF3digo e abre um pull request para eu ler. Desde esse m\xEAs juntaram-se catorze projetos, e este site come\xE7ou com uma mensagem para ele.","Durante o dia sou forward deployed engineer na KI performance, em Lisboa: levo produtos de IA desde a primeira conversa com um cliente at\xE9 ao dia da entrega. A Kaya \xE9 o mesmo trabalho em casa, comigo como cliente. E continua a crescer."],jobs:[["2026 at\xE9 hoje","Forward Deployed Engineer","KI performance, Lisboa"],["2022 a 2025","Machine Learning Engineer, depois AI Engineer","Axians Portugal"],["2017 a 2021","Explicador e professor assistente","Tira Teimas, Oeiras"]],principles:[["Privado por defeito","As mensagens, fotos e \xE1udios dos meus amigos s\xE3o processados em casa e nunca v\xE3o para uma IA na nuvem."],["Os agentes prop\xF5em, uma pessoa aprova","Tudo o que escreve, junta ou publica espera pelo meu sim."],["Medido, n\xE3o assumido","As mudan\xE7as ao chat do grupo passam por um conjunto de testes antes de irem para o ar."],["Aberto a qualquer agente","O WhatsApp \xE9 por onde falo com ele, mas todos os servi\xE7os tamb\xE9m falam MCP, por isso o Claude Code ou qualquer CLI de programa\xE7\xE3o, de qualquer fornecedor, os pode usar, e os servi\xE7os usam-se uns aos outros da mesma forma."]],offer:"sites full-stack, arquitetura de dados para empresas, projetos de hardware e IoT, produtos em v\xE1rias l\xEDnguas e plataformas",portrait:{title:"Gustavo Abreu, engenheiro de IA",about:`O Gustavo Abreu constr\xF3i agentes de IA. ${Qt.pt} dos seus projetos correm em casa, com o nome Kaya.`,nav:["Trabalho","Todos os projetos","A minha hist\xF3ria","Contacto"],h1:"Construo agentes de IA que trabalham a s\xE9rio.",intro:`Sou o Gustavo Abreu, engenheiro de IA e forward deployed engineer em Lisboa. Em casa tenho a Kaya: ${Si.pt} projetos que respondem aos meus amigos, vigiam pre\xE7os, escrevem c\xF3digo e me perguntam antes de agir.`,go:"Ver o trabalho",three:"Tr\xEAs que mostram como trabalho",idea:"L\xEA links e fotos, faz as suas perguntas no WhatsApp, escreve o plano, constr\xF3i tudo sem acesso \xE0 rede e avalia o pr\xF3prio trabalho antes de eu o ver.",friends:"Conta em vez de adivinhar, cita a p\xE1gina de um PDF partilhado e s\xF3 guarda um facto novo sobre algu\xE9m quando duas mensagens do grupo o confirmam. S\xF3 sai de casa uma pergunta que precise da web e que n\xE3o nomeie ningu\xE9m do grupo.",browser:"Uma a\xE7\xE3o de cada vez, verificada por regras em c\xF3digo e n\xE3o pelo modelo. Nunca escreve uma palavra-passe, e nos bancos s\xF3 l\xEA.",chat:["@Kaya quem \xE9 que ainda deve dinheiro do jantar?","Duas pessoas. Pagaste por seis na sexta e quatro j\xE1 disseram que enviaram.","e quem \xE9 que escolheu aquele restaurante","Foste tu. Duas vezes."],invented:"Conversa inventada, para mostrar a ideia.",draft:["Rascunho da resposta","Ol\xE1, quinta \xE0s 15:00 d\xE1-me jeito. At\xE9 l\xE1.","\xC0 espera da minha palavra","enviar","Enviado, porque tu disseste","enviado","Experimenta. Nada sai sem algu\xE9m o dizer."],all:`Os ${Si.pt}`,under:"Os n\xFAmeros v\xEAm dos pr\xF3prios projetos e atualizam-se sozinhos.",story:"A minha hist\xF3ria",worked:"Onde trabalhei",hold:"Do que n\xE3o abdico",touch:"Fala comigo",ask:"Sobre uma vaga, uma palestra, um projeto, ou como \xE9 que isto funciona. A mensagem chega-me diretamente.",also:"Tamb\xE9m aceito trabalhos: "},metro:{title:"Mapa da rede Kaya",about:`${Qt.pt} projetos desenhados como um mapa de metro, com a Kaya como esta\xE7\xE3o central. Por Gustavo Abreu.`,nav:["Pe\xE7as comuns","Hor\xE1rio","Hist\xF3ria","Ajuda"],h1:`${Qt.pt} projetos de IA, uma s\xF3 rede.`,intro:"Sou o Gustavo Abreu, engenheiro de IA em Lisboa. Constru\xED isto tudo em casa. Cada mensagem que envio muda de linha na Kaya.",ride:"Faz uma viagem",rides:[["lab-notes","Ditar uma nota"],["idea-pipeline","Enviar uma ideia"],["flight-deals","Apanhar um voo barato"],["redditcast","O podcast de segunda"]],grow:"V\xEA a rede crescer",lines:{talk:"Linha interativa",build:"Linha construtora",scout:"Linha batedora",side:"Linha paralela"},map:`Mapa dos ${Si.pt} projetos`,parts:"Feito uma vez, usado por muitos",partsText:"Quase todos os projetos s\xE3o feitos das mesmas poucas pe\xE7as. Escolhe uma para ver as esta\xE7\xF5es que a usam.",stations:"esta\xE7\xF5es",times:"Hor\xE1rio",timesText:"Quando corre cada um e o que j\xE1 fez. Os n\xFAmeros atualizam-se sozinhos.",cols:["Esta\xE7\xE3o","Corre","At\xE9 agora"],none:"Ainda sem contagem",story:"Como a rede cresceu",who:"Planeou e construiu a rede",rules:"Regras da casa",help:"Ponto de ajuda",ask:"Pergunta sobre uma vaga, uma palestra, um projeto, ou como \xE9 que isto funciona. A mensagem chega-me diretamente.",also:"Tamb\xE9m aceito trabalhos: ",grown:(e,t,i)=>`${e}: ${t}. ${i} de ${bi}.`,used:(e,t)=>`${e}: em ${t} de ${bi} projetos`,shared:"Pe\xE7as comuns"},house:{title:"Kaya, a casa",about:`Uma pequena casa em 3D onde vivem ${Si.pt} projetos de IA. Constru\xEDda por Gustavo Abreu.`,lamp:"Mudar as luzes",h1:`${Qt.pt} projetos de IA vivem em minha casa.`,intro:"Sou o Gustavo Abreu, engenheiro de IA em Lisboa. Esta \xE9 a Kaya, o sistema que constru\xED em casa. Entra e mexe em tudo.",go:"Entrar",clock:{day:e=>`Hora de Lisboa: ${e}, por isso ainda \xE9 de dia.`,night:e=>`Hora de Lisboa: ${e}, por isso as luzes est\xE3o acesas.`},rooms:[["talk","A sala","Onde se fala com ela. O sof\xE1 \xE9 dos meus amigos, o resto \xE9 meu."],["build","A oficina","Onde os projetos novos s\xE3o feitos, reparados e medidos."],["scout","O miradouro",`${zn.pt[ea]||ea} vigias com uma s\xF3 tarefa: avisar apenas quando vale a pena.`],["side","A sala da TV","Coisas que eu queria ter em casa, por isso constru\xED-as."]],story:"Quem vive aqui",rules:"Regras da casa",bell:"Toca \xE0 campainha",ask:"Sobre uma vaga, uma palestra, um projeto, ou como \xE9 que isto funciona. Tamb\xE9m aceito trabalhos: ",ring:"Tocar"}}},Wn=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;var Ks=1e3,vi=1001,Js=1002,Et=1003,qn=1004,Ah=1005,Gt=1006,Rh=1007,ja=1008,Ni=1009,Ch=1010,Ph=1011,fl=1012,Lh=1013,Xi=1014,Ya=1015,Ii=1016,ml=1017,gl=1018,hn=1020,Nh=35902,Ih=35899,Dh=1021,Uh=1022,Fa=1023,qr=1026,Ba=1027,Oh=1028,vl=1029,za=1030,_l=1031,xl=1033,Fh=33776,Bh=33777,zh=33778,kh=33779,Gh=35840,Vh=35841,Hh=35842,Wh=35843,qh=36196,Xh=37492,jh=37496,Yh=37488,Kh=37489,Jh=37490,Zh=37491,$h=37808,Qh=37809,eu=37810,tu=37811,iu=37812,ru=37813,au=37814,su=37815,nu=37816,ou=37817,lu=37818,hu=37819,uu=37820,cu=37821,du=36492,pu=36494,fu=36495,mu=36283,gu=36284,vu=36285,_u=36286,ka=2300,Zs=2301,ds=2302,Xn=2303,jn=2400,Yn=2401,Kn=2402,xu=3200,zt="srgb",$s="srgb-linear",Ga="linear",Va="srgb",ps=7680,yu=35044,ji=2e3;function Ha(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}var Jn={};function Zn(...e){let t="THREE."+e.shift();console.log(t,...e)}function yl(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Le(...e){e=yl(e);let t="THREE."+e.shift();{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Re(...e){e=yl(e);let t="THREE."+e.shift();{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function _i(...e){let t=e.join(" ");t in Jn||(Jn[t]=!0,Le(...e))}var Mu={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},wt="00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff".split("."),fs=Math.PI/180,Qs=180/Math.PI;function br(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(wt[e&255]+wt[e>>8&255]+wt[e>>16&255]+wt[e>>24&255]+"-"+wt[t&255]+wt[t>>8&255]+"-"+wt[t>>16&15|64]+wt[t>>24&255]+"-"+wt[i&63|128]+wt[i>>8&255]+"-"+wt[i>>16&255]+wt[i>>24&255]+wt[r&255]+wt[r>>8&255]+wt[r>>16&255]+wt[r>>24&255]).toLowerCase()}function Ve(e,t,i){return Math.max(t,Math.min(i,e))}function ms(e,t,i){return(1-i)*e+i*t}function en(e){return 2**Math.floor(Math.log2(e))}function gs(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127}}var ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ve(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,n){let o=i[r+0],h=i[r+1],l=i[r+2],u=i[r+3],c=a[s+0],d=a[s+1],f=a[s+2],p=a[s+3];if(u!==p||o!==c||h!==d||l!==f){let _=o*c+h*d+l*f+u*p;_<0&&(c=-c,d=-d,f=-f,p=-p,_=-_);let x=1-n;if(_<.9995){let m=Math.acos(_),S=Math.sin(m);x=Math.sin(x*m)/S,n=Math.sin(n*m)/S,o=o*x+c*n,h=h*x+d*n,l=l*x+f*n,u=u*x+p*n}else{o=o*x+c*n,h=h*x+d*n,l=l*x+f*n,u=u*x+p*n;let m=1/Math.sqrt(o*o+h*h+l*l+u*u);o*=m,h*=m,l*=m,u*=m}}e[t]=o,e[t+1]=h,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,s){let n=i[r],o=i[r+1],h=i[r+2],l=i[r+3],u=a[s],c=a[s+1],d=a[s+2],f=a[s+3];return e[t]=n*f+l*u+o*d-h*c,e[t+1]=o*f+l*c+h*u-n*d,e[t+2]=h*f+l*d+n*c-o*u,e[t+3]=l*f-n*u-o*c-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,n=Math.cos,o=Math.sin,h=n(i/2),l=n(r/2),u=n(a/2),c=o(i/2),d=o(r/2),f=o(a/2);switch(s){case"XYZ":this._x=c*l*u+h*d*f,this._y=h*d*u-c*l*f,this._z=h*l*f+c*d*u,this._w=h*l*u-c*d*f;break;case"YXZ":this._x=c*l*u+h*d*f,this._y=h*d*u-c*l*f,this._z=h*l*f-c*d*u,this._w=h*l*u+c*d*f;break;case"ZXY":this._x=c*l*u-h*d*f,this._y=h*d*u+c*l*f,this._z=h*l*f+c*d*u,this._w=h*l*u-c*d*f;break;case"ZYX":this._x=c*l*u-h*d*f,this._y=h*d*u+c*l*f,this._z=h*l*f-c*d*u,this._w=h*l*u+c*d*f;break;case"YZX":this._x=c*l*u+h*d*f,this._y=h*d*u+c*l*f,this._z=h*l*f-c*d*u,this._w=h*l*u-c*d*f;break;case"XZY":this._x=c*l*u-h*d*f,this._y=h*d*u-c*l*f,this._z=h*l*f+c*d*u,this._w=h*l*u+c*d*f;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],n=t[5],o=t[9],h=t[2],l=t[6],u=t[10],c=i+n+u;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(l-o)*d,this._y=(a-h)*d,this._z=(s-r)*d}else if(i>n&&i>u){let d=2*Math.sqrt(1+i-n-u);this._w=(l-o)/d,this._x=.25*d,this._y=(r+s)/d,this._z=(a+h)/d}else if(n>u){let d=2*Math.sqrt(1+n-i-u);this._w=(a-h)/d,this._x=(r+s)/d,this._y=.25*d,this._z=(o+l)/d}else{let d=2*Math.sqrt(1+u-i-n);this._w=(s-r)/d,this._x=(a+h)/d,this._y=(o+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=i,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,n=t._x,o=t._y,h=t._z,l=t._w;return this._x=i*l+s*n+r*h-a*o,this._y=r*l+s*o+a*n-i*h,this._z=a*l+s*h+i*o-r*n,this._w=s*l-i*n-r*o-a*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,n=this.dot(e);n<0&&(i=-i,r=-r,a=-a,s=-s,n=-n);let o=1-t;if(n<.9995){let h=Math.acos(n),l=Math.sin(h);o=Math.sin(o*h)/l,t=Math.sin(t*h)/l,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($n.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($n.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,n=e.z,o=e.w,h=2*(s*r-n*i),l=2*(n*t-a*r),u=2*(a*i-s*t);return this.x=t+o*h+s*u-n*l,this.y=i+o*l+n*h-a*u,this.z=r+o*u+a*l-s*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,n=t.y,o=t.z;return this.x=r*o-a*n,this.y=a*s-i*o,this.z=i*n-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vs.copy(this).projectOnVector(e),this.sub(vs)}reflect(e){return this.sub(vs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ve(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vs=new I,$n=new Zi,De=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,s,n,o,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,n,o,h)}set(e,t,i,r,a,s,n,o,h){let l=this.elements;return l[0]=e,l[1]=r,l[2]=n,l[3]=t,l[4]=a,l[5]=o,l[6]=i,l[7]=s,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],n=i[3],o=i[6],h=i[1],l=i[4],u=i[7],c=i[2],d=i[5],f=i[8],p=r[0],_=r[3],x=r[6],m=r[1],S=r[4],y=r[7],b=r[2],R=r[5],w=r[8];return a[0]=s*p+n*m+o*b,a[3]=s*_+n*S+o*R,a[6]=s*x+n*y+o*w,a[1]=h*p+l*m+u*b,a[4]=h*_+l*S+u*R,a[7]=h*x+l*y+u*w,a[2]=c*p+d*m+f*b,a[5]=c*_+d*S+f*R,a[8]=c*x+d*y+f*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],n=e[5],o=e[6],h=e[7],l=e[8];return t*s*l-t*n*h-i*a*l+i*n*o+r*a*h-r*s*o}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],n=e[5],o=e[6],h=e[7],l=e[8],u=l*s-n*h,c=n*o-l*a,d=h*a-s*o,f=t*u+i*c+r*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/f;return e[0]=u*p,e[1]=(r*h-l*i)*p,e[2]=(n*i-r*s)*p,e[3]=c*p,e[4]=(l*t-r*o)*p,e[5]=(r*a-n*t)*p,e[6]=d*p,e[7]=(i*o-h*t)*p,e[8]=(s*t-i*a)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,n){let o=Math.cos(a),h=Math.sin(a);return this.set(i*o,i*h,-i*(o*s+h*n)+s+e,-r*h,r*o,-r*(-h*s+o*n)+n+t,0,0,1),this}scale(e,t){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_s.makeScale(e,t)),this}rotate(e){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_s.makeRotation(-e)),this}translate(e,t){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_s.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_s=new De,Qn=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eo=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),je=(function(){let e={enabled:!0,workingColorSpace:$s,spaces:{},convert:function(a,s,n){return this.enabled===!1||s===n||!s||!n||(this.spaces[s].transfer==="srgb"&&(a.r=yi(a.r),a.g=yi(a.g),a.b=yi(a.b)),this.spaces[s].primaries!==this.spaces[n].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer==="srgb"&&(a.r=vr(a.r),a.g=vr(a.g),a.b=vr(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===""?Ga:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,n){return a.copy(this.spaces[n].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[$s]:{primaries:t,whitePoint:r,transfer:Ga,toXYZ:Qn,fromXYZ:eo,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:t,whitePoint:r,transfer:Va,toXYZ:Qn,fromXYZ:eo,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),e})();function yi(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function vr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var tr,Su=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{tr===void 0&&(tr=Ha("canvas")),tr.width=e.width,tr.height=e.height;let r=tr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=tr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ha("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=yi(a[s]/255)*255;return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(yi(t[i]/255)*255):t[i]=yi(t[i]);return{data:t,width:e.width,height:e.height}}return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bu=0,un=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,n=r.length;s<n;s++)r[s].isDataTexture?a.push(xs(r[s].image)):a.push(xs(r[s]))}else a=xs(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function xs(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Su.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var Eu=0,ys=new I,Vt=class Da extends Ji{constructor(t=Da.DEFAULT_IMAGE,i=Da.DEFAULT_MAPPING,r=vi,a=vi,s=Gt,n=ja,o=Fa,h=Ni,l=Da.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=br(),this.name="",this.source=new un(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=s,this.minFilter=n,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ys).x}get height(){return this.source.getSize(ys).y}get depth(){return this.source.getSize(ys).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Le(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];a===void 0?Le(`Texture.setValues(): property '${i}' does not exist.`):a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ks:t.x-=Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case Js:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x-=Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case Ks:t.y-=Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case Js:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y-=Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null,Vt.DEFAULT_MAPPING=300,Vt.DEFAULT_ANISOTROPY=1;var nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ve(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,s=e.elements,n=s[0],o=s[4],h=s[8],l=s[1],u=s[5],c=s[9],d=s[2],f=s[6],p=s[10];if(Math.abs(o-l)<.01&&Math.abs(h-d)<.01&&Math.abs(c-f)<.01){if(Math.abs(o+l)<.1&&Math.abs(h+d)<.1&&Math.abs(c+f)<.1&&Math.abs(n+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(n+1)/2,m=(u+1)/2,S=(p+1)/2,y=(o+l)/4,b=(h+d)/4,R=(c+f)/4;return x>m&&x>S?x<.01?(i=0,a=r=.707106781):(i=Math.sqrt(x),r=y/i,a=b/i):m>S?m<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(m),i=y/r,a=R/r):S<.01?(r=i=.707106781,a=0):(a=Math.sqrt(S),i=b/a,r=R/a),this.set(i,r,a,t),this}let _=Math.sqrt((f-c)*(f-c)+(h-d)*(h-d)+(l-o)*(l-o));return Math.abs(_)<.001&&(_=1),this.x=(f-c)/_,this.y=(h-d)/_,this.z=(l-o)/_,this.w=Math.acos((n+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tu=class extends Ji{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Vt({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++){let n=this.textures[a],o=n.images?n.images[0]:n.image;o.width=e,o.height=t,o.depth=i,n.isData3DTexture!==!0&&(n.isArrayTexture=o.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new un(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Tu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ml=class extends Vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Et,this.minFilter=Et,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},wu=class extends Vt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Et,this.minFilter=Et,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},st=class Sl{static{this.prototype.isMatrix4=!0}constructor(t,i,r,a,s,n,o,h,l,u,c,d,f,p,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,s,n,o,h,l,u,c,d,f,p,_,x)}set(t,i,r,a,s,n,o,h,l,u,c,d,f,p,_,x){let m=this.elements;return m[0]=t,m[4]=i,m[8]=r,m[12]=a,m[1]=s,m[5]=n,m[9]=o,m[13]=h,m[2]=l,m[6]=u,m[10]=c,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sl().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1)):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2)),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/ir.setFromMatrixColumn(t,0).length(),s=1/ir.setFromMatrixColumn(t,1).length(),n=1/ir.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*s,i[5]=r[5]*s,i[6]=r[6]*s,i[7]=0,i[8]=r[8]*n,i[9]=r[9]*n,i[10]=r[10]*n,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,s=t.z,n=Math.cos(r),o=Math.sin(r),h=Math.cos(a),l=Math.sin(a),u=Math.cos(s),c=Math.sin(s);if(t.order==="XYZ"){let d=n*u,f=n*c,p=o*u,_=o*c;i[0]=h*u,i[4]=-h*c,i[8]=l,i[1]=f+p*l,i[5]=d-_*l,i[9]=-o*h,i[2]=_-d*l,i[6]=p+f*l,i[10]=n*h}else if(t.order==="YXZ"){let d=h*u,f=h*c,p=l*u,_=l*c;i[0]=d+_*o,i[4]=p*o-f,i[8]=n*l,i[1]=n*c,i[5]=n*u,i[9]=-o,i[2]=f*o-p,i[6]=_+d*o,i[10]=n*h}else if(t.order==="ZXY"){let d=h*u,f=h*c,p=l*u,_=l*c;i[0]=d-_*o,i[4]=-n*c,i[8]=p+f*o,i[1]=f+p*o,i[5]=n*u,i[9]=_-d*o,i[2]=-n*l,i[6]=o,i[10]=n*h}else if(t.order==="ZYX"){let d=n*u,f=n*c,p=o*u,_=o*c;i[0]=h*u,i[4]=p*l-f,i[8]=d*l+_,i[1]=h*c,i[5]=_*l+d,i[9]=f*l-p,i[2]=-l,i[6]=o*h,i[10]=n*h}else if(t.order==="YZX"){let d=n*h,f=n*l,p=o*h,_=o*l;i[0]=h*u,i[4]=_-d*c,i[8]=p*c+f,i[1]=c,i[5]=n*u,i[9]=-o*u,i[2]=-l*u,i[6]=f*c+p,i[10]=d-_*c}else if(t.order==="XZY"){let d=n*h,f=n*l,p=o*h,_=o*l;i[0]=h*u,i[4]=-c,i[8]=l*u,i[1]=d*c+_,i[5]=n*u,i[9]=f*c-p,i[2]=p*c-f,i[6]=o*u,i[10]=_*c+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Au,t,Ru)}lookAt(t,i,r){let a=this.elements;return It.subVectors(t,i),It.lengthSq()===0&&(It.z=1),It.normalize(),Ei.crossVectors(r,It),Ei.lengthSq()===0&&(Math.abs(r.z)===1?It.x+=1e-4:It.z+=1e-4,It.normalize(),Ei.crossVectors(r,It)),Ei.normalize(),ia.crossVectors(It,Ei),a[0]=Ei.x,a[4]=ia.x,a[8]=It.x,a[1]=Ei.y,a[5]=ia.y,a[9]=It.y,a[2]=Ei.z,a[6]=ia.z,a[10]=It.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,s=this.elements,n=r[0],o=r[4],h=r[8],l=r[12],u=r[1],c=r[5],d=r[9],f=r[13],p=r[2],_=r[6],x=r[10],m=r[14],S=r[3],y=r[7],b=r[11],R=r[15],w=a[0],N=a[4],D=a[8],L=a[12],B=a[1],P=a[5],H=a[9],q=a[13],Z=a[2],V=a[6],k=a[10],O=a[14],Y=a[3],fe=a[7],ue=a[11],K=a[15];return s[0]=n*w+o*B+h*Z+l*Y,s[4]=n*N+o*P+h*V+l*fe,s[8]=n*D+o*H+h*k+l*ue,s[12]=n*L+o*q+h*O+l*K,s[1]=u*w+c*B+d*Z+f*Y,s[5]=u*N+c*P+d*V+f*fe,s[9]=u*D+c*H+d*k+f*ue,s[13]=u*L+c*q+d*O+f*K,s[2]=p*w+_*B+x*Z+m*Y,s[6]=p*N+_*P+x*V+m*fe,s[10]=p*D+_*H+x*k+m*ue,s[14]=p*L+_*q+x*O+m*K,s[3]=S*w+y*B+b*Z+R*Y,s[7]=S*N+y*P+b*V+R*fe,s[11]=S*D+y*H+b*k+R*ue,s[15]=S*L+y*q+b*O+R*K,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],s=t[12],n=t[1],o=t[5],h=t[9],l=t[13],u=t[2],c=t[6],d=t[10],f=t[14],p=t[3],_=t[7],x=t[11],m=t[15],S=h*f-l*d,y=o*f-l*c,b=o*d-h*c,R=n*f-l*u,w=n*d-h*u,N=n*c-o*u;return i*(_*S-x*y+m*b)-r*(p*S-x*R+m*w)+a*(p*y-_*R+m*N)-s*(p*b-_*w+x*N)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],s=t[1],n=t[5],o=t[9],h=t[2],l=t[6],u=t[10];return i*(n*u-o*l)-r*(s*u-o*h)+a*(s*l-n*h)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],s=t[3],n=t[4],o=t[5],h=t[6],l=t[7],u=t[8],c=t[9],d=t[10],f=t[11],p=t[12],_=t[13],x=t[14],m=t[15],S=i*o-r*n,y=i*h-a*n,b=i*l-s*n,R=r*h-a*o,w=r*l-s*o,N=a*l-s*h,D=u*_-c*p,L=u*x-d*p,B=u*m-f*p,P=c*x-d*_,H=c*m-f*_,q=d*m-f*x,Z=S*q-y*H+b*P+R*B-w*L+N*D;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/Z;return t[0]=(o*q-h*H+l*P)*V,t[1]=(a*H-r*q-s*P)*V,t[2]=(_*N-x*w+m*R)*V,t[3]=(d*w-c*N-f*R)*V,t[4]=(h*B-n*q-l*L)*V,t[5]=(i*q-a*B+s*L)*V,t[6]=(x*b-p*N-m*y)*V,t[7]=(u*N-d*b+f*y)*V,t[8]=(n*H-o*B+l*D)*V,t[9]=(r*B-i*H-s*D)*V,t[10]=(p*w-_*b+m*S)*V,t[11]=(c*b-u*w-f*S)*V,t[12]=(o*L-n*P-h*D)*V,t[13]=(i*P-r*L+a*D)*V,t[14]=(_*y-p*R-x*S)*V,t[15]=(u*R-c*y+d*S)*V,this}scale(t){let i=this.elements,r=t.x,a=t.y,s=t.z;return i[0]*=r,i[4]*=a,i[8]*=s,i[1]*=r,i[5]*=a,i[9]*=s,i[2]*=r,i[6]*=a,i[10]*=s,i[3]*=r,i[7]*=a,i[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),s=1-r,n=t.x,o=t.y,h=t.z,l=s*n,u=s*o;return this.set(l*n+r,l*o-a*h,l*h+a*o,0,l*o+a*h,u*o+r,u*h-a*n,0,l*h-a*o,u*h+a*n,s*h*h+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,s,n){return this.set(1,r,s,0,t,1,n,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,s=i._x,n=i._y,o=i._z,h=i._w,l=s+s,u=n+n,c=o+o,d=s*l,f=s*u,p=s*c,_=n*u,x=n*c,m=o*c,S=h*l,y=h*u,b=h*c,R=r.x,w=r.y,N=r.z;return a[0]=(1-(_+m))*R,a[1]=(f+b)*R,a[2]=(p-y)*R,a[3]=0,a[4]=(f-b)*w,a[5]=(1-(d+m))*w,a[6]=(x+S)*w,a[7]=0,a[8]=(p+y)*N,a[9]=(x-S)*N,a[10]=(1-(d+_))*N,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let s=this.determinantAffine();if(s===0)return r.set(1,1,1),i.identity(),this;let n=ir.set(a[0],a[1],a[2]).length(),o=ir.set(a[4],a[5],a[6]).length(),h=ir.set(a[8],a[9],a[10]).length();s<0&&(n=-n),qt.copy(this);let l=1/n,u=1/o,c=1/h;return qt.elements[0]*=l,qt.elements[1]*=l,qt.elements[2]*=l,qt.elements[4]*=u,qt.elements[5]*=u,qt.elements[6]*=u,qt.elements[8]*=c,qt.elements[9]*=c,qt.elements[10]*=c,i.setFromRotationMatrix(qt),r.x=n,r.y=o,r.z=h,this}makePerspective(t,i,r,a,s,n,o=ji,h=!1){let l=this.elements,u=2*s/(i-t),c=2*s/(r-a),d=(i+t)/(i-t),f=(r+a)/(r-a),p,_;if(h)p=s/(n-s),_=n*s/(n-s);else if(o===2e3)p=-(n+s)/(n-s),_=-2*n*s/(n-s);else if(o===2001)p=-n/(n-s),_=-n*s/(n-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,i,r,a,s,n,o=ji,h=!1){let l=this.elements,u=2/(i-t),c=2/(r-a),d=-(i+t)/(i-t),f=-(r+a)/(r-a),p,_;if(h)p=1/(n-s),_=n/(n-s);else if(o===2e3)p=-2/(n-s),_=-(n+s)/(n-s);else if(o===2001)p=-1/(n-s),_=-s/(n-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=c,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},ir=new I,qt=new st,Au=new I(0,0,0),Ru=new I(1,1,1),Ei=new I,ia=new I,It=new I,to=new st,io=new Zi,xr=class bl{constructor(t=0,i=0,r=0,a=bl.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,s=a[0],n=a[4],o=a[8],h=a[1],l=a[5],u=a[9],c=a[2],d=a[6],f=a[10];switch(i){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-n,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-c,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,f),this._z=Math.atan2(-n,l)):(this._y=0,this._z=Math.atan2(h,s));break;case"ZYX":this._y=Math.asin(-Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(h,s)):(this._x=0,this._z=Math.atan2(-n,l));break;case"YZX":this._z=Math.asin(Ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-c,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ve(n,-1,1)),Math.abs(n)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return to.makeRotationFromQuaternion(t),this.setFromRotationMatrix(to,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return io.setFromEuler(this),this.setFromQuaternion(io,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xr.DEFAULT_ORDER="XYZ";var cn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Cu=0,ro=new I,rr=new Zi,di=new st,ra=new I,Nr=new I,Pu=new I,Lu=new Zi,ao=new I(1,0,0),so=new I(0,1,0),no=new I(0,0,1),oo={type:"added"},Nu={type:"removed"},ar={type:"childadded",child:null},Ms={type:"childremoved",child:null},Ss=!0,bs=!0,Ht=class El extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=El.DEFAULT_UP.clone();let t=new I,i=new xr,r=new Zi,a=new I(1,1,1);i._onChange(function(){r.setFromEuler(i,!1)}),r._onChange(function(){i.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new st},normalMatrix:{value:new De}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=Ss,this.matrixWorldAutoUpdate=bs,this.matrixWorldNeedsUpdate=!1,this.layers=new cn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return rr.setFromAxisAngle(t,i),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,i){return rr.setFromAxisAngle(t,i),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(ao,t)}rotateY(t){return this.rotateOnAxis(so,t)}rotateZ(t){return this.rotateOnAxis(no,t)}translateOnAxis(t,i){return ro.copy(t).applyQuaternion(this.quaternion),this.position.add(ro.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(ao,t)}translateY(t){return this.translateOnAxis(so,t)}translateZ(t){return this.translateOnAxis(no,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?ra.copy(t):ra.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Nr,ra,this.up):di.lookAt(ra,Nr,this.up),this.quaternion.setFromRotationMatrix(di),a&&(di.extractRotation(a.matrixWorld),rr.setFromRotationMatrix(di),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?Re("Object3D.add: object can't be added as a child of itself.",t):t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(oo),ar.child=t,this.dispatchEvent(ar),ar.child=null):Re("Object3D.add: object not an instance of THREE.Object3D.",t),this}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Nu),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(oo),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let s=this.children[r].getObjectByProperty(t,i);if(s!==void 0)return s}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let s=0,n=a.length;s<n;s++)a[s].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,t,Pu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nr,Lu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,s=this.matrix.elements;s[12]+=i-s[0]*i-s[4]*r-s[8]*a,s[13]+=r-s[1]*i-s[5]*r-s[9]*a,s[14]+=a-s[2]*i-s[6]*r-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let s=this.children;for(let n=0,o=s.length;n<o;n++)s[n].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let l=0,u=h.length;l<u;l++){let c=h[l];s(t.shapes,c)}else s(t.shapes,h)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(s(t.materials,this.material[h]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];a.animations.push(s(t.animations,h))}}if(i){let o=n(t.geometries),h=n(t.materials),l=n(t.textures),u=n(t.images),c=n(t.shapes),d=n(t.skeletons),f=n(t.animations),p=n(t.nodes);o.length>0&&(r.geometries=o),h.length>0&&(r.materials=h),l.length>0&&(r.textures=l),u.length>0&&(r.images=u),c.length>0&&(r.shapes=c),d.length>0&&(r.skeletons=d),f.length>0&&(r.animations=f),p.length>0&&(r.nodes=p)}return r.object=a,r;function n(o){let h=[];for(let l in o){let u=o[l];delete u.metadata,h.push(u)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot===null?null:t.pivot.clone(),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ss}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ss=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bs}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bs=t}};Ht.DEFAULT_UP=new I(0,1,0);var Li=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},Iu={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,n=this._targetRay,o=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){s=!0;for(let d of e.hand.values()){let f=t.getJointPose(d,i),p=this._getHandJoint(h,d);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let l=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],c=l.position.distanceTo(u.position);h.inputState.pinching&&c>.025?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&c<=.015&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i))!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this}));n!==null&&((r=t.getPose(e.targetRaySpace,i))===null&&a!==null&&(r=a),r!==null&&(n.matrix.fromArray(r.transform.matrix),n.matrix.decompose(n.position,n.quaternion,n.scale),n.matrixWorldNeedsUpdate=!0,r.linearVelocity?(n.hasLinearVelocity=!0,n.linearVelocity.copy(r.linearVelocity)):n.hasLinearVelocity=!1,r.angularVelocity?(n.hasAngularVelocity=!0,n.angularVelocity.copy(r.angularVelocity)):n.hasAngularVelocity=!1,this.dispatchEvent(Iu)))}return n!==null&&(n.visible=r!==null),o!==null&&(o.visible=a!==null),h!==null&&(h.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Li;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Tl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xt={h:0,s:0,l:0},Fi={h:0,s:0,l:0};function Ts(e,t,i){return i<0&&(i+=1),i>1&&--i,i<1/6?e+(t-e)*6*i:i<.5?t:i<2/3?e+(t-e)*6*(2/3-i):e}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=je.workingColorSpace){return this.r=e,this.g=t,this.b=i,je.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=je.workingColorSpace){if(e=(function(a,s){return(a%s+s)%s})(e,1),t=Ve(t,0,1),i=Ve(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Ts(s,a,e+1/3),this.g=Ts(s,a,e),this.b=Ts(s,a,e-1/3)}return je.colorSpaceToWorking(this,r),this}setStyle(e,t=zt){function i(a){a!==void 0&&parseFloat(a)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],n=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(n))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=Tl[e.toLowerCase()];return i===void 0?Le("Color: Unknown color "+e):this.setHex(i,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return je.workingToColorSpace(At.copy(this),e),Math.round(Ve(At.r*255,0,255))*65536+Math.round(Ve(At.g*255,0,255))*256+Math.round(Ve(At.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(At.copy(this),t);let i=At.r,r=At.g,a=At.b,s=Math.max(i,r,a),n=Math.min(i,r,a),o,h,l=(n+s)/2;if(n===s)h=o=0;else{let u=s-n;switch(h=l<=.5?u/(s+n):u/(2-s-n),s){case i:o=(r-a)/u+(r<a?6:0);break;case r:o=(a-i)/u+2;break;case a:o=(i-r)/u+4}o/=6}return e.h=o,e.s=h,e.l=l,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=zt){je.workingToColorSpace(At.copy(this),e);let t=At.r,i=At.g,r=At.b;return e==="srgb"?`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,i){return this.getHSL(Xt),this.setHSL(Xt.h+e,Xt.s+t,Xt.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xt),e.getHSL(Fi),Xt.s===0&&(Xt.h=Fi.h),Fi.s===0&&(Fi.h=Xt.h);let i=ms(Xt.h,Fi.h,t),r=ms(Xt.s,Fi.s,t),a=ms(Xt.l,Fi.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},At=new qe;qe.NAMES=Tl;var Du=class wl{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new qe(t),this.near=i,this.far=r}clone(){return new wl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Uu=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},jt=new I,pi=new I,ws=new I,fi=new I,sr=new I,nr=new I,lo=new I,As=new I,Rs=new I,Cs=new I,Ps=new nt,Ls=new nt,Ns=new nt,ho=class mr{constructor(t=new I,i=new I,r=new I){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),jt.subVectors(t,i),a.cross(jt);let s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,i,r,a,s){jt.subVectors(a,i),pi.subVectors(r,i),ws.subVectors(t,i);let n=jt.dot(jt),o=jt.dot(pi),h=jt.dot(ws),l=pi.dot(pi),u=pi.dot(ws),c=n*l-o*o;if(c===0)return s.set(0,0,0),null;let d=1/c,f=(l*h-o*u)*d,p=(n*u-o*h)*d;return s.set(1-f-p,p,f)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,fi)!==null&&fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,i,r,a,s,n,o,h){return this.getBarycoord(t,i,r,a,fi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(s,fi.x),h.addScaledVector(n,fi.y),h.addScaledVector(o,fi.z),h)}static getInterpolatedAttribute(t,i,r,a,s,n){return Ps.setScalar(0),Ls.setScalar(0),Ns.setScalar(0),Ps.fromBufferAttribute(t,i),Ls.fromBufferAttribute(t,r),Ns.fromBufferAttribute(t,a),n.setScalar(0),n.addScaledVector(Ps,s.x),n.addScaledVector(Ls,s.y),n.addScaledVector(Ns,s.z),n}static isFrontFacing(t,i,r,a){return jt.subVectors(r,i),pi.subVectors(t,i),jt.cross(pi).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jt.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),jt.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return mr.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,s){return mr.getInterpolation(t,this.a,this.b,this.c,i,r,a,s)}containsPoint(t){return mr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,s=this.c,n,o;sr.subVectors(a,r),nr.subVectors(s,r),As.subVectors(t,r);let h=sr.dot(As),l=nr.dot(As);if(h<=0&&l<=0)return i.copy(r);Rs.subVectors(t,a);let u=sr.dot(Rs),c=nr.dot(Rs);if(u>=0&&c<=u)return i.copy(a);let d=h*c-u*l;if(d<=0&&h>=0&&u<=0&&h-u>0)return n=h/(h-u),i.copy(r).addScaledVector(sr,n);Cs.subVectors(t,s);let f=sr.dot(Cs),p=nr.dot(Cs);if(p>=0&&f<=p)return i.copy(s);let _=f*l-h*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),i.copy(r).addScaledVector(nr,o);let x=u*p-f*c;if(x<=0&&c-u>=0&&f-p>=0)return lo.subVectors(s,a),o=(c-u)/(c-u+(f-p)),i.copy(a).addScaledVector(lo,o);let m=1/(x+_+d);return n=_*m,o=d*m,i.copy(r).addScaledVector(sr,n).addScaledVector(nr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jr=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Yt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,n=a.count;s<n;s++)e.isMesh===!0?e.getVertexPosition(s,Yt):Yt.fromBufferAttribute(a,s),Yt.applyMatrix4(e.matrixWorld),this.expandByPoint(Yt);else e.boundingBox===void 0?(i.boundingBox===null&&i.computeBoundingBox(),aa.copy(i.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),aa.copy(e.boundingBox)),aa.applyMatrix4(e.matrixWorld),this.union(aa)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Yt),Yt.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ir),sa.subVectors(this.max,Ir),or.subVectors(e.a,Ir),lr.subVectors(e.b,Ir),hr.subVectors(e.c,Ir),!Is(Ou,or,lr,hr,sa)))return!1;Ti.subVectors(lr,or),wi.subVectors(hr,lr),Bi.subVectors(or,hr);let t=[0,-Ti.z,Ti.y,0,-wi.z,wi.y,0,-Bi.z,Bi.y,Ti.z,0,-Ti.x,wi.z,0,-wi.x,Bi.z,0,-Bi.x,-Ti.y,Ti.x,0,-wi.y,wi.x,0,-Bi.y,Bi.x,0];return Is(t,or,lr,hr,sa)?(na.crossVectors(Ti,wi),t=[na.x,na.y,na.z],Is(t,or,lr,hr,sa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mi=[new I,new I,new I,new I,new I,new I,new I,new I],Yt=new I,aa=new Jr,or=new I,lr=new I,hr=new I,Ti=new I,wi=new I,Bi=new I,Ir=new I,sa=new I,na=new I,zi=new I,Ou=[1,0,0,0,1,0,0,0,1];function Is(e,t,i,r,a){for(let s=0,n=e.length-3;s<=n;s+=3){zi.fromArray(e,s);let o=a.x*Math.abs(zi.x)+a.y*Math.abs(zi.y)+a.z*Math.abs(zi.z),h=t.dot(zi),l=i.dot(zi),u=r.dot(zi);if(Math.max(-Math.max(h,l,u),Math.min(h,l,u))>o)return!1}return!0}var ft=new I,oa=new ne,Fu=0,Wi=class extends Ji{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fu++}),this.name="",this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=i,this.usage=yu,this.updateRanges=[],this.gpuType=Ya,this.version=0,this._normalizationScale=e===void 0?void 0:gs(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t===void 0?(function(i,r){if(r.constructor===Float32Array||typeof Float16Array<"u"&&r.constructor===Float16Array)return i;let a=gs(r);if(a===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(i/a,-1)})(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?(function(i,r){if(r.constructor===Float32Array||typeof Float16Array<"u"&&r.constructor===Float16Array)return i;let a=gs(r);if(a===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(i*a)})(e,this.array):Math.round(e*t)}},Al=class extends Wi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Rl=class extends Wi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Ze=class extends Wi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Bu=new Jr,Dr=new I,Ds=new I,Ka=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t===void 0?Bu.setFromPoints(e).getCenter(i):i.copy(t);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Dr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ds.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(Ds)),this.expandByPoint(Dr.copy(e.center).sub(Ds)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zu=0,Ft=new st,Us=new Ht,ur=new I,Dt=new Jr,Ur=new Jr,ei=new I,la=new I,ha=new I,Pt=class Cl extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return this.index=Array.isArray(t)?new((function(i){for(let r=i.length-1;r>=0;--r)if(i[r]>=65535)return!0;return!1})(t)?Rl:Al)(t,1):t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let s=new De().getNormalMatrix(t);r.applyNormalMatrix(s),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ft.makeRotationFromQuaternion(t),this.applyMatrix4(Ft),this}rotateX(t){return Ft.makeRotationX(t),this.applyMatrix4(Ft),this}rotateY(t){return Ft.makeRotationY(t),this.applyMatrix4(Ft),this}rotateZ(t){return Ft.makeRotationZ(t),this.applyMatrix4(Ft),this}translate(t,i,r){return Ft.makeTranslation(t,i,r),this.applyMatrix4(Ft),this}scale(t,i,r){return Ft.makeScale(t,i,r),this.applyMatrix4(Ft),this}lookAt(t){return Us.lookAt(t),Us.updateMatrix(),this.applyMatrix4(Us.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,s=t.length;a<s;a++){let n=t[a];r.push(n.x,n.y,n.z||0)}this.setAttribute("position",new Ze(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let s=t[a];i.setXYZ(a,s.x,s.y,s.z||0)}t.length>i.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)Re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));else{if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let s=i[r];Dt.setFromBufferAttribute(s),this.morphTargetsRelative?(la.addVectors(this.boundingBox.min,Dt.min),ha.addVectors(this.boundingBox.max,Dt.max),this.boundingBox.expandByPoint(la),this.boundingBox.expandByPoint(ha)):(this.boundingBox.expandByPoint(Dt.min),this.boundingBox.expandByPoint(Dt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ka);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)Re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);else if(t){let r=this.boundingSphere.center;if(Dt.setFromBufferAttribute(t),i)for(let s=0,n=i.length;s<n;s++){let o=i[s];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(la.addVectors(Dt.min,Ur.min),ha.addVectors(Dt.max,Ur.max),Dt.expandByPoint(la),Dt.expandByPoint(ha)):(Dt.expandByPoint(Ur.min),Dt.expandByPoint(Ur.max))}Dt.getCenter(r);let a=0;for(let s=0,n=t.count;s<n;s++)ei.fromBufferAttribute(t,s),a=Math.max(a,r.distanceToSquared(ei));if(i)for(let s=0,n=i.length;s<n;s++){let o=i[s],h=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)ei.fromBufferAttribute(o,l),h&&(ur.fromBufferAttribute(t,l),ei.add(ur)),a=Math.max(a,r.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,s=i.uv,n=this.getAttribute("tangent");(n===void 0||n.count!==r.count)&&(n=new Wi(new Float32Array(4*r.count),4),this.setAttribute("tangent",n));let o=[],h=[],l=new Uint8Array(r.count);for(let L=0;L<r.count;L++)o[L]=new I,h[L]=new I;let u=new I,c=new I,d=new I,f=new ne,p=new ne,_=new ne,x=new I,m=new I;function S(L,B,P){l[L]=l[B]=l[P]=1,u.fromBufferAttribute(r,L),c.fromBufferAttribute(r,B),d.fromBufferAttribute(r,P),f.fromBufferAttribute(s,L),p.fromBufferAttribute(s,B),_.fromBufferAttribute(s,P),c.sub(u),d.sub(u),p.sub(f),_.sub(f);let H=1/(p.x*_.y-_.x*p.y);isFinite(H)&&(x.copy(c).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(H),m.copy(d).multiplyScalar(p.x).addScaledVector(c,-_.x).multiplyScalar(H),o[L].add(x),o[B].add(x),o[P].add(x),h[L].add(m),h[B].add(m),h[P].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,B=y.length;L<B;++L){let P=y[L],H=P.start,q=P.count;for(let Z=H,V=Math.min(t.count,H+q);Z<V;Z+=3)S(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let b=new I,R=new I,w=new I,N=new I;function D(L){w.fromBufferAttribute(a,L),N.copy(w);let B=o[L];b.copy(B),b.sub(w.multiplyScalar(w.dot(B))).normalize(),b.lengthSq()===0&&(Math.abs(N.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(N,b).normalize()),R.crossVectors(N,B);let P=R.dot(h[L])<0?-1:1;n.setXYZW(L,b.x,b.y,b.z,P)}for(let L=0,B=r.count;L<B;++L)l[L]&&D(L);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new Wi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,f=r.count;d<f;d++)r.setXYZ(d,0,0,0);let a=new I,s=new I,n=new I,o=new I,h=new I,l=new I,u=new I,c=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),x=t.getX(d+2);a.fromBufferAttribute(i,p),s.fromBufferAttribute(i,_),n.fromBufferAttribute(i,x),u.subVectors(n,s),c.subVectors(a,s),u.cross(c),o.fromBufferAttribute(r,p),h.fromBufferAttribute(r,_),l.fromBufferAttribute(r,x),o.add(u),h.add(u),l.add(u),r.setXYZ(p,o.x,o.y,o.z),r.setXYZ(_,h.x,h.y,h.z),r.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,f=i.count;d<f;d+=3)a.fromBufferAttribute(i,d+0),s.fromBufferAttribute(i,d+1),n.fromBufferAttribute(i,d+2),u.subVectors(n,s),c.subVectors(a,s),u.cross(c),r.setXYZ(d+0,u.x,u.y,u.z),r.setXYZ(d+1,u.x,u.y,u.z),r.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)ei.fromBufferAttribute(t,i),ei.normalize(),t.setXYZ(i,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,h){let l=o.array,u=o.itemSize,c=o.normalized,d=new l.constructor(h.length*u),f=0,p=0;for(let _=0,x=h.length;_<x;_++){f=o.isInterleavedBufferAttribute?h[_]*o.data.stride+o.offset:h[_]*u;for(let m=0;m<u;m++)d[p++]=l[f++]}return new Wi(d,u,c)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Cl,r=this.index.array,a=this.attributes;for(let o in a){let h=t(a[o],r);i.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let h=[],l=s[o];for(let u=0,c=l.length;u<c;u++){let d=t(l[u],r);h.push(d)}i.morphAttributes[o]=h}i.morphTargetsRelative=this.morphTargetsRelative;let n=this.groups;for(let o=0,h=n.length;o<h;o++){let l=n[o];i.addGroup(l.start,l.count,l.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(t[l]=h[l]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let h in r){let l=r[h];t.data.attributes[h]=l.toJSON(t.data)}let a={},s=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],u=[];for(let c=0,d=l.length;c<d;c++){let f=l[c];u.push(f.toJSON(t.data))}u.length>0&&(a[h]=u,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let n=this.groups;n.length>0&&(t.data.groups=JSON.parse(JSON.stringify(n)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let l in a){let u=a[l];this.setAttribute(l,u.clone(i))}let s=t.morphAttributes;for(let l in s){let u=[],c=s[l];for(let d=0,f=c.length;d<f;d++)u.push(c[d].clone(i));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let n=t.groups;for(let l=0,u=n.length;l<u;l++){let c=n[l];this.addGroup(c.start,c.count,c.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Os=new I,ku=new I,Gu=new De,Ci=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Os.subVectors(i,t).cross(ku.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Os),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Gu.getNormalMatrix(e),r=this.coplanarPoint(Os).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Vu=0,Er=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=br(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Le(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let n in a){let o=a[n];delete o.metadata,s.push(o)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors=="number"?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},gi=new I,Fs=new I,ua=new I,ca=new I,dn=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Fs.copy(e).add(t).multiplyScalar(.5),ua.copy(t).sub(e).normalize(),ca.copy(this.origin).sub(Fs);let a=e.distanceTo(t)*.5,s=-this.direction.dot(ua),n=ca.dot(this.direction),o=-ca.dot(ua),h=ca.lengthSq(),l=Math.abs(1-s*s),u,c,d,f;if(l>0)if(u=s*o-n,c=s*n-o,f=a*l,u>=0)if(c>=-f)if(c<=f){let p=1/l;u*=p,c*=p,d=u*(u+s*c+2*n)+c*(s*u+c+2*o)+h}else c=a,u=Math.max(0,-(s*c+n)),d=-u*u+c*(c+2*o)+h;else c=-a,u=Math.max(0,-(s*c+n)),d=-u*u+c*(c+2*o)+h;else c<=-f?(u=Math.max(0,-(-s*a+n)),c=u>0?-a:Math.min(Math.max(-a,-o),a),d=-u*u+c*(c+2*o)+h):c<=f?(u=0,c=Math.min(Math.max(-a,-o),a),d=c*(c+2*o)+h):(u=Math.max(0,-(s*a+n)),c=u>0?a:Math.min(Math.max(-a,-o),a),d=-u*u+c*(c+2*o)+h);else c=s>0?-a:a,u=Math.max(0,-(s*c+n)),d=-u*u+c*(c+2*o)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Fs).addScaledVector(ua,c),d}intersectSphere(e,t){if(e.radius<0)return null;gi.subVectors(e.center,this.origin);let i=gi.dot(this.direction),r=gi.dot(gi)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),n=i-s,o=i+s;return o<0?null:n<0?this.at(o,t):this.at(n,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,n,o,h=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,c=this.origin;return h>=0?(i=(e.min.x-c.x)*h,r=(e.max.x-c.x)*h):(i=(e.max.x-c.x)*h,r=(e.min.x-c.x)*h),l>=0?(a=(e.min.y-c.y)*l,s=(e.max.y-c.y)*l):(a=(e.max.y-c.y)*l,s=(e.min.y-c.y)*l),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),u>=0?(n=(e.min.z-c.z)*u,o=(e.max.z-c.z)*u):(n=(e.max.z-c.z)*u,o=(e.min.z-c.z)*u),i>o||n>r)||((n>i||i!==i)&&(i=n),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,n=this.direction,o=n.x,h=n.y,l=n.z,u=e.x-s.x,c=e.y-s.y,d=e.z-s.z,f=t.x-s.x,p=t.y-s.y,_=t.z-s.z,x=i.x-s.x,m=i.y-s.y,S=i.z-s.z,y=Math.abs(o),b=Math.abs(h),R=Math.abs(l),w,N,D,L,B,P,H,q,Z,V,k,O;if(y>=b&&y>=R?(D=o,P=u,Z=f,O=x,o>=0?(w=h,N=l,L=c,B=d,H=p,q=_,V=m,k=S):(w=l,N=h,L=d,B=c,H=_,q=p,V=S,k=m)):b>=R?(D=h,P=c,Z=p,O=m,h>=0?(w=l,N=o,L=d,B=u,H=_,q=f,V=S,k=x):(w=o,N=l,L=u,B=d,H=f,q=_,V=x,k=S)):(D=l,P=d,Z=_,O=S,l>=0?(w=o,N=h,L=u,B=c,H=f,q=p,V=x,k=m):(w=h,N=o,L=c,B=u,H=p,q=f,V=m,k=x)),D===0)return null;let Y=w/D,fe=N/D,ue=1/D,K=L-Y*P,ee=B-fe*P,ge=H-Y*Z,de=q-fe*Z,ae=V-Y*O,re=k-fe*O,Te=ae*de-re*ge,Ee=K*re-ee*ae,be=ge*ee-de*K;if(r){if(Te<0||Ee<0||be<0)return null}else if((Te<0||Ee<0||be<0)&&(Te>0||Ee>0||be>0))return null;let ze=Te+Ee+be;if(ze===0)return null;let te=ue*(Te*P+Ee*Z+be*O);return(ze>0?te<0:te>0)?null:this.at(te/ze,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pn=class extends Er{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uo=new st,ki=new dn,da=new Ka,co=new I,pa=new I,fa=new I,ma=new I,po=new I,fo=new I,mo=new I,ga=new ne,va=new ne,_a=new ne,Bs=new nt,xa=new nt,go=new I,ya=new I,li=class extends Ht{constructor(e=new Pt,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],s=r.morphAttributes[e],n=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(s&&o){xa.setScalar(0);for(let h=0,l=s.length;h<l;h++){let u=o[h];u!==0&&(Bs.fromBufferAttribute(s[h],t),n?xa.addScaledVector(Bs,u):xa.addScaledVector(Bs.sub(i),u))}i.add(xa)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),da.copy(i.boundingSphere),da.applyMatrix4(a),ki.copy(e.ray).recast(e.near),da.containsPoint(ki.origin)===!1&&(ki.intersectSphere(da,co)===null||ki.origin.distanceToSquared(co)>(e.far-e.near)**2)||(uo.copy(a).invert(),ki.copy(e.ray).applyMatrix4(uo),(i.boundingBox===null||ki.intersectsBox(i.boundingBox)!==!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,n=a.index,o=a.attributes.position,h=a.attributes.uv,l=a.attributes.uv1,u=a.attributes.normal,c=a.groups,d=a.drawRange;if(n!==null)if(Array.isArray(s))for(let f=0,p=c.length;f<p;f++){let _=c[f],x=s[_.materialIndex],m=Math.max(_.start,d.start),S=Math.min(n.count,Math.min(_.start+_.count,d.start+d.count));for(let y=m,b=S;y<b;y+=3){let R=n.getX(y),w=n.getX(y+1),N=n.getX(y+2);(r=Ma(this,x,e,i,h,l,u,R,w,N))&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let f=Math.max(0,d.start),p=Math.min(n.count,d.start+d.count);for(let _=f,x=p;_<x;_+=3){let m=n.getX(_),S=n.getX(_+1),y=n.getX(_+2);(r=Ma(this,s,e,i,h,l,u,m,S,y))&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(s))for(let f=0,p=c.length;f<p;f++){let _=c[f],x=s[_.materialIndex],m=Math.max(_.start,d.start),S=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let y=m,b=S;y<b;y+=3){let R=y,w=y+1,N=y+2;(r=Ma(this,x,e,i,h,l,u,R,w,N))&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let f=Math.max(0,d.start),p=Math.min(o.count,d.start+d.count);for(let _=f,x=p;_<x;_+=3){let m=_,S=_+1,y=_+2;(r=Ma(this,s,e,i,h,l,u,m,S,y))&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};function Ma(e,t,i,r,a,s,n,o,h,l){e.getVertexAttribute("position",o,pa),e.getVertexAttribute("position",h,fa),e.getVertexAttribute("position",l,ma);let u=(function(c,d,f,p,_,x,m,S){if((d.side===1?p.intersectTriangle(m,x,_,!0,S):p.intersectTriangle(_,x,m,d.side===0,S))===null)return null;ya.copy(S),ya.applyMatrix4(c.matrixWorld);let y=f.ray.origin.distanceTo(ya);return y<f.near||y>f.far?null:{distance:y,point:ya.clone(),object:c}})(e,t,i,r,pa,fa,ma,go);if(u){let c=new I;ho.getBarycoord(go,pa,fa,ma,c),a&&(e.getVertexAttribute("uv",o,ga),e.getVertexAttribute("uv",h,va),e.getVertexAttribute("uv",l,_a),u.uv=new ne().addScaledVector(ga,c.x).addScaledVector(va,c.y).addScaledVector(_a,c.z)),s&&(e.getVertexAttribute("uv1",o,ga),e.getVertexAttribute("uv1",h,va),e.getVertexAttribute("uv1",l,_a),u.uv1=new ne().addScaledVector(ga,c.x).addScaledVector(va,c.y).addScaledVector(_a,c.z)),n&&(e.getVertexAttribute("normal",o,po),e.getVertexAttribute("normal",h,fo),e.getVertexAttribute("normal",l,mo),u.normal=new I().addScaledVector(po,c.x).addScaledVector(fo,c.y).addScaledVector(mo,c.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:h,c:l,normal:new I,materialIndex:0};ho.getNormal(pa,fa,ma,d.normal),u.face=d,u.barycoord=c}return u}var Hu=class extends Vt{constructor(e=null,t=1,i=1,r,a,s,n,o,h=Et,l=Et,u,c){super(null,s,n,o,h,l,r,a,u,c),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gi=new Ka,Wu=new ne(.5,.5),Sa=new I,Xr=class{constructor(e=new Ci,t=new Ci,i=new Ci,r=new Ci,a=new Ci,s=new Ci){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let n=this.planes;return n[0].copy(e),n[1].copy(t),n[2].copy(i),n[3].copy(r),n[4].copy(a),n[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ji,i=!1){let r=this.planes,a=e.elements,s=a[0],n=a[1],o=a[2],h=a[3],l=a[4],u=a[5],c=a[6],d=a[7],f=a[8],p=a[9],_=a[10],x=a[11],m=a[12],S=a[13],y=a[14],b=a[15];if(r[0].setComponents(h-s,d-l,x-f,b-m).normalize(),r[1].setComponents(h+s,d+l,x+f,b+m).normalize(),r[2].setComponents(h+n,d+u,x+p,b+S).normalize(),r[3].setComponents(h-n,d-u,x-p,b-S).normalize(),i)r[4].setComponents(o,c,_,y).normalize(),r[5].setComponents(h-o,d-c,x-_,b-y).normalize();else if(r[4].setComponents(h-o,d-c,x-_,b-y).normalize(),t===2e3)r[5].setComponents(h+o,d+c,x+_,b+y).normalize();else if(t===2001)r[5].setComponents(o,c,_,y).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476+Wu.distanceTo(e.center),Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Sa.x=r.normal.x>0?e.max.x:e.min.x,Sa.y=r.normal.y>0?e.max.y:e.min.y,Sa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vo=new st,qu=class Pl{constructor(){this.coordinateSystem=ji,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let s=i[a];vo.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),r[a]===void 0&&(r[a]=new Xr),r[a].setFromProjectionMatrix(vo,s.coordinateSystem,s.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new Xr),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new Pl().copy(this)}},Ll=class extends Er{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_o=new st,tn=new dn,ba=new Ka,Ea=new I,Xu=class extends Ht{constructor(e=new Pt,t=new Ll){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(r),ba.radius+=a,e.ray.intersectsSphere(ba)===!1)return;_o.copy(r).invert(),tn.copy(e.ray).applyMatrix4(_o);let n=a/r.getMaxScaleOnAxis(),o=n*n,h=i.index,l=i.attributes.position;if(h!==null){let u=Math.max(0,s.start),c=Math.min(h.count,s.start+s.count);for(let d=u,f=c;d<f;d++){let p=h.getX(d);Ea.fromBufferAttribute(l,p),xo(Ea,p,o,r,e,t,this)}}else{let u=Math.max(0,s.start),c=Math.min(l.count,s.start+s.count);for(let d=u,f=c;d<f;d++)Ea.fromBufferAttribute(l,d),xo(Ea,d,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let s=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}};function xo(e,t,i,r,a,s,n){let o=tn.distanceSqToPoint(e);if(o<i){let h=new I;tn.closestPointToPoint(e,h),h.applyMatrix4(r);let l=a.ray.origin.distanceTo(h);if(l<a.near||l>a.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:n})}}var Nl=class extends Vt{constructor(e=[],t=301,i,r,a,s,n,o,h,l){super(e,t,i,r,a,s,n,o,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ju=class extends Vt{constructor(e,t,i,r,a,s,n,o,h){super(e,t,i,r,a,s,n,o,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},yr=class extends Vt{constructor(e,t,i=Xi,r,a,s,n=Et,o=Et,h,l=qr,u=1){if(l!==1026&&l!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},r,a,s,n,o,l,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new un(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Il=class extends yr{constructor(e,t=Xi,i=301,r,a,s=Et,n=Et,o,h=qr){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,i,r,a,s,n,o,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Dl=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ja=class Ul extends Pt{constructor(t=1,i=1,r=1,a=1,s=1,n=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:s,depthSegments:n};let o=this;a=Math.floor(a),s=Math.floor(s),n=Math.floor(n);let h=[],l=[],u=[],c=[],d=0,f=0;p("z","y","x",-1,-1,r,i,t,n,s,0),p("z","y","x",1,-1,r,i,-t,n,s,1),p("x","z","y",1,1,t,r,i,a,n,2),p("x","z","y",1,-1,t,r,-i,a,n,3),p("x","y","z",1,-1,t,i,r,a,s,4),p("x","y","z",-1,-1,t,i,-r,a,s,5),this.setIndex(h),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(c,2));function p(_,x,m,S,y,b,R,w,N,D,L){let B=b/N,P=R/D,H=b/2,q=R/2,Z=w/2,V=N+1,k=D+1,O=0,Y=0,fe=new I;for(let ue=0;ue<k;ue++){let K=ue*P-q;for(let ee=0;ee<V;ee++)fe[_]=(ee*B-H)*S,fe[x]=K*y,fe[m]=Z,l.push(fe.x,fe.y,fe.z),fe[_]=0,fe[x]=0,fe[m]=w>0?1:-1,u.push(fe.x,fe.y,fe.z),c.push(ee/N),c.push(1-ue/D),O+=1}for(let ue=0;ue<D;ue++)for(let K=0;K<N;K++){let ee=d+K+V*ue,ge=d+K+V*(ue+1),de=d+(K+1)+V*(ue+1),ae=d+(K+1)+V*ue;h.push(ee,ge,ae),h.push(ge,de,ae),Y+=6}o.addGroup(f,Y,L),f+=Y,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ul(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},rn=class Ol extends Pt{constructor(t=1,i=1,r=4,a=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:a,heightSegments:s},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),s=Math.max(1,Math.floor(s));let n=[],o=[],h=[],l=[],u=i/2,c=Math.PI/2*t,d=i,f=2*c+d,p=r*2+s,_=a+1,x=new I,m=new I;for(let S=0;S<=p;S++){let y=0,b=0,R=0,w=0;if(S<=r){let L=S/r,B=L*Math.PI/2;b=-u-t*Math.cos(B),R=t*Math.sin(B),w=-t*Math.cos(B),y=L*c}else if(S<=r+s){let L=(S-r)/s;b=-u+L*i,R=t,w=0,y=c+L*d}else{let L=(S-r-s)/r,B=L*Math.PI/2;b=u+t*Math.sin(B),R=t*Math.cos(B),w=t*Math.sin(B),y=c+d+L*c}let N=Math.max(0,Math.min(1,y/f)),D=0;S===0?D=-.5/a:S===p&&(D=.5/a);for(let L=0;L<=a;L++){let B=L/a,P=B*Math.PI*2,H=Math.sin(P),q=Math.cos(P);m.x=-R*q,m.y=b,m.z=R*H,o.push(m.x,m.y,m.z),x.set(-R*q,w,R*H),x.normalize(),h.push(x.x,x.y,x.z),l.push(B+D,N)}if(S>0){let L=(S-1)*_;for(let B=0;B<a;B++){let P=L+B,H=L+B+1,q=S*_+B,Z=S*_+B+1;n.push(P,H,q),n.push(H,Z,q)}}}this.setIndex(n),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ol(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},zs=class Fl extends Pt{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let s=[],n=[],o=[],h=[],l=new I,u=new ne;n.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let c=0,d=3;c<=i;c++,d+=3){let f=r+c/i*a;l.x=t*Math.cos(f),l.y=t*Math.sin(f),n.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(n[d]/t+1)/2,u.y=(n[d+1]/t+1)/2,h.push(u.x,u.y)}for(let c=1;c<=i;c++)s.push(c,c+1,0);this.setIndex(s),this.setAttribute("position",new Ze(n,3)),this.setAttribute("normal",new Ze(o,3)),this.setAttribute("uv",new Ze(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fl(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Bl=class zl extends Pt{constructor(t=1,i=1,r=1,a=32,s=1,n=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:s,openEnded:n,thetaStart:o,thetaLength:h};let l=this;a=Math.floor(a),s=Math.floor(s);let u=[],c=[],d=[],f=[],p=0,_=[],x=r/2,m=0;(function(){let y=new I,b=new I,R=0,w=(i-t)/r;for(let N=0;N<=s;N++){let D=[],L=N/s,B=L*(i-t)+t;for(let P=0;P<=a;P++){let H=P/a,q=H*h+o,Z=Math.sin(q),V=Math.cos(q);b.x=B*Z,b.y=-L*r+x,b.z=B*V,c.push(b.x,b.y,b.z),y.set(Z,w,V).normalize(),d.push(y.x,y.y,y.z),f.push(H,1-L),D.push(p++)}_.push(D)}for(let N=0;N<a;N++)for(let D=0;D<s;D++){let L=_[D][N],B=_[D+1][N],P=_[D+1][N+1],H=_[D][N+1];(t>0||D!==0)&&(u.push(L,B,H),R+=3),(i>0||D!==s-1)&&(u.push(B,P,H),R+=3)}l.addGroup(m,R,0),m+=R})(),n===!1&&(t>0&&S(!0),i>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function S(y){let b=p,R=new ne,w=new I,N=0,D=y===!0?t:i,L=y===!0?1:-1;for(let P=1;P<=a;P++)c.push(0,x*L,0),d.push(0,L,0),f.push(.5,.5),p++;let B=p;for(let P=0;P<=a;P++){let H=P/a*h+o,q=Math.cos(H),Z=Math.sin(H);w.x=D*Z,w.y=x*L,w.z=D*q,c.push(w.x,w.y,w.z),d.push(0,L,0),R.x=q*.5+.5,R.y=Z*.5*L+.5,f.push(R.x,R.y),p++}for(let P=0;P<a;P++){let H=b+P,q=B+P;y===!0?u.push(q,q+1,H):u.push(q+1,q,H),N+=3}l.addGroup(m,N,y===!0?1:2),m+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zl(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ks=class kl extends Bl{constructor(t=1,i=1,r=32,a=1,s=!1,n=0,o=Math.PI*2){super(0,t,i,r,a,s,n,o),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:n,thetaLength:o}}static fromJSON(t){return new kl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Le("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,s;s=t||e*i[a-1];let n=0,o=a-1,h;for(;n<=o;)if(r=Math.floor(n+(o-n)/2),(h=i[r]-s)<0)n=r+1;else if(h>0)o=r-1;else{o=r;break}if(r=o,i[r]===s)return r/(a-1);let l=i[r],u=i[r+1]-l,c=(s-l)/u;return(r+c)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),s=this.getPoint(r),n=t||(a.isVector2?new ne:new I);return n.copy(s).sub(a).normalize(),n}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new I,r=[],a=[],s=[],n=new I,o=new st;for(let d=0;d<=e;d++){let f=d/e;r[d]=this.getTangentAt(f,new I)}a[0]=new I,s[0]=new I;let h=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),c=Math.abs(r[0].z);l<=h&&(h=l,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),c<=h&&i.set(0,0,1),n.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],n),s[0].crossVectors(r[0],a[0]);for(let d=1;d<=e;d++){if(a[d]=a[d-1].clone(),s[d]=s[d-1].clone(),n.crossVectors(r[d-1],r[d]),n.length()>2**-52){n.normalize();let f=Math.acos(Ve(r[d-1].dot(r[d]),-1,1));a[d].applyMatrix4(o.makeRotationAxis(n,f))}s[d].crossVectors(r[d],a[d])}if(t===!0){let d=Math.acos(Ve(a[0].dot(a[e]),-1,1));d/=e,r[0].dot(n.crossVectors(a[0],a[e]))>0&&(d=-d);for(let f=1;f<=e;f++)a[f].applyMatrix4(o.makeRotationAxis(r[f],d*f)),s[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},fn=class extends hi{constructor(e=0,t=0,i=1,r=1,a=0,s=Math.PI*2,n=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=n,this.aRotation=o}getPoint(e,t=new ne){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<2**-52;for(;a<0;)a+=r;for(;a>r;)a-=r;a<2**-52&&(a=s?0:r),this.aClockwise===!0&&!s&&(a===r?a=-r:a-=r);let n=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(n),h=this.aY+this.yRadius*Math.sin(n);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),c=o-this.aX,d=h-this.aY;o=c*l-d*u+this.aX,h=c*u+d*l+this.aY}return i.set(o,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yu=class extends fn{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function mn(){let e=0,t=0,i=0,r=0;function a(s,n,o,h){e=s,t=o,i=-3*s+3*n-2*o-h,r=2*s-2*n+o+h}return{initCatmullRom:function(s,n,o,h,l){a(n,o,l*(o-s),l*(h-n))},initNonuniformCatmullRom:function(s,n,o,h,l,u,c){let d=(n-s)/l-(o-s)/(l+u)+(o-n)/u,f=(o-n)/u-(h-n)/(u+c)+(h-o)/c;d*=u,f*=u,a(n,o,d,f)},calc:function(s){let n=s*s,o=n*s;return e+t*s+i*n+r*o}}}var yo=new I,Mo=new I,Gs=new mn,Vs=new mn,Hs=new mn,Gl=class extends hi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){let i=t,r=this.points,a=r.length,s=(a-+!this.closed)*e,n=Math.floor(s),o=s-n,h,l;this.closed?n+=n>0?0:(Math.floor(Math.abs(n)/a)+1)*a:o===0&&n===a-1&&(n=a-2,o=1),this.closed||n>0?h=r[(n-1)%a]:(Mo.subVectors(r[0],r[1]).add(r[0]),h=Mo);let u=r[n%a],c=r[(n+1)%a];if(this.closed||n+2<a?l=r[(n+2)%a]:(yo.subVectors(r[a-1],r[a-2]).add(r[a-1]),l=yo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=h.distanceToSquared(u)**+d,p=u.distanceToSquared(c)**+d,_=c.distanceToSquared(l)**+d;p<1e-4&&(p=1),f<1e-4&&(f=p),_<1e-4&&(_=p),Gs.initNonuniformCatmullRom(h.x,u.x,c.x,l.x,f,p,_),Vs.initNonuniformCatmullRom(h.y,u.y,c.y,l.y,f,p,_),Hs.initNonuniformCatmullRom(h.z,u.z,c.z,l.z,f,p,_)}else this.curveType==="catmullrom"&&(Gs.initCatmullRom(h.x,u.x,c.x,l.x,this.tension),Vs.initCatmullRom(h.y,u.y,c.y,l.y,this.tension),Hs.initCatmullRom(h.z,u.z,c.z,l.z,this.tension));return i.set(Gs.calc(o),Vs.calc(o),Hs.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function So(e,t,i,r,a){let s=(r-t)*.5,n=(a-i)*.5,o=e*e,h=e*o;return(2*i-2*r+s+n)*h+(-3*i+3*r-2*s-n)*o+s*e+i}function Hr(e,t,i,r){return(function(a,s){let n=1-a;return n*n*s})(e,t)+(function(a,s){return 2*(1-a)*a*s})(e,i)+(function(a,s){return a*a*s})(e,r)}function Wr(e,t,i,r,a){return(function(s,n){let o=1-s;return o*o*o*n})(e,t)+(function(s,n){let o=1-s;return 3*o*o*s*n})(e,i)+(function(s,n){return 3*(1-s)*s*s*n})(e,r)+(function(s,n){return s*s*s*n})(e,a)}var Vl=class extends hi{constructor(e=new ne,t=new ne,i=new ne,r=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ne){let i=t,r=this.v0,a=this.v1,s=this.v2,n=this.v3;return i.set(Wr(e,r.x,a.x,s.x,n.x),Wr(e,r.y,a.y,s.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ku=class extends hi{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){let i=t,r=this.v0,a=this.v1,s=this.v2,n=this.v3;return i.set(Wr(e,r.x,a.x,s.x,n.x),Wr(e,r.y,a.y,s.y,n.y),Wr(e,r.z,a.z,s.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hl=class extends hi{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ju=class extends hi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wl=class extends hi{constructor(e=new ne,t=new ne,i=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ne){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Hr(e,r.x,a.x,s.x),Hr(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ql=class extends hi{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(Hr(e,r.x,a.x,s.x),Hr(e,r.y,a.y,s.y),Hr(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xl=class extends hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),n=a-s,o=r[s===0?s:s-1],h=r[s],l=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return i.set(So(n,o.x,h.x,l.x,u.x),So(n,o.y,h.y,l.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ne().fromArray(r))}return this}},Wa=Object.freeze({__proto__:null,ArcCurve:Yu,CatmullRomCurve3:Gl,CubicBezierCurve:Vl,CubicBezierCurve3:Ku,EllipseCurve:fn,LineCurve:Hl,LineCurve3:Ju,QuadraticBezierCurve:Wl,QuadraticBezierCurve3:ql,SplineCurve:Xl}),Zu=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wa[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let s=r[a]-i,n=this.curves[a],o=n.getLength(),h=o===0?0:1-s/o;return n.getPointAt(h,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],n=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,o=s.getPoints(n);for(let h=0;h<o.length;h++){let l=o[h];i&&i.equals(l)||(t.push(l),i=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Wa[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},bo=class extends Zu{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Hl(this.currentPoint.clone(),new ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Wl(this.currentPoint.clone(),new ne(e,t),new ne(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){let n=new Vl(this.currentPoint.clone(),new ne(e,t),new ne(i,r),new ne(a,s));return this.curves.push(n),this.currentPoint.set(a,s),this}splineThru(e){let t=new Xl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){let n=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+n,t+o,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,n,o){let h=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+h,t+l,i,r,a,s,n,o),this}absellipse(e,t,i,r,a,s,n,o){let h=new fn(e,t,i,r,a,s,n,o);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let l=h.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gn=class extends bo{constructor(e){super(e),this.uuid=br(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new bo().fromJSON(r))}return this}};function $u(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,s=Eo(e,0,a,i,!0),n=[],o,h,l;if(!s||s.next===s.prev)return n;if(r&&(s=(function(u,c,d,f){let p=[];for(let _=0,x=c.length;_<x;_++){let m=Eo(u,c[_]*f,_<x-1?c[_+1]*f:u.length,f,!1);m===m.next&&(m.steiner=!0),p.push(nc(m))}p.sort(rc);for(let _=0;_<p.length;_++)d=ac(p[_],d);return d})(e,t,s,i)),e.length>80*i){o=e[0],h=e[1];let u=o,c=h;for(let d=i;d<a;d+=i){let f=e[d],p=e[d+1];f<o&&(o=f),p<h&&(h=p),f>u&&(u=f),p>c&&(c=p)}l=Math.max(u-o,c-h),l=l===0?0:32767/l}return jr(s,n,i,o,h,l,0),n}function Eo(e,t,i,r,a){let s;if(a===(function(n,o,h,l){let u=0;for(let c=o,d=h-l;c<h;c+=l)u+=(n[d]-n[c])*(n[c+1]+n[d+1]),d=c;return u})(e,t,i,r)>0)for(let n=t;n<i;n+=r)s=To(n/r|0,e[n],e[n+1],s);else for(let n=i-r;n>=t;n-=r)s=To(n/r|0,e[n],e[n+1],s);return s&&Mr(s,s.next)&&(Kr(s),s=s.next),s}function Yi(e,t){if(!e)return e;t||=e;let i=e,r;do if(r=!1,!i.steiner&&(Mr(i,i.next)||ot(i.prev,i,i.next)===0)){if(Kr(i),(i=t=i.prev)===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function jr(e,t,i,r,a,s,n){if(!e)return;!n&&s&&(function(h,l,u,c){let d=h;do d.z===0&&(d.z=an(d.x,d.y,l,u,c)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==h);d.prevZ.nextZ=null,d.prevZ=null,(function(f){let p,_=1;do{let x=f,m;f=null;let S=null;for(p=0;x;){p++;let y=x,b=0;for(let w=0;w<_&&(b++,y=y.nextZ);w++);let R=_;for(;b>0||R>0&&y;)b!==0&&(R===0||!y||x.z<=y.z)?(m=x,x=x.nextZ,b--):(m=y,y=y.nextZ,R--),S?S.nextZ=m:f=m,m.prevZ=S,S=m;x=y}S.nextZ=null,_*=2}while(p>1);return f})(d)})(e,r,a,s);let o=e;for(;e.prev!==e.next;){let h=e.prev,l=e.next;if(s?ec(e,r,a,s):Qu(e))t.push(h.i,e.i,l.i),Kr(e),e=l.next,o=l.next;else if((e=l)===o){n?n===1?(e=tc(Yi(e),t),jr(e,t,i,r,a,s,2)):n===2&&ic(e,t,i,r,a,s):jr(Yi(e),t,i,r,a,s,1);break}}}function Qu(e){let t=e.prev,i=e,r=e.next;if(ot(t,i,r)>=0)return!1;let a=t.x,s=i.x,n=r.x,o=t.y,h=i.y,l=r.y,u=Math.min(a,s,n),c=Math.min(o,h,l),d=Math.max(a,s,n),f=Math.max(o,h,l),p=r.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=c&&p.y<=f&&Vr(a,o,s,h,n,l,p.x,p.y)&&ot(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function ec(e,t,i,r){let a=e.prev,s=e,n=e.next;if(ot(a,s,n)>=0)return!1;let o=a.x,h=s.x,l=n.x,u=a.y,c=s.y,d=n.y,f=Math.min(o,h,l),p=Math.min(u,c,d),_=Math.max(o,h,l),x=Math.max(u,c,d),m=an(f,p,t,i,r),S=an(_,x,t,i,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=m&&b&&b.z<=S;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=x&&y!==a&&y!==n&&Vr(o,u,h,c,l,d,y.x,y.y)&&ot(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=f&&b.x<=_&&b.y>=p&&b.y<=x&&b!==a&&b!==n&&Vr(o,u,h,c,l,d,b.x,b.y)&&ot(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=_&&y.y>=p&&y.y<=x&&y!==a&&y!==n&&Vr(o,u,h,c,l,d,y.x,y.y)&&ot(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=S;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=x&&b!==a&&b!==n&&Vr(o,u,h,c,l,d,b.x,b.y)&&ot(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function tc(e,t){let i=e;do{let r=i.prev,a=i.next.next;!Mr(r,a)&&Yl(r,i,i.next,a)&&Yr(r,a)&&Yr(a,r)&&(t.push(r.i,i.i,a.i),Kr(i),Kr(i.next),i=e=a),i=i.next}while(i!==e);return Yi(i)}function ic(e,t,i,r,a,s){let n=e;do{let o=n.next.next;for(;o!==n.prev;){if(n.i!==o.i&&oc(n,o)){let h=Kl(n,o);n=Yi(n,n.next),h=Yi(h,h.next),jr(n,t,i,r,a,s,0),jr(h,t,i,r,a,s,0);return}o=o.next}n=n.next}while(n!==e)}function rc(e,t){let i=e.x-t.x;return i===0&&(i=e.y-t.y)===0&&(i=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),i}function ac(e,t){let i=(function(a,s){let n=s,o=a.x,h=a.y,l=-1/0,u;if(Mr(a,n))return n;do{if(Mr(a,n.next))return n.next;if(h<=n.y&&h>=n.next.y&&n.next.y!==n.y){let _=n.x+(h-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(_<=o&&_>l&&(l=_,u=n.x<n.next.x?n:n.next,_===o))return u}n=n.next}while(n!==s);if(!u)return null;let c=u,d=u.x,f=u.y,p=1/0;n=u;do{if(o>=n.x&&n.x>=d&&o!==n.x&&jl(h<f?o:l,h,d,f,h<f?l:o,h,n.x,n.y)){let _=Math.abs(h-n.y)/(o-n.x);Yr(n,a)&&(_<p||_===p&&(n.x>u.x||n.x===u.x&&sc(u,n)))&&(u=n,p=_)}n=n.next}while(n!==c);return u})(e,t);if(!i)return t;let r=Kl(i,e);return Yi(r,r.next),Yi(i,i.next)}function sc(e,t){return ot(e.prev,e,t.prev)<0&&ot(t.next,e,e.next)<0}function an(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function nc(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function jl(e,t,i,r,a,s,n,o){return(a-n)*(t-o)>=(e-n)*(s-o)&&(e-n)*(r-o)>=(i-n)*(t-o)&&(i-n)*(s-o)>=(a-n)*(r-o)}function Vr(e,t,i,r,a,s,n,o){return(e!==n||t!==o)&&jl(e,t,i,r,a,s,n,o)}function oc(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!(function(i,r){let a=i;do{if(a.i!==i.i&&a.next.i!==i.i&&a.i!==r.i&&a.next.i!==r.i&&Yl(a,a.next,i,r))return!0;a=a.next}while(a!==i);return!1})(e,t)&&(Yr(e,t)&&Yr(t,e)&&(function(i,r){let a=i,s=!1,n=(i.x+r.x)/2,o=(i.y+r.y)/2;do a.y>o!=a.next.y>o&&a.next.y!==a.y&&n<(a.next.x-a.x)*(o-a.y)/(a.next.y-a.y)+a.x&&(s=!s),a=a.next;while(a!==i);return s})(e,t)&&(ot(e.prev,e,t.prev)||ot(e,t.prev,t))||Mr(e,t)&&ot(e.prev,e,e.next)>0&&ot(t.prev,t,t.next)>0)}function ot(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function Mr(e,t){return e.x===t.x&&e.y===t.y}function Yl(e,t,i,r){let a=wa(ot(e,t,i)),s=wa(ot(e,t,r)),n=wa(ot(i,r,e)),o=wa(ot(i,r,t));return!!(a!==s&&n!==o||a===0&&Ta(e,i,t)||s===0&&Ta(e,r,t)||n===0&&Ta(i,e,r)||o===0&&Ta(i,t,r))}function Ta(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function wa(e){return e>0?1:e<0?-1:0}function Yr(e,t){return ot(e.prev,e,e.next)<0?ot(e,t,e.next)>=0&&ot(e,e.prev,t)>=0:ot(e,t,e.prev)<0||ot(e,e.next,t)<0}function Kl(e,t){let i=sn(e.i,e.x,e.y),r=sn(t.i,t.x,t.y),a=e.next,s=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,s.next=r,r.prev=s,r}function To(e,t,i,r){let a=sn(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function Kr(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function sn(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var lc=class{static triangulate(e,t,i=2){return $u(e,t,i)}},Aa=class Jl{static area(t){let i=t.length,r=0;for(let a=i-1,s=0;s<i;a=s++)r+=t[a].x*t[s].y-t[s].x*t[a].y;return r*.5}static isClockWise(t){return Jl.area(t)<0}static triangulateShape(t,i){let r=[],a=[],s=[];wo(t),Ao(r,t);let n=t.length;i.forEach(wo);for(let h=0;h<i.length;h++)a.push(n),n+=i[h].length,Ao(r,i[h]);let o=lc.triangulate(r,a);for(let h=0;h<o.length;h+=3)s.push(o.slice(h,h+3));return s}};function wo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ao(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var Zl=class $l extends Pt{constructor(t=new gn([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],s=[];for(let o=0,h=t.length;o<h;o++)n(t[o]);this.setAttribute("position",new Ze(a,3)),this.setAttribute("uv",new Ze(s,2)),this.computeVertexNormals();function n(o){let h=[],l=i.curveSegments===void 0?12:i.curveSegments,u=i.steps===void 0?1:i.steps,c=i.depth===void 0?1:i.depth,d=i.bevelEnabled===void 0||i.bevelEnabled,f=i.bevelThickness===void 0?.2:i.bevelThickness,p=i.bevelSize===void 0?f-.1:i.bevelSize,_=i.bevelOffset===void 0?0:i.bevelOffset,x=i.bevelSegments===void 0?3:i.bevelSegments,m=i.extrudePath,S=i.UVGenerator===void 0?hc:i.UVGenerator,y,b=!1,R,w,N,D;if(m){y=m.getSpacedPoints(u),b=!0,d=!1;let te=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(u,te),w=new I,N=new I,D=new I}d||(_=p=f=x=0);let L=o.extractPoints(l),B=L.shape,P=L.holes;Aa.isClockWise(B)||(B=B.reverse());for(let te=0,W=P.length;te<W;te++){let T=P[te];Aa.isClockWise(T)&&(P[te]=T.reverse())}function H(te){let W=te[0];for(let T=1;T<=te.length;T++){let G=T%te.length,g=te[G],v=g.x-W.x,A=g.y-W.y,z=v*v+A*A,U=Math.max(Math.abs(g.x),Math.abs(g.y),Math.abs(W.x),Math.abs(W.y));z<=10000000000000001e-36*U*U?(te.splice(G,1),T--):W=g}}H(B),P.forEach(H);let q=P.length,Z=B;for(let te=0;te<q;te++){let W=P[te];B=B.concat(W)}function V(te,W,T){return W||Re("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(W,T)}let k=B.length;function O(te,W,T){let G,g,v,A=te.x-W.x,z=te.y-W.y,U=T.x-te.x,j=T.y-te.y,$=A*A+z*z,C=A*j-z*U;if(Math.abs(C)>2**-52){let E=Math.sqrt($),_e=Math.sqrt(U*U+j*j),ye=W.x-z/E,se=W.y+A/E,ie=T.x-j/_e,He=T.y+U/_e,ce=((ie-ye)*j-(He-se)*U)/(A*j-z*U);G=ye+A*ce-te.x,g=se+z*ce-te.y;let Me=G*G+g*g;if(Me<=2)return new ne(G,g);v=Math.sqrt(Me/2)}else{let E=!1;A>2**-52?U>2**-52&&(E=!0):A<-(2**-52)?U<-(2**-52)&&(E=!0):Math.sign(z)===Math.sign(j)&&(E=!0),E?(G=-z,g=A,v=Math.sqrt($)):(G=A,g=z,v=Math.sqrt($/2))}return new ne(G/v,g/v)}let Y=[];for(let te=0,W=Z.length,T=W-1,G=te+1;te<W;te++,T++,G++)T===W&&(T=0),G===W&&(G=0),Y[te]=O(Z[te],Z[T],Z[G]);let fe=[],ue,K=Y.concat();for(let te=0,W=q;te<W;te++){let T=P[te];ue=[];for(let G=0,g=T.length,v=g-1,A=G+1;G<g;G++,v++,A++)v===g&&(v=0),A===g&&(A=0),ue[G]=O(T[G],T[v],T[A]);fe.push(ue),K=K.concat(ue)}let ee;if(x===0)ee=Aa.triangulateShape(Z,P);else{let te=[],W=[];for(let T=0;T<x;T++){let G=T/x,g=f*Math.cos(G*Math.PI/2),v=p*Math.sin(G*Math.PI/2)+_;for(let A=0,z=Z.length;A<z;A++){let U=V(Z[A],Y[A],v);re(U.x,U.y,-g),G===0&&te.push(U)}for(let A=0,z=q;A<z;A++){let U=P[A];ue=fe[A];let j=[];for(let $=0,C=U.length;$<C;$++){let E=V(U[$],ue[$],v);re(E.x,E.y,-g),G===0&&j.push(E)}G===0&&W.push(j)}}ee=Aa.triangulateShape(te,W)}let ge=ee.length,de=p+_;for(let te=0;te<k;te++){let W=d?V(B[te],K[te],de):B[te];b?(N.copy(R.normals[0]).multiplyScalar(W.x),w.copy(R.binormals[0]).multiplyScalar(W.y),D.copy(y[0]).add(N).add(w),re(D.x,D.y,D.z)):re(W.x,W.y,0)}for(let te=1;te<=u;te++)for(let W=0;W<k;W++){let T=d?V(B[W],K[W],de):B[W];b?(N.copy(R.normals[te]).multiplyScalar(T.x),w.copy(R.binormals[te]).multiplyScalar(T.y),D.copy(y[te]).add(N).add(w),re(D.x,D.y,D.z)):re(T.x,T.y,c/u*te)}for(let te=x-1;te>=0;te--){let W=te/x,T=f*Math.cos(W*Math.PI/2),G=p*Math.sin(W*Math.PI/2)+_;for(let g=0,v=Z.length;g<v;g++){let A=V(Z[g],Y[g],G);re(A.x,A.y,c+T)}for(let g=0,v=P.length;g<v;g++){let A=P[g];ue=fe[g];for(let z=0,U=A.length;z<U;z++){let j=V(A[z],ue[z],G);b?re(j.x,j.y+y[u-1].y,y[u-1].x+T):re(j.x,j.y,c+T)}}}(function(){let te=a.length/3;if(d){let W=0,T=k*W;for(let G=0;G<ge;G++){let g=ee[G];Te(g[2]+T,g[1]+T,g[0]+T)}W=u+x*2,T=k*W;for(let G=0;G<ge;G++){let g=ee[G];Te(g[0]+T,g[1]+T,g[2]+T)}}else{for(let W=0;W<ge;W++){let T=ee[W];Te(T[2],T[1],T[0])}for(let W=0;W<ge;W++){let T=ee[W];Te(T[0]+k*u,T[1]+k*u,T[2]+k*u)}}r.addGroup(te,a.length/3-te,0)})(),(function(){let te=a.length/3,W=0;ae(Z,W),W+=Z.length;for(let T=0,G=P.length;T<G;T++){let g=P[T];ae(g,W),W+=g.length}r.addGroup(te,a.length/3-te,1)})();function ae(te,W){let T=te.length;for(;--T>=0;){let G=T,g=T-1;g<0&&(g=te.length-1);for(let v=0,A=u+x*2;v<A;v++){let z=k*v,U=k*(v+1);Ee(W+G+z,W+g+z,W+g+U,W+G+U)}}}function re(te,W,T){h.push(te),h.push(W),h.push(T)}function Te(te,W,T){be(te),be(W),be(T);let G=a.length/3,g=S.generateTopUV(r,a,G-3,G-2,G-1);ze(g[0]),ze(g[1]),ze(g[2])}function Ee(te,W,T,G){be(te),be(W),be(G),be(W),be(T),be(G);let g=a.length/3,v=S.generateSideWallUV(r,a,g-6,g-3,g-2,g-1);ze(v[0]),ze(v[1]),ze(v[3]),ze(v[1]),ze(v[2]),ze(v[3])}function be(te){a.push(h[te*3+0]),a.push(h[te*3+1]),a.push(h[te*3+2])}function ze(te){s.push(te.x),s.push(te.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return(function(i,r,a){if(a.shapes=[],Array.isArray(i))for(let s=0,n=i.length;s<n;s++){let o=i[s];a.shapes.push(o.uuid)}else a.shapes.push(i.uuid);return a.options=Object.assign({},r),r.extrudePath!==void 0&&(a.options.extrudePath=r.extrudePath.toJSON()),a})(this.parameters.shapes,this.parameters.options,t)}static fromJSON(t,i){let r=[];for(let s=0,n=t.shapes.length;s<n;s++){let o=i[t.shapes[s]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new Wa[a.type]().fromJSON(a)),new $l(r,t.options)}},hc={generateTopUV:function(e,t,i,r,a){let s=t[i*3],n=t[i*3+1],o=t[r*3],h=t[r*3+1],l=t[a*3],u=t[a*3+1];return[new ne(s,n),new ne(o,h),new ne(l,u)]},generateSideWallUV:function(e,t,i,r,a,s){let n=t[i*3],o=t[i*3+1],h=t[i*3+2],l=t[r*3],u=t[r*3+1],c=t[r*3+2],d=t[a*3],f=t[a*3+1],p=t[a*3+2],_=t[s*3],x=t[s*3+1],m=t[s*3+2];return Math.abs(o-u)<Math.abs(n-l)?[new ne(n,1-h),new ne(l,1-c),new ne(d,1-p),new ne(_,1-m)]:[new ne(o,1-h),new ne(u,1-c),new ne(f,1-p),new ne(x,1-m)]}},vn=class Ql extends Pt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let s=t/2,n=i/2,o=Math.floor(r),h=Math.floor(a),l=o+1,u=h+1,c=t/o,d=i/h,f=[],p=[],_=[],x=[];for(let m=0;m<u;m++){let S=m*d-n;for(let y=0;y<l;y++){let b=y*c-s;p.push(b,-S,0),_.push(0,0,1),x.push(y/o),x.push(1-m/h)}}for(let m=0;m<h;m++)for(let S=0;S<o;S++){let y=S+l*m,b=S+l*(m+1),R=S+1+l*(m+1),w=S+1+l*m;f.push(y,b,w),f.push(b,R,w)}this.setIndex(f),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(_,3)),this.setAttribute("uv",new Ze(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ql(t.width,t.height,t.widthSegments,t.heightSegments)}},uc=class eh extends Pt{constructor(t=1,i=32,r=16,a=0,s=Math.PI*2,n=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:s,thetaStart:n,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let h=Math.min(n+o,Math.PI),l=0,u=[],c=new I,d=new I,f=[],p=[],_=[],x=[];for(let m=0;m<=r;m++){let S=[],y=m/r,b=n+y*o,R=t*Math.cos(b),w=Math.sqrt(t*t-R*R),N=0;m===0&&n===0?N=.5/i:m===r&&h===Math.PI&&(N=-.5/i);for(let D=0;D<=i;D++){let L=D/i,B=a+L*s;c.x=-w*Math.cos(B),c.y=R,c.z=w*Math.sin(B),p.push(c.x,c.y,c.z),d.copy(c).normalize(),_.push(d.x,d.y,d.z),x.push(L+N,1-y),S.push(l++)}u.push(S)}for(let m=0;m<r;m++)for(let S=0;S<i;S++){let y=u[m][S+1],b=u[m][S],R=u[m+1][S],w=u[m+1][S+1];(m!==0||n>0)&&f.push(y,b,w),(m!==r-1||h<Math.PI)&&f.push(b,R,w)}this.setIndex(f),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(_,3)),this.setAttribute("uv",new Ze(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new eh(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},qa=class th extends Pt{constructor(t=1,i=.4,r=12,a=48,s=Math.PI*2,n=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:s,thetaStart:n,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let h=[],l=[],u=[],c=[],d=new I,f=new I,p=new I;for(let _=0;_<=r;_++){let x=n+_/r*o;for(let m=0;m<=a;m++){let S=m/a*s;f.x=(t+i*Math.cos(x))*Math.cos(S),f.y=(t+i*Math.cos(x))*Math.sin(S),f.z=i*Math.sin(x),l.push(f.x,f.y,f.z),d.x=t*Math.cos(S),d.y=t*Math.sin(S),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),c.push(m/a),c.push(_/r)}}for(let _=1;_<=r;_++)for(let x=1;x<=a;x++){let m=(a+1)*_+x-1,S=(a+1)*(_-1)+x-1,y=(a+1)*(_-1)+x,b=(a+1)*_+x;h.push(m,S,b),h.push(S,y,b)}this.setIndex(h),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new th(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},cc=class ih extends Pt{constructor(t=new ql(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),i=64,r=1,a=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:s};let n=t.computeFrenetFrames(i,s);this.tangents=n.tangents,this.normals=n.normals,this.binormals=n.binormals;let o=new I,h=new I,l=new ne,u=new I,c=[],d=[],f=[],p=[];(function(){for(let x=0;x<i;x++)_(x);_(s===!1?i:0),(function(){for(let x=0;x<=i;x++)for(let m=0;m<=a;m++)l.x=x/i,l.y=m/a,f.push(l.x,l.y)})(),(function(){for(let x=1;x<=i;x++)for(let m=1;m<=a;m++){let S=(a+1)*(x-1)+(m-1),y=(a+1)*x+(m-1),b=(a+1)*x+m,R=(a+1)*(x-1)+m;p.push(S,y,R),p.push(y,b,R)}})()})(),this.setIndex(p),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function _(x){u=t.getPointAt(x/i,u);let m=n.normals[x],S=n.binormals[x];for(let y=0;y<=a;y++){let b=y/a*Math.PI*2,R=Math.sin(b),w=-Math.cos(b);h.x=w*m.x+R*S.x,h.y=w*m.y+R*S.y,h.z=w*m.z+R*S.z,h.normalize(),d.push(h.x,h.y,h.z),o.x=u.x+r*h.x,o.y=u.y+r*h.y,o.z=u.z+r*h.z,c.push(o.x,o.y,o.z)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ih(new Wa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Sr(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(Ro(a))a.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(Ro(a[0])){let s=[];for(let n=0,o=a.length;n<o;n++)s[n]=a[n].clone();t[i][r]=s}else t[i][r]=a.slice();else t[i][r]=a}}return t}function Rt(e){let t={};for(let i=0;i<e.length;i++){let r=Sr(e[i]);for(let a in r)t[a]=r[a]}return t}function Ro(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function rh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:je.workingColorSpace}var dc={clone:Sr,merge:Rt},pc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ki=class extends Er{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pc,this.fragmentShader=fc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new qe().setHex(r.value);break;case"v2":this.uniforms[i].value=new ne().fromArray(r.value);break;case"v3":this.uniforms[i].value=new I().fromArray(r.value);break;case"v4":this.uniforms[i].value=new nt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new De().fromArray(r.value);break;case"m4":this.uniforms[i].value=new st().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mc=class extends Ki{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nn=class extends Er{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gc=class extends Er{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vc=class extends Er{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Ra(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Zr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(i):r,this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let s;t:{r:if(!(e<r)){for(let n=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===n)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let n=t[1];e<n&&(i=2,a=n);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break i}for(;i<s;){let n=i+s>>>1;e<t[n]?s=n:i=n+1}if(r=t[i],(a=t[i-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_c=class extends Zr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jn,endingEnd:jn}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,n=r[a],o=r[s];if(n===void 0)switch(this.getSettings_().endingStart){case Yn:a=e,n=2*t-i;break;case Kn:a=r.length-2,n=t+r[a]-r[a+1];break;default:a=e,n=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Yn:s=e,o=2*i-t;break;case Kn:s=1,o=i+r[1]-r[0];break;default:s=e-1,o=t}let h=(i-t)*.5,l=this.valueSize;this._weightPrev=h/(t-n),this._weightNext=h/(o-i),this._offsetPrev=a*l,this._offsetNext=s*l}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,h=o-n,l=this._offsetPrev,u=this._offsetNext,c=this._weightPrev,d=this._weightNext,f=(i-t)/(r-t),p=f*f,_=p*f,x=-c*_+2*c*p-c*f,m=(1+c)*_+(-1.5-2*c)*p+(-.5+c)*f+1,S=(-1-d)*_+(1.5+d)*p+.5*f,y=d*_-d*p;for(let b=0;b!==n;++b)a[b]=x*s[l+b]+m*s[h+b]+S*s[o+b]+y*s[u+b];return a}},xc=class extends Zr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,h=o-n,l=(i-t)/(r-t),u=1-l;for(let c=0;c!==n;++c)a[c]=s[h+c]*u+s[o+c]*l;return a}},yc=class extends Zr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Mc=class extends Zr{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=e*n,h=o-n,l=this.inTangents,u=this.outTangents;if(!l||!u){let f=(i-t)/(r-t),p=1-f;for(let _=0;_!==n;++_)a[_]=s[h+_]*p+s[o+_]*f;return a}let c=n*2,d=e-1;for(let f=0;f!==n;++f){let p=s[h+f],_=s[o+f],x=d*c+f*2,m=u[x],S=u[x+1],y=e*c+f*2,b=l[y],R=l[y+1],w=bc(i,t,m,b,r);a[f]=ah(w,p,S,R,_)}return a}};function ah(e,t,i,r,a){let s=1-e;return s*s*s*t+3*s*s*e*i+3*s*e*e*r+e*e*e*a}function Sc(e,t,i,r,a){let s=1-e;return 3*s*s*(i-t)+6*s*e*(r-i)+3*e*e*(a-r)}function bc(e,t,i,r,a){let s=(e-t)/(a-t);for(let n=0;n<8;n++){let o=ah(s,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let h=Sc(s,t,i,r,a);if(Math.abs(h)<1e-10)break;s=Math.max(0,Math.min(1,s-o/h))}return s}var ni=class{constructor(e,t,i,r){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cr(t,this.TimeBufferType),this.values=cr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:cr(e.times,Array),values:cr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Ra(e.settings)&&(i.settings={inTangents:cr(e.settings.inTangents,Array),outTangents:cr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ka:t=this.InterpolantFactoryMethodDiscrete;break;case Zs:t=this.InterpolantFactoryMethodLinear;break;case ds:t=this.InterpolantFactoryMethodSmooth;break;case Xn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(i);return Le("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ka;case this.InterpolantFactoryMethodLinear:return Zs;case this.InterpolantFactoryMethodSmooth:return ds;case this.InterpolantFactoryMethodBezier:return Xn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Ra(this.settings)&&(Co(this.settings.inTangents,e),Co(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Ra(this.settings)&&(Po(this.settings.inTangents,e),Po(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let n=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*n,s*n)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Re("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Re("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let n=0;n!==a;n++){let o=i[n];if(typeof o=="number"&&isNaN(o)){Re("KeyframeTrack: Time is not a valid number.",this,n,o),e=!1;break}if(s!==null&&s>o){Re("KeyframeTrack: Out of order keys.",this,n,o,s),e=!1;break}s=o}if(r!==void 0&&(function(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)})(r))for(let n=0,o=r.length;n!==o;++n){let h=r[n];if(isNaN(h)){Re("KeyframeTrack: Value is not a valid number.",this,n,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ds,a=e.length-1,s=1;for(let n=1;n<a;++n){let o=!1,h=e[n];if(h!==e[n+1]&&(n!==1||h!==e[0]))if(r)o=!0;else{let l=n*i,u=l-i,c=l+i;for(let d=0;d!==i;++d){let f=t[l+d];if(f!==t[u+d]||f!==t[c+d]){o=!0;break}}}if(o){if(n!==s){e[s]=e[n];let l=n*i,u=s*i;for(let c=0;c!==i;++c)t[u+c]=t[l+c]}++s}}if(a>0){e[s]=e[a];for(let n=a*i,o=s*i,h=0;h!==i;++h)t[o+h]=t[n+h];++s}return s===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,s),this.values=t.slice(0,s*i)),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,Ra(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Co(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function Po(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}ni.prototype.ValueTypeName="",ni.prototype.TimeBufferType=Float32Array,ni.prototype.ValueBufferType=Float32Array,ni.prototype.DefaultInterpolation=Zs;var Or=class extends ni{constructor(e,t,i){super(e,t,i)}};Or.prototype.ValueTypeName="bool",Or.prototype.ValueBufferType=Array,Or.prototype.DefaultInterpolation=ka,Or.prototype.InterpolantFactoryMethodLinear=void 0,Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends ni{constructor(e,t,i,r){super(e,t,i,r)}};Ec.prototype.ValueTypeName="color";var Tc=class extends ni{constructor(e,t,i,r){super(e,t,i,r)}};Tc.prototype.ValueTypeName="number";var wc=class extends Zr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,n=this.valueSize,o=(i-t)/(r-t),h=e*n;for(let l=h+n;h!==l;h+=4)Zi.slerpFlat(a,0,s,h-n,s,h,o);return a}},Lo=class extends ni{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}};Lo.prototype.ValueTypeName="quaternion",Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Fr=class extends ni{constructor(e,t,i){super(e,t,i)}};Fr.prototype.ValueTypeName="string",Fr.prototype.ValueBufferType=Array,Fr.prototype.DefaultInterpolation=ka,Fr.prototype.InterpolantFactoryMethodLinear=void 0,Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends ni{constructor(e,t,i,r){super(e,t,i,r)}};Ac.prototype.ValueTypeName="vector";var _n=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Rc=class extends _n{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ws=new st,No=new I,Io=new I,sh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=Ni,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;No.setFromMatrixPosition(e.matrixWorld),t.position.copy(No),Io.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Io),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Ws.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ws,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,n=r?r.w/a.y:1,o=r?r.x/a.x:0,h=r?r.y/a.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*s,0,0,.5*s+o,0,.5*n,0,.5*n+h,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+o,0,.5*n,0,.5*n+h,0,0,.5,.5,0,0,0,1),t.multiply(Ws)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ca=new I,Pa=new Zi,ti=new I,nh=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ca,Pa,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Pa,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Ca,Pa,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ca,Pa,ti.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ai=new I,Do=new ne,Uo=new ne,kt=class extends nh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,Do,Uo),t.subVectors(Uo,Do)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let o=s.fullWidth,h=s.fullHeight;a+=s.offsetX*r/o,t-=s.offsetY*i/h,r*=s.width/o,i*=s.height/h}let n=this.filmOffset;n!==0&&(a+=e*n/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cc=class extends sh{constructor(){super(new kt(90,1,.5,500)),this.isPointLightShadow=!0}},Oo=class extends _n{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Cc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},oh=class extends nh{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,n=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,s=a+h*this.view.width,n-=l*this.view.offsetY,o=n-l*this.view.height}this.projectionMatrix.makeOrthographic(a,s,n,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pc=class extends sh{constructor(){super(new oh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Lc=class extends _n{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Pc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},dr=-90,pr=1,xn=class extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kt(dr,pr,e,t);r.layers=this.layers,this.add(r);let a=new kt(dr,pr,e,t);a.layers=this.layers,this.add(a);let s=new kt(dr,pr,e,t);s.layers=this.layers,this.add(s);let n=new kt(dr,pr,e,t);n.layers=this.layers,this.add(n);let o=new kt(dr,pr,e,t);o.layers=this.layers,this.add(o);let h=new kt(dr,pr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,n,o]=t;for(let h of t)this.remove(h);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),n.up.set(0,1,0),n.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),n.up.set(0,-1,0),n.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,n,o,h,l]=this.children,u=e.getRenderTarget(),c=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let p=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;_=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=p,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,c,d),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Nc=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ic=RegExp("[\\[\\]\\.:\\/]","g"),yn="[^\\[\\]\\.:\\/]",Dc="((?:WC+[\\/:])*)".replace("WC",yn),Uc="(?:\\.(WC+)(?:\\[(.+)\\])?)?".replace("WC",yn),Oc="\\.(WC+)(?:\\[(.+)\\])?".replace("WC",yn),Fc=RegExp("^"+Dc+"([^\\[\\]:\\/]+)?"+Uc+Oc+"$"),Bc=["material","materials","bones","map"],La=["__proto__","constructor","prototype"],zc=class{constructor(e,t,i){let r=i||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ht=class gr{constructor(t,i,r){this.path=i,this.parsedPath=r||gr.parseTrackName(i),this.node=gr.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new gr.Composite(t,i,r):new gr(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ic,"")}static parseTrackName(t){let i=Fc.exec(t);if(i===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let s=r.nodeName.substring(a+1);Bc.indexOf(s)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=s)}if(r.propertyName===null||r.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(s){for(let n=0;n<s.length;n++){let o=s[n];if(o.name===i||o.uuid===i)return o;let h=r(o.children);if(h)return h}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,s=r.length;a!==s;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,s=i.propertyIndex;if(t||(t=gr.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(La.includes(r)||La.includes(i.objectIndex)||La.includes(a)||La.includes(s)){Re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let l=i.objectIndex;switch(r){case"materials":if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(l!==void 0){if(t[l]===void 0){Re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let n=t[a];if(n===void 0){Re("PropertyBinding: Trying to update property for track: "+i.nodeName+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(s!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(n[s]===void 0){Re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}h=this.BindingType.ArrayElement,this.resolvedProperty=n,this.propertyIndex=s}else n.fromArray!==void 0&&n.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=n):Array.isArray(n)?(h=this.BindingType.EntireArray,this.resolvedProperty=n):this.propertyName=a;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=zc,ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray],ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fo=new st,kc=class{constructor(e,t,i=0,r=1/0){this.ray=new dn(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new cn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Re("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fo),this}intersectObject(e,t=!0,i=[]){return on(e,this,i,t),i.sort(Bo),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)on(e[r],this,i,t);return i.sort(Bo),i}};function Bo(e,t){return e.distance-t.distance}function on(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let s=e.children;for(let n=0,o=s.length;n<o;n++)on(s[n],t,i,!0)}}function zo(e,t,i,r){let a=(function(s){switch(s){case Ni:case Ch:return{byteLength:1,components:1};case fl:case Ph:case Ii:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case Xi:case Lh:case Ya:return{byteLength:4,components:1};case Nh:case Ih:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${s}.`)})(r);switch(i){case Dh:return e*t;case Oh:case vl:return e*t/a.components*a.byteLength;case za:case _l:return e*t*2/a.components*a.byteLength;case Uh:return e*t*3/a.components*a.byteLength;case Fa:case xl:return e*t*4/a.components*a.byteLength;case Fh:case Bh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case zh:case kh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Vh:case Wh:return Math.max(e,16)*Math.max(t,8)/4;case Gh:case Hh:return Math.max(e,8)*Math.max(t,8)/2;case qh:case Xh:case Yh:case Kh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case jh:case Jh:case Zh:case $h:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Qh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case eu:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case tu:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case iu:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ru:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case au:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case su:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case nu:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ou:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case lu:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case hu:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case uu:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case cu:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case du:case pu:case fu:return Math.ceil(e/4)*Math.ceil(t/4)*16;case mu:case gu:return Math.ceil(e/4)*Math.ceil(t/4)*8;case vu:case _u:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${i} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}}),typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}})),typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function lh(){let e=null,t=!1,i=null,r=null;function a(s,n){r=e.requestAnimationFrame(a),i(s,n)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(s){i=s},setContext:function(s){e=s}}}function Gc(e){let t=new WeakMap;function i(r,a){return r.start-a.start}return{get:function(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)},remove:function(r){r.isInterleavedBufferAttribute&&(r=r.data);let a=t.get(r);a&&(e.deleteBuffer(a.buffer),t.delete(r))},update:function(r,a){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let n=t.get(r);(!n||n.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let s=t.get(r);if(s===void 0)t.set(r,(function(n,o){let h=n.array,l=n.usage,u=h.byteLength,c=e.createBuffer(),d;if(e.bindBuffer(o,c),e.bufferData(o,h,l),n.onUploadCallback(),h instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=e.HALF_FLOAT;else if(h instanceof Uint16Array)d=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=e.SHORT;else if(h instanceof Uint32Array)d=e.UNSIGNED_INT;else if(h instanceof Int32Array)d=e.INT;else if(h instanceof Int8Array)d=e.BYTE;else if(h instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:c,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:n.version,size:u}})(r,a));else if(s.version<r.version){if(s.size!==r.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(n,o,h){let l=o.array,u=o.updateRanges;if(e.bindBuffer(h,n),u.length===0)e.bufferSubData(h,0,l);else{u.sort(i);let c=0;for(let d=1;d<u.length;d++){let f=u[c],p=u[d];p.start<=f.start+f.count+1?f.count=Math.max(f.count,p.start+p.count-f.start):(++c,u[c]=p)}u.length=c+1;for(let d=0,f=u.length;d<f;d++){let p=u[d];e.bufferSubData(h,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}o.clearUpdateRanges()}o.onUploadCallback()})(s.buffer,r,a),s.version=r.version}}}}var Fe={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Mn=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Nl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ja(5,5,5),a=new Ki({name:"CubemapFromEquirect",uniforms:Sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let s=new li(r,a),n=t.minFilter;return t.minFilter===1008&&(t.minFilter=Gt),new xn(1,10,this).update(e,s),t.minFilter=n,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},hh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new xn(1,10,null),this._boxMesh=new li(new Ja(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Go(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ko(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Go(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ko(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xa(e,t,i){return new Mn(e,{minFilter:ja,generateMipmaps:t,type:Ii,colorSpace:$s,depthBuffer:i})}function _r(e,t,i){return new Ki({name:e,uniforms:t,vertexShader:Fe.cube_vert,fragmentShader:i,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ko(e){return _r(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Go(e){return _r(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Vc=256,Vo=256,Hc=512,Wc=class{constructor(e){this._cubeMapGenerator=new hh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):2**r)/64,s=Math.min(Math.max(en(6/a),16),Vc),n=Math.min(2*s,Vo),o=2/n,h=2/s,l=Math.max(Math.sqrt(Math.max(a*a-h*h/3-o*o/6,0)),.25*h);i!==null&&i.width!==s&&(i.dispose(),i=null),i===null&&(i=Xa(s,!1,!1),i.texture.minFilter=Gt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let c=this._blurMaterial.uniforms;return c.envMap.value=u.texture,c.falloff.value=-.5/(l*l),c.level.value=Math.log2(u.width/n),c.sourceSize.value=n,c.radius.value=s>16?Math.ceil(4*l/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(en(i),Vo),Hc);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xa(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},he={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},si={basic:{uniforms:Rt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Rt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Rt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Rt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Rt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new qe(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Rt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Rt([he.points,he.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Rt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Rt([he.common,he.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Rt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Rt([he.sprite,he.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distance:{uniforms:Rt([he.common,he.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distance_vert,fragmentShader:Fe.distance_frag},shadow:{uniforms:Rt([he.lights,he.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};si.physical={uniforms:Rt([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new De},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var Na={r:0,b:0,g:0},qc=new st,uh=new De;uh.set(-1,0,0,0,1,0,0,0,1);function Xc(e,t,i,r,a,s){let n=new qe(0),o=a===!0?0:1,h,l,u=null,c=0,d=null,f=new WeakMap,p=null;function _(m){let S=m.isScene===!0?m.background:null;if(S&&S.isTexture){let y=S.mapping;S=(y===301||y===302||y===303||y===304)&&m.backgroundBlurriness>0&&S.isPMREMTexture===!1?(function(b){let R=b.background,w=f.get(b);w===void 0&&(w={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){w.texture.removeEventListener("dispose",w.onTextureDispose),w.texture=null,w.renderTarget.dispose(),w.renderTarget=null}},f.set(b,w));let N=b.backgroundBlurriness;if(w.texture!==R||w.version!==R.pmremVersion||w.blurriness!==N){let D=R.image;if(!(D&&(R.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new Wc(e)),w.renderTarget=p.fromTexture(R,N,w.renderTarget),w.texture!==R&&(w.texture!==null&&w.texture.removeEventListener("dispose",w.onTextureDispose),R.addEventListener("dispose",w.onTextureDispose),w.texture=R),w.version=R.pmremVersion,w.blurriness=N}return w.renderTarget.texture})(m):t.get(S)}return S}function x(m,S){m.getRGB(Na,rh(e)),i.buffers.color.setClear(Na.r,Na.g,Na.b,S,s)}return{getClearColor:function(){return n},setClearColor:function(m,S=1){n.set(m),o=S,x(n,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,x(n,o)},render:function(m){let S=!1,y=_(m);y===null?x(n,o):y&&y.isColor&&(x(y,1),S=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(m,S){let y=_(S);y&&y.isCubeTexture?(l===void 0&&(l=new li(new Ja(1,1,1),new Ki({name:"BackgroundCubeMaterial",uniforms:Sr(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(qc.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(uh),l.material.toneMapped=je.getTransfer(y.colorSpace)!==Va,(u!==y||c!==y.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,u=y,c=y.version,d=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new li(new vn(2,2),new Ki({name:"BackgroundMaterial",uniforms:Sr(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.toneMapped=je.getTransfer(y.colorSpace)!==Va,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||c!==y.version||d!==e.toneMapping)&&(h.material.needsUpdate=!0,u=y,c=y.version,d=e.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}}}function jc(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=l(null),s=a,n=!1;function o(m){return e.bindVertexArray(m)}function h(m){return e.deleteVertexArray(m)}function l(m){let S=[],y=[],b=[];for(let R=0;R<i;R++)S[R]=0,y[R]=0,b[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:y,attributeDivisors:b,object:m,attributes:{},index:null}}function u(){let m=s.newAttributes;for(let S=0,y=m.length;S<y;S++)m[S]=0}function c(m){d(m,0)}function d(m,S){let y=s.newAttributes,b=s.enabledAttributes,R=s.attributeDivisors;y[m]=1,b[m]===0&&(e.enableVertexAttribArray(m),b[m]=1),R[m]!==S&&(e.vertexAttribDivisor(m,S),R[m]=S)}function f(){let m=s.newAttributes,S=s.enabledAttributes;for(let y=0,b=S.length;y<b;y++)S[y]!==m[y]&&(e.disableVertexAttribArray(y),S[y]=0)}function p(m,S,y,b,R,w,N){N===!0?e.vertexAttribIPointer(m,S,y,R,w):e.vertexAttribPointer(m,S,y,b,R,w)}function _(){x(),n=!0,s!==a&&(s=a,o(s.object))}function x(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:function(m,S,y,b,R){let w=!1,N=(function(D,L,B,P){let H=P.wireframe===!0,q=r[L.id];q===void 0&&(q={},r[L.id]=q);let Z=D.isInstancedMesh===!0?D.id:0,V=q[Z];V===void 0&&(V={},q[Z]=V);let k=V[B.id];k===void 0&&(k={},V[B.id]=k);let O=k[H];return O===void 0&&(O=l(e.createVertexArray()),k[H]=O),O})(m,b,y,S);s!==N&&(s=N,o(s.object)),(w=(function(D,L,B,P){let H=s.attributes,q=L.attributes,Z=0,V=B.getAttributes();for(let k in V)if(V[k].location>=0){let O=H[k],Y=q[k];if(Y===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),O===void 0||O.attribute!==Y||Y&&O.data!==Y.data)return!0;Z++}return s.attributesNum!==Z||s.index!==P})(m,b,y,R))&&(function(D,L,B,P){let H={},q=L.attributes,Z=0,V=B.getAttributes();for(let k in V)if(V[k].location>=0){let O=q[k];O===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(O=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(O=D.instanceColor));let Y={};Y.attribute=O,O&&O.data&&(Y.data=O.data),H[k]=Y,Z++}s.attributes=H,s.attributesNum=Z,s.index=P})(m,b,y,R),R!==null&&t.update(R,e.ELEMENT_ARRAY_BUFFER),(w||n)&&(n=!1,(function(D,L,B,P){u();let H=P.attributes,q=B.getAttributes(),Z=L.defaultAttributeValues;for(let V in q){let k=q[V];if(k.location>=0){let O=H[V];if(O===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(O=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(O=D.instanceColor)),O!==void 0){let Y=O.normalized,fe=O.itemSize,ue=t.get(O);if(ue===void 0)continue;let K=ue.buffer,ee=ue.type,ge=ue.bytesPerElement,de=ee===e.INT||ee===e.UNSIGNED_INT||O.gpuType===1013;if(O.isInterleavedBufferAttribute){let ae=O.data,re=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Te=O.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Ee=0;Ee<k.locationSize;Ee++)d(k.location+Ee,ae.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ee=0;Ee<k.locationSize;Ee++)c(k.location+Ee);e.bindBuffer(e.ARRAY_BUFFER,K);for(let Ee=0;Ee<k.locationSize;Ee++)p(k.location+Ee,fe/k.locationSize,ee,Y,re*ge,(Te+fe/k.locationSize*Ee)*ge,de)}else{if(O.isInstancedBufferAttribute){for(let ae=0;ae<k.locationSize;ae++)d(k.location+ae,O.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ae=0;ae<k.locationSize;ae++)c(k.location+ae);e.bindBuffer(e.ARRAY_BUFFER,K);for(let ae=0;ae<k.locationSize;ae++)p(k.location+ae,fe/k.locationSize,ee,Y,fe*ge,fe/k.locationSize*ae*ge,de)}}else if(Z!==void 0){let Y=Z[V];if(Y!==void 0)switch(Y.length){case 2:e.vertexAttrib2fv(k.location,Y);break;case 3:e.vertexAttrib3fv(k.location,Y);break;case 4:e.vertexAttrib4fv(k.location,Y);break;default:e.vertexAttrib1fv(k.location,Y)}}}}f()})(m,S,y,b),R!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))},reset:_,resetDefaultState:x,dispose:function(){_();for(let m in r){let S=r[m];for(let y in S){let b=S[y];for(let R in b){let w=b[R];for(let N in w)h(w[N].object),delete w[N];delete b[R]}}delete r[m]}},releaseStatesOfGeometry:function(m){if(r[m.id]===void 0)return;let S=r[m.id];for(let y in S){let b=S[y];for(let R in b){let w=b[R];for(let N in w)h(w[N].object),delete w[N];delete b[R]}}delete r[m.id]},releaseStatesOfObject:function(m){for(let S in r){let y=r[S],b=m.isInstancedMesh===!0?m.id:0,R=y[b];if(R!==void 0){for(let w in R){let N=R[w];for(let D in N)h(N[D].object),delete N[D];delete R[w]}delete y[b],Object.keys(y).length===0&&delete r[S]}}},releaseStatesOfProgram:function(m){for(let S in r){let y=r[S];for(let b in y){let R=y[b];if(R[m.id]===void 0)continue;let w=R[m.id];for(let N in w)h(w[N].object),delete w[N];delete R[m.id]}}},initAttributes:u,enableAttribute:c,disableUnusedAttributes:f}}function Yc(e,t,i){let r;this.setMode=function(a){r=a},this.render=function(a,s){e.drawArrays(r,a,s),i.update(s,r,1)},this.renderInstances=function(a,s,n){n!==0&&(e.drawArraysInstanced(r,a,s,n),i.update(s,r,n))},this.renderMultiDraw=function(a,s,n){if(n===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,a,0,s,0,n);let o=0;for(let h=0;h<n;h++)o+=s[h];i.update(o,r,1)}}function Kc(e,t,i,r){let a;function s(b){if(b==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let n=i.precision===void 0?"highp":i.precision,o=s(n);o!==n&&(Le("WebGLRenderer:",n,"not supported, using",o,"instead."),n=o);let h=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),l=i.logarithmicDepthBuffer===!0&&h===!1;i.reversedDepthBuffer===!0&&h===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&h===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),c=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),_=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),m=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a},getMaxPrecision:s,textureFormatReadable:function(b){return b===1023||r.convert(b)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(b){let R=b===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==1009&&b!==1015&&!R&&r.convert(b)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:n,logarithmicDepthBuffer:l,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:c,maxTextureSize:d,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:m,maxSamples:S,samples:y}}function Jc(e){let t=this,i=null,r=0,a=!1,s=!1,n=new Ci,o=new De,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,c){let d=u.length!==0||c||r!==0||a;return a=c,r=u.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,c){i=l(u,c,0)},this.setState=function(u,c,d){let f=u.clippingPlanes,p=u.clipIntersection,_=u.clipShadows,x=e.get(u);if(!a||f===null||f.length===0||s&&!_)s?l(null):(h.value!==i&&(h.value=i,h.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let m=s?0:r,S=m*4,y=x.clippingState||null;h.value=y,y=l(f,c,S,d);for(let b=0;b!==S;++b)y[b]=i[b];x.clippingState=y,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=m}};function l(u,c,d,f){let p=u===null?0:u.length,_=null;if(p!==0){if(_=h.value,f!==!0||_===null){let x=d+p*4,m=c.matrixWorldInverse;o.getNormalMatrix(m),(_===null||_.length<x)&&(_=new Float32Array(x));for(let S=0,y=d;S!==p;++S,y+=4)n.copy(u[S]).applyMatrix4(m,o),n.normal.toArray(_,y),_[y+3]=n.constant}h.value=_,h.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,_}}var Ho=256,Zc=3,$c=20,Wo=256,qo=16,Qc=3,ed=new I,td=new qe,Xo=class ch{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,s={}){let{size:n=256,position:o=ed}=s,h=this._renderer;this._setSize(n);let l=this._allocateTarget(),u=this._getSourceTarget(!0);i>0&&(u.texture.mipmapsAutoUpdate=!1);let c=h.autoClear,d=h.autoClearColor,f=h.autoClearDepth,p=h.autoClearStencil,_=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,_===null&&(t.background=h.getClearColor(td));let x=new xn(r,a,u);return x.position.copy(o),x.update(h,t),h.autoClear=c,h.autoClearColor=d,h.autoClearDepth=f,h.autoClearStencil=p,t.background=_,i>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,i)),this._applyPMREM(l),l}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Ho,en(t))}_fromTexture(t,i){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?Ho:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=Xa(t,!1,!1),r=Math.log2(t)-Zc;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Xa(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wo}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=_r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qo}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(i/qo);for(let n=0;n<=r;n++){let o=ch.lodToRoughness(n,r);if(n>r-Qc)s.roughness.value=o,this._cubeMapGenerator.render(t,n,this._integrationMaterial);else{let h=o>0?Math.log2(i)+.5*Math.log2(6/(Wo*o**4))+.5:0;a.roughness.value=o,a.lodBias.value=h,this._cubeMapGenerator.render(t,n,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=_r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$c}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let r=this._blurMaterial,a=r.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,r)}};function id(e){let t=new WeakMap,i=new WeakMap,r=null;function a(o,h){return h===303?o.mapping=301:h===304&&(o.mapping=302),o}function s(o){let h=o.target;h.removeEventListener("dispose",s);let l=t.get(h);l!==void 0&&(t.delete(h),l.dispose())}function n(o){let h=o.target;h.removeEventListener("dispose",n);let l=i.get(h);l!==void 0&&(i.delete(h),l.dispose())}return{get:function(o,h=!1){return o==null?null:h?(function(l){if(l&&l.isTexture&&l.isPMREMTexture!==!0){let u=l.mapping,c=u===303||u===304,d=u===301||u===302;if(c||d){let f=i.get(l),p=f===void 0?0:f.texture.pmremVersion;if(l.isRenderTargetTexture&&l.pmremVersion!==p)return r===null&&(r=new Xo(e)),f=c?r.fromEquirectangular(l,f):r.fromCubemap(l,f),f.texture.pmremVersion=l.pmremVersion,i.set(l,f),f.texture;if(f!==void 0)return f.texture;{let _=l.image;return c&&_&&_.height>0||d&&_&&(function(x){let m=0;for(let S=0;S<6;S++)x[S]!==void 0&&m++;return m===6})(_)?(r===null&&(r=new Xo(e)),f=c?r.fromEquirectangular(l):r.fromCubemap(l),f.texture.pmremVersion=l.pmremVersion,i.set(l,f),l.addEventListener("dispose",n),f.texture):null}}}return l})(o):(function(l){if(l&&l.isTexture){let u=l.mapping;if(u===303||u===304){if(t.has(l))return a(t.get(l).texture,l.mapping);{let c=l.image;if(c&&c.height>0){let d=new Mn(c.height);return d.fromEquirectangularTexture(e,l),t.set(l,d),l.addEventListener("dispose",s),a(d.texture,l.mapping)}return null}}}return l})(o)},dispose:function(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function rd(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&_i("WebGLRenderer: "+r+" extension not supported."),a}}}function ad(e,t,i,r){let a={},s=new WeakMap,n=new FinalizationRegistry(u=>delete a[u]);function o(u){h(u.target)}function h(u){u.index!==null&&t.remove(u.index);for(let d in u.attributes)t.remove(u.attributes[d]);u.removeEventListener("dispose",o),delete a[u.id],n.unregister(u);let c=s.get(u);c&&(t.remove(c),s.delete(u)),r.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,i.memory.geometries--}function l(u){let c=u.index,d=u.attributes.position,f=0;if(d===void 0)return;let p=c===null?d.count-1:c.count,_=new(d.count>=65535?Rl:Al)(Math.ceil(p/3)*6,1),x=_.array;if(c!==null){let S=c.array;f=c.version;for(let y=0,b=0;y<p;y+=3){let R=S[y+0],w=S[y+1],N=S[y+2];x[b++]=R,x[b++]=w,x[b++]=w,x[b++]=N,x[b++]=N,x[b++]=R}}else{f=d.version;for(let S=0,y=0;S<p;S+=3){let b=S+0,R=S+1,w=S+2;x[y++]=b,x[y++]=R,x[y++]=R,x[y++]=w,x[y++]=w,x[y++]=b}}_.version=f;let m=s.get(u);m&&t.remove(m),s.set(u,_)}return{get:function(u,c){return a[c.id]===void 0&&(c.addEventListener("dispose",o),a[c.id]=new WeakRef(c),n.register(c,c.id,c),i.memory.geometries++),c},update:function(u){let c=u.attributes;for(let d in c)t.update(c[d],e.ARRAY_BUFFER)},getWireframeAttribute:function(u){let c=s.get(u);if(c){let d=u.index;d!==null&&c.version<d.version&&l(u)}else l(u);return s.get(u)},dispose:function(){for(let u in a){let c=a[u].deref();c!==void 0&&h(c)}}}}function sd(e,t,i){let r,a,s;this.setMode=function(n){r=n},this.setIndex=function(n){a=n.type,s=n.bytesPerElement},this.render=function(n,o){e.drawElements(r,o,a,n*s),i.update(o,r,1)},this.renderInstances=function(n,o,h){h!==0&&(e.drawElementsInstanced(r,o,a,n*s,h),i.update(o,r,h))},this.renderMultiDraw=function(n,o,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,o,0,a,n,0,h);let l=0;for(let u=0;u<h;u++)l+=o[u];i.update(l,r,1)}}function nd(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:i,programs:null,autoReset:!0,reset:function(){i.calls=0,i.triangles=0,i.points=0,i.lines=0},update:function(r,a,s){switch(i.calls++,a){case e.TRIANGLES:i.triangles+=r/3*s;break;case e.LINES:i.lines+=r/2*s;break;case e.LINE_STRIP:i.lines+=s*(r-1);break;case e.LINE_LOOP:i.lines+=s*r;break;case e.POINTS:i.points+=s*r;break;default:Re("WebGLInfo: Unknown draw mode:",a)}}}}function od(e,t,i){let r=new WeakMap,a=new nt;return{update:function(s,n,o){let h=s.morphTargetInfluences,l=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,u=l===void 0?0:l.length,c=r.get(n);if(c===void 0||c.count!==u){let D=function(){w.dispose(),r.delete(n),n.removeEventListener("dispose",D)};c!==void 0&&c.texture.dispose();let d=n.morphAttributes.position!==void 0,f=n.morphAttributes.normal!==void 0,p=n.morphAttributes.color!==void 0,_=n.morphAttributes.position||[],x=n.morphAttributes.normal||[],m=n.morphAttributes.color||[],S=0;d===!0&&(S=1),f===!0&&(S=2),p===!0&&(S=3);let y=n.attributes.position.count*S,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let R=new Float32Array(y*b*4*u),w=new Ml(R,y,b,u);w.type=Ya,w.needsUpdate=!0;let N=S*4;for(let L=0;L<u;L++){let B=_[L],P=x[L],H=m[L],q=y*b*4*L;for(let Z=0;Z<B.count;Z++){let V=Z*N;d===!0&&(a.fromBufferAttribute(B,Z),R[q+V+0]=a.x,R[q+V+1]=a.y,R[q+V+2]=a.z,R[q+V+3]=0),f===!0&&(a.fromBufferAttribute(P,Z),R[q+V+4]=a.x,R[q+V+5]=a.y,R[q+V+6]=a.z,R[q+V+7]=0),p===!0&&(a.fromBufferAttribute(H,Z),R[q+V+8]=a.x,R[q+V+9]=a.y,R[q+V+10]=a.z,R[q+V+11]=H.itemSize===4?a.w:1)}}c={count:u,texture:w,size:new ne(y,b)},r.set(n,c),n.addEventListener("dispose",D)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let d=0;for(let p=0;p<h.length;p++)d+=h[p];let f=n.morphTargetsRelative?1:1-d;o.getUniforms().setValue(e,"morphTargetBaseInfluence",f),o.getUniforms().setValue(e,"morphTargetInfluences",h)}o.getUniforms().setValue(e,"morphTargetsTexture",c.texture,i),o.getUniforms().setValue(e,"morphTargetsTextureSize",c.size)}}}function ld(e,t,i,r,a){let s=new WeakMap;function n(o){let h=o.target;h.removeEventListener("dispose",n),r.releaseStatesOfObject(h),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:function(o){let h=a.render.frame,l=o.geometry,u=t.get(o,l);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",n)===!1&&o.addEventListener("dispose",n),s.get(o)!==h&&(i.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&i.update(o.instanceColor,e.ARRAY_BUFFER),s.set(o,h))),o.isSkinnedMesh){let c=o.skeleton;s.get(c)!==h&&(c.update(),s.set(c,h))}return u},dispose:function(){s=new WeakMap}}}var hd={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function ud(e,t,i,r,a,s){let n=new oi(t,i,{type:e,depthBuffer:a,stencilBuffer:s,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,h=null,l=null,u=new Pt;u.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let c=new mc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new li(u,c),f=new oh(-1,1,1,-1,0,1),p=null,_=null,x=!1,m,S=null,y=[],b=!1,R=performance.now();this.setSize=function(w,N){n.setSize(w,N),o!==null&&o.setSize(w,N),h!==null&&h.setSize(w,N);for(let D=0;D<y.length;D++){let L=y[D];L.setSize&&L.setSize(w,N)}},this.setEffects=function(w){y=w,b=y.length>0&&y[0].isRenderPass===!0;let N=n.width,D=n.height;y.length>0&&o===null&&(o=new oi(N,D,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),h=new oi(N,D,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let L=a===!0&&y.some(B=>B.needsDepthTexture===!0);L!==(n.depthTexture!==null)&&(L===!0&&l===null&&(l=new yr(N,D),s===!0&&(l.format=Ba,l.type=hn)),n.dispose(),n.depthTexture=L?l:null,n.resolveDepthBuffer=L,n.storeMultisampledDepthBuffer=L);for(let B=0;B<y.length;B++){let P=y[B];P.setSize&&P.setSize(N,D),L&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(w,N){if(x||w.toneMapping===0&&y.length===0)return!1;if(S=N,N!==null){let D=N.width,L=N.height;(n.width!==D||n.height!==L)&&this.setSize(D,L)}return b===!1&&w.setRenderTarget(n),m=w.toneMapping,w.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=m,x=!0;let N=performance.now(),D=(N-R)/1e3;R=N;let L=n,B=o;for(let P=0;P<y.length;P++){let H=y[P];H.enabled!==!1&&(H.render(w,B,L,D),H.needsSwap!==!1&&(L=B,B=B===o?h:o))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,c.defines={},je.getTransfer(p)==="srgb"&&(c.defines.SRGB_TRANSFER="");let P=hd[_];P&&(c.defines[P]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=L.texture,w.setRenderTarget(S),w.render(d,f),S=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){n.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),l!==null&&l.dispose(),u.dispose(),c.dispose()}}var dh=new Vt,ph=new yr(1,1),fh=new Il(1),mh=new Ml,gh=new wu,vh=new Nl,jo=[],Yo=[],Ko=new Float32Array(16),Jo=new Float32Array(9),Zo=new Float32Array(4);function Tr(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,s=jo[a];if(s===void 0&&(s=new Float32Array(a),jo[a]=s),t!==0){r.toArray(s,0);for(let n=1,o=0;n!==t;++n)o+=i,e[n].toArray(s,o)}return s}function _t(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function xt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Za(e,t){let i=Yo[t];i===void 0&&(i=new Int32Array(t),Yo[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function cd(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function dd(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(_t(i,t))return;e.uniform2fv(this.addr,t),xt(i,t)}}function pd(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(_t(i,t))return;e.uniform3fv(this.addr,t),xt(i,t)}}function fd(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(_t(i,t))return;e.uniform4fv(this.addr,t),xt(i,t)}}function md(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(_t(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),xt(i,t)}else{if(_t(i,r))return;Zo.set(r),e.uniformMatrix2fv(this.addr,!1,Zo),xt(i,r)}}function gd(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(_t(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),xt(i,t)}else{if(_t(i,r))return;Jo.set(r),e.uniformMatrix3fv(this.addr,!1,Jo),xt(i,r)}}function vd(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(_t(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),xt(i,t)}else{if(_t(i,r))return;Ko.set(r),e.uniformMatrix4fv(this.addr,!1,Ko),xt(i,r)}}function _d(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function xd(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(_t(i,t))return;e.uniform2iv(this.addr,t),xt(i,t)}}function yd(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(_t(i,t))return;e.uniform3iv(this.addr,t),xt(i,t)}}function Md(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(_t(i,t))return;e.uniform4iv(this.addr,t),xt(i,t)}}function Sd(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function bd(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(_t(i,t))return;e.uniform2uiv(this.addr,t),xt(i,t)}}function Ed(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(_t(i,t))return;e.uniform3uiv(this.addr,t),xt(i,t)}}function Td(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(_t(i,t))return;e.uniform4uiv(this.addr,t),xt(i,t)}}function $a(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function wd(e,t,i){let r=this.cache,a=i.allocateTextureUnit(),s;r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),s=this.type===e.SAMPLER_2D_SHADOW?$a(ph):dh,i.setTexture2D(t||s,a)}function Ad(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||gh,a)}function Rd(e,t,i){let r=this.cache,a=i.allocateTextureUnit(),s;r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),s=this.type===e.SAMPLER_CUBE_SHADOW?$a(fh):vh,i.setTextureCube(t||s,a)}function Cd(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||mh,a)}function Pd(e,t){e.uniform1fv(this.addr,t)}function Ld(e,t){let i=Tr(t,this.size,2);e.uniform2fv(this.addr,i)}function Nd(e,t){let i=Tr(t,this.size,3);e.uniform3fv(this.addr,i)}function Id(e,t){let i=Tr(t,this.size,4);e.uniform4fv(this.addr,i)}function Dd(e,t){let i=Tr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Ud(e,t){let i=Tr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function Od(e,t){let i=Tr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function Fd(e,t){e.uniform1iv(this.addr,t)}function Bd(e,t){e.uniform2iv(this.addr,t)}function zd(e,t){e.uniform3iv(this.addr,t)}function kd(e,t){e.uniform4iv(this.addr,t)}function Gd(e,t){e.uniform1uiv(this.addr,t)}function Vd(e,t){e.uniform2uiv(this.addr,t)}function Hd(e,t){e.uniform3uiv(this.addr,t)}function Wd(e,t){e.uniform4uiv(this.addr,t)}function qd(e,t,i){let r=this.cache,a=t.length,s=Za(i,a),n;_t(r,s)||(e.uniform1iv(this.addr,s),xt(r,s)),n=this.type===e.SAMPLER_2D_SHADOW?$a(ph):dh;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||n,s[o])}function Xd(e,t,i){let r=this.cache,a=t.length,s=Za(i,a);_t(r,s)||(e.uniform1iv(this.addr,s),xt(r,s));for(let n=0;n!==a;++n)i.setTexture3D(t[n]||gh,s[n])}function jd(e,t,i){let r=this.cache,a=t.length,s=Za(i,a),n;_t(r,s)||(e.uniform1iv(this.addr,s),xt(r,s)),n=this.type===e.SAMPLER_CUBE_SHADOW?$a(fh):vh;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||n,s[o])}function Yd(e,t,i){let r=this.cache,a=t.length,s=Za(i,a);_t(r,s)||(e.uniform1iv(this.addr,s),xt(r,s));for(let n=0;n!==a;++n)i.setTexture2DArray(t[n]||mh,s[n])}var Kd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return cd;case 35664:return dd;case 35665:return pd;case 35666:return fd;case 35674:return md;case 35675:return gd;case 35676:return vd;case 5124:case 35670:return _d;case 35667:case 35671:return xd;case 35668:case 35672:return yd;case 35669:case 35673:return Md;case 5125:return Sd;case 36294:return bd;case 36295:return Ed;case 36296:return Td;case 35678:case 36198:case 36298:case 36306:case 35682:return wd;case 35679:case 36299:case 36307:return Ad;case 35680:case 36300:case 36308:case 36293:return Rd;case 36289:case 36303:case 36311:case 36292:return Cd}})(t.type)}},Jd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return Pd;case 35664:return Ld;case 35665:return Nd;case 35666:return Id;case 35674:return Dd;case 35675:return Ud;case 35676:return Od;case 5124:case 35670:return Fd;case 35667:case 35671:return Bd;case 35668:case 35672:return zd;case 35669:case 35673:return kd;case 5125:return Gd;case 36294:return Vd;case 36295:return Hd;case 36296:return Wd;case 35678:case 36198:case 36298:case 36306:case 35682:return qd;case 35679:case 36299:case 36307:return Xd;case 35680:case 36300:case 36308:case 36293:return jd;case 36289:case 36303:case 36311:case 36292:return Yd}})(t.type)}},Zd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let n=r[a];n.setValue(e,t[n.id],i)}}},qs=/(\w+)(\])?(\[|\.)?/g;function $o(e,t){e.seq.push(t),e.map[t.id]=t}function $d(e,t,i){let r=e.name,a=r.length;for(qs.lastIndex=0;;){let s=qs.exec(r),n=qs.lastIndex,o=s[1],h=s[2]==="]",l=s[3];if(h&&(o|=0),l===void 0||l==="["&&n+2===a){$o(i,l===void 0?new Kd(o,e,t):new Jd(o,e,t));break}{let u=i.map[o];u===void 0&&(u=new Zd(o),$o(i,u)),i=u}}}var Ua=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let n=e.getActiveUniform(t,s);$d(n,e.getUniformLocation(t,n.name),this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let n=t[a],o=i[n.id];o.needsUpdate!==!1&&n.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Qo(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var Qd=37297,ep=0,el=new De;function tl(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let n=parseInt(s[1]);return i.toUpperCase()+`

`+a+`

`+(function(o,h){let l=o.split(`
`),u=[],c=Math.max(h-6,0),d=Math.min(h+6,l.length);for(let f=c;f<d;f++){let p=f+1;u.push(`${p===h?">":" "} ${p}: ${l[f]}`)}return u.join(`
`)})(e.getShaderSource(t),n)}return a}var tp={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"},Ia=new I;function Br(e){return e!==""}function il(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ip=/^[ \t]*#include +<([\w\d./]+)>/gm;function ln(e){return e.replace(ip,rp)}function rp(e,t){let i=Fe[t];if(i===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ln(i)}var ap=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function al(e){return e.replace(ap,sp)}function sp(e,t,i,r){let a="";for(let s=parseInt(t);s<parseInt(i);s++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function sl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var np={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"},op={302:"ENVMAP_MODE_REFRACTION"},lp={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function hp(e,t,i,r){let a=e.getContext(),s=i.defines,n=i.vertexShader,o=i.fragmentShader,h=(function(B){return np[B.shadowMapType]||"SHADOWMAP_TYPE_BASIC"})(i),l=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=(function(B){return B.envMap===!1?"ENVMAP_MODE_REFLECTION":op[B.envMapMode]||"ENVMAP_MODE_REFLECTION"})(i),c=(function(B){return B.envMap===!1?"ENVMAP_BLENDING_NONE":lp[B.combine]||"ENVMAP_BLENDING_NONE"})(i),d=(function(B){return[B.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",B.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)})(i),f=(function(B){let P=[];for(let H in B){let q=B[H];q!==!1&&P.push("#define "+H+" "+q)}return P.join(`
`)})(s),p=a.createProgram(),_,x,m=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?((_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(Br).join(`
`)).length>0&&(_+=`
`),(x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(Br).join(`
`)).length>0&&(x+=`
`)):(_=[sl(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+u:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+h:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),x=[sl(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+l:"",i.envMap?"#define "+u:"",i.envMap?"#define "+c:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+h:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping===0?"":"#define TONE_MAPPING",i.toneMapping===0?"":Fe.tonemapping_pars_fragment,i.toneMapping===0?"":(function(B,P){let H=tp[P];return H===void 0?(Le("WebGLProgram: Unsupported toneMapping:",P),"vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 toneMapping( vec3 color ) { return "+H+"ToneMapping( color ); }"})("toneMapping",i.toneMapping),i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,(function(B,P){let H=(function(q){je._getMatrix(el,je.workingColorSpace,q);let Z=`mat3( ${el.elements.map(V=>V.toFixed(4))} )`;switch(je.getTransfer(q)){case Ga:return[Z,"LinearTransferOETF"];case Va:return[Z,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",q),[Z,"LinearTransferOETF"]}})(P);return[`vec4 ${B}( vec4 value ) {`,`	return ${H[1]}( vec4( ${H[0]} * value.rgb, value.a ) );`,"}"].join(`
`)})("linearToOutputTexel",i.outputColorSpace),(je.getLuminanceCoefficients(Ia),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Ia.x.toFixed(4)}, ${Ia.y.toFixed(4)}, ${Ia.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Br).join(`
`)),n=ln(n),n=il(n,i),n=rl(n,i),o=ln(o),o=il(o,i),o=rl(o,i),n=al(n),o=al(o),i.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",i.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let S=m+_+n,y=m+x+o,b=Qo(a,a.VERTEX_SHADER,S),R=Qo(a,a.FRAGMENT_SHADER,y);a.attachShader(p,b),a.attachShader(p,R),i.index0AttributeName===void 0?i.hasPositionAttribute===!0&&a.bindAttribLocation(p,0,"position"):a.bindAttribLocation(p,0,i.index0AttributeName),a.linkProgram(p);function w(B){if(e.debug.checkShaderErrors){let P=a.getProgramInfoLog(p)||"",H=a.getShaderInfoLog(b)||"",q=a.getShaderInfoLog(R)||"",Z=P.trim(),V=H.trim(),k=q.trim(),O=!0,Y=!0;if(a.getProgramParameter(p,a.LINK_STATUS)===!1)if(O=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,p,b,R);else{let fe=tl(a,b,"vertex"),ue=tl(a,R,"fragment");Re("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(p,a.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+Z+`
`+fe+`
`+ue)}else Z===""?(V===""||k==="")&&(Y=!1):Le("WebGLProgram: Program Info Log:",Z);Y&&(B.diagnostics={runnable:O,programLog:Z,vertexShader:{log:V,prefix:_},fragmentShader:{log:k,prefix:x}})}a.deleteShader(b),a.deleteShader(R),N=new Ua(a,p),D=(function(P,H){let q={},Z=P.getProgramParameter(H,P.ACTIVE_ATTRIBUTES);for(let V=0;V<Z;V++){let k=P.getActiveAttrib(H,V),O=k.name,Y=1;k.type===P.FLOAT_MAT2&&(Y=2),k.type===P.FLOAT_MAT3&&(Y=3),k.type===P.FLOAT_MAT4&&(Y=4),q[O]={type:k.type,location:P.getAttribLocation(H,O),locationSize:Y}}return q})(a,p)}let N;this.getUniforms=function(){return N===void 0&&w(this),N};let D;this.getAttributes=function(){return D===void 0&&w(this),D};let L=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=a.getProgramParameter(p,Qd)),L},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(p),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=ep++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=R,this}var up=0,cp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new dp(e),t.set(e,i)),i}},dp=class{constructor(e){this.id=up++,this.code=e,this.usedTimes=0}};function pp(e,t,i,r,a,s){let n=new cn,o=new cp,h=new Set,l=[],u=new Map,c=r.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return h.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,_,x,m,S,y){let b=m.fog,R=S.geometry,w=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?m.environment:null,N=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,D=t.get(p.envMap||w,N),L=d[p.type],B=r.precision;p.precision!==null&&(B=r.getMaxPrecision(p.precision))!==p.precision&&Le("WebGLProgram.getParameters:",p.precision,"not supported, using",B,"instead.");let P=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,H=P===void 0?0:P.length,q=0,Z,V,k,O;if(R.morphAttributes.position!==void 0&&(q=1),R.morphAttributes.normal!==void 0&&(q=2),R.morphAttributes.color!==void 0&&(q=3),L){let vt=si[L];Z=vt.vertexShader,V=vt.fragmentShader}else{Z=p.vertexShader,V=p.fragmentShader;let vt=o.getVertexShaderStage(p),St=o.getFragmentShaderStage(p);o.update(p,vt,St),k=vt.id,O=St.id}let Y=e.getRenderTarget(),fe=e.state.buffers.depth.getReversed(),ue=S.isInstancedMesh===!0,K=S.isBatchedMesh===!0,ee=!!p.map,ge=!!p.matcap,de=!!D,ae=de&&D.isPMREMTexture===!0,re=!!p.aoMap,Te=!!p.lightMap,Ee=!!p.bumpMap&&p.wireframe===!1,be=!!p.normalMap,ze=!!p.displacementMap,te=!!p.emissiveMap,W=!!p.metalnessMap,T=!!p.roughnessMap,G=p.anisotropy>0,g=p.clearcoat>0,v=p.diffuseRoughness>0,A=p.dispersion>0,z=p.retroreflectivity>0,U=p.iridescence>0,j=p.sheen>0,$=p.transmission>0,C=G&&!!p.anisotropyMap,E=g&&!!p.clearcoatMap,_e=g&&!!p.clearcoatNormalMap,ye=g&&!!p.clearcoatRoughnessMap,se=v&&!!p.diffuseRoughnessMap,ie=U&&!!p.iridescenceMap,He=U&&!!p.iridescenceThicknessMap,ce=j&&!!p.sheenColorMap,Me=j&&!!p.sheenRoughnessMap,Xe=!!p.specularMap,oe=!!p.specularColorMap,Ae=!!p.specularIntensityMap,Be=$&&!!p.transmissionMap,$e=$&&!!p.thicknessMap,Qe=!!p.gradientMap,gt=!!p.alphaMap,ut=p.alphaTest>0,ve=!!p.alphaHash,We=!!p.extensions,Pe=0;p.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let Tt=ae?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,yt={shaderID:L,shaderType:p.type,shaderName:p.name,vertexShader:Z,fragmentShader:V,defines:p.defines,customVertexShaderID:k,customFragmentShaderID:O,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:B,batching:K,batchingColor:K&&S._colorsTexture!==null,instancing:ue,instancingColor:ue&&S.instanceColor!==null,instancingMorph:ue&&S.morphTexture!==null,outputColorSpace:Y===null?e.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:ee,matcap:ge,envMap:de,envMapMode:de&&D.mapping,envMapPMREM:ae,envMapMaxLod:ae?Tt.length-1:null,envMapSize:ae?Tt[0].width:null,aoMap:re,lightMap:Te,bumpMap:Ee,normalMap:be,displacementMap:ze,emissiveMap:te,normalMapObjectSpace:be&&p.normalMapType===1,normalMapTangentSpace:be&&p.normalMapType===0,packedNormalMap:be&&p.normalMapType===0&&(function(vt){return vt===1030||vt===37490||vt===36285})(p.normalMap.format),metalnessMap:W,roughnessMap:T,anisotropy:G,anisotropyMap:C,clearcoat:g,clearcoatMap:E,clearcoatNormalMap:_e,clearcoatRoughnessMap:ye,diffuseRoughness:v,diffuseRoughnessMap:se,dispersion:A,retroreflection:z,iridescence:U,iridescenceMap:ie,iridescenceThicknessMap:He,sheen:j,sheenColorMap:ce,sheenRoughnessMap:Me,specularMap:Xe,specularColorMap:oe,specularIntensityMap:Ae,transmission:$,transmissionMap:Be,thicknessMap:$e,gradientMap:Qe,opaque:p.transparent===!1&&p.blending===1&&p.alphaToCoverage===!1,alphaMap:gt,alphaTest:ut,alphaHash:ve,combine:p.combine,mapUv:ee&&f(p.map.channel),aoMapUv:re&&f(p.aoMap.channel),lightMapUv:Te&&f(p.lightMap.channel),bumpMapUv:Ee&&f(p.bumpMap.channel),normalMapUv:be&&f(p.normalMap.channel),displacementMapUv:ze&&f(p.displacementMap.channel),emissiveMapUv:te&&f(p.emissiveMap.channel),metalnessMapUv:W&&f(p.metalnessMap.channel),roughnessMapUv:T&&f(p.roughnessMap.channel),anisotropyMapUv:C&&f(p.anisotropyMap.channel),clearcoatMapUv:E&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:_e&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:He&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:Me&&f(p.sheenRoughnessMap.channel),specularMapUv:Xe&&f(p.specularMap.channel),specularColorMapUv:oe&&f(p.specularColorMap.channel),specularIntensityMapUv:Ae&&f(p.specularIntensityMap.channel),transmissionMapUv:Be&&f(p.transmissionMap.channel),thicknessMapUv:$e&&f(p.thicknessMap.channel),alphaMapUv:gt&&f(p.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(be||G),vertexNormals:!!R.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!R.attributes.uv&&(ee||gt),fog:!!b,useFog:p.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||R.attributes.normal===void 0&&be===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:fe,skinning:S.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:q,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:y.filter(vt=>vt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&x.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:ee&&p.map.isVideoTexture===!0&&je.getTransfer(p.map.colorSpace)==="srgb",decodeVideoTextureEmissive:te&&p.emissiveMap.isVideoTexture===!0&&je.getTransfer(p.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===2,flipSided:p.side===1,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:We&&p.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&p.extensions.multiDraw===!0||K)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return yt.vertexUv1s=h.has(1),yt.vertexUv2s=h.has(2),yt.vertexUv3s=h.has(3),h.clear(),yt},getProgramCacheKey:function(p){let _=[];if(p.shaderID?_.push(p.shaderID):(_.push(p.customVertexShaderID),_.push(p.customFragmentShaderID)),p.defines!==void 0)for(let x in p.defines)_.push(x),_.push(p.defines[x]);return p.isRawShaderMaterial===!1&&((function(x,m){x.push(m.precision),x.push(m.outputColorSpace),x.push(m.envMapMode),x.push(m.envMapPMREM),x.push(m.envMapMaxLod),x.push(m.envMapSize),x.push(m.mapUv),x.push(m.alphaMapUv),x.push(m.lightMapUv),x.push(m.aoMapUv),x.push(m.bumpMapUv),x.push(m.normalMapUv),x.push(m.displacementMapUv),x.push(m.emissiveMapUv),x.push(m.metalnessMapUv),x.push(m.roughnessMapUv),x.push(m.anisotropyMapUv),x.push(m.clearcoatMapUv),x.push(m.clearcoatNormalMapUv),x.push(m.clearcoatRoughnessMapUv),x.push(m.diffuseRoughnessMapUv),x.push(m.iridescenceMapUv),x.push(m.iridescenceThicknessMapUv),x.push(m.sheenColorMapUv),x.push(m.sheenRoughnessMapUv),x.push(m.specularMapUv),x.push(m.specularColorMapUv),x.push(m.specularIntensityMapUv),x.push(m.transmissionMapUv),x.push(m.thicknessMapUv),x.push(m.combine),x.push(m.fogExp2),x.push(m.sizeAttenuation),x.push(m.morphTargetsCount),x.push(m.numSunLights),x.push(m.numDirLights),x.push(m.numPointLights),x.push(m.numSpotLights),x.push(m.numSpotLightMaps),x.push(m.numHemiLights),x.push(m.numRectAreaLights),x.push(m.numSunLightShadows),x.push(m.numDirLightShadows),x.push(m.numPointLightShadows),x.push(m.numSpotLightShadows),x.push(m.numSpotLightShadowsWithMaps),x.push(m.numLightProbeGrids),x.push(m.shadowMapType),x.push(m.toneMapping),x.push(m.numClippingPlanes),x.push(m.numClipIntersection),x.push(m.depthPacking)})(_,p),(function(x,m){n.disableAll(),m.instancing&&n.enable(0),m.instancingColor&&n.enable(1),m.instancingMorph&&n.enable(2),m.matcap&&n.enable(3),m.envMap&&n.enable(4),m.normalMapObjectSpace&&n.enable(5),m.normalMapTangentSpace&&n.enable(6),m.clearcoat&&n.enable(7),m.iridescence&&n.enable(8),m.alphaTest&&n.enable(9),m.vertexColors&&n.enable(10),m.vertexAlphas&&n.enable(11),m.vertexUv1s&&n.enable(12),m.vertexUv2s&&n.enable(13),m.vertexUv3s&&n.enable(14),m.vertexTangents&&n.enable(15),m.anisotropy&&n.enable(16),m.alphaHash&&n.enable(17),m.batching&&n.enable(18),m.dispersion&&n.enable(19),m.retroreflection&&n.enable(24),m.diffuseRoughness&&n.enable(25),m.batchingColor&&n.enable(20),m.gradientMap&&n.enable(21),m.packedNormalMap&&n.enable(22),m.vertexNormals&&n.enable(23),x.push(n.mask),n.disableAll(),m.fog&&n.enable(0),m.useFog&&n.enable(1),m.flatShading&&n.enable(2),m.logarithmicDepthBuffer&&n.enable(3),m.reversedDepthBuffer&&n.enable(4),m.skinning&&n.enable(5),m.morphTargets&&n.enable(6),m.morphNormals&&n.enable(7),m.morphColors&&n.enable(8),m.premultipliedAlpha&&n.enable(9),m.shadowMapEnabled&&n.enable(10),m.doubleSided&&n.enable(11),m.flipSided&&n.enable(12),m.useDepthPacking&&n.enable(13),m.dithering&&n.enable(14),m.transmission&&n.enable(15),m.sheen&&n.enable(16),m.opaque&&n.enable(17),m.pointsUvs&&n.enable(18),m.decodeVideoTexture&&n.enable(19),m.decodeVideoTextureEmissive&&n.enable(20),m.alphaToCoverage&&n.enable(21),m.numLightProbeGrids>0&&n.enable(22),m.hasPositionAttribute&&n.enable(23),x.push(n.mask)})(_,p)),_.push(p.customProgramCacheKey),_.join()},getUniforms:function(p){let _=d[p.type],x;if(_){let m=si[_];x=dc.clone(m.uniforms)}else x=p.uniforms;return x},acquireProgram:function(p,_){let x=u.get(_);return x===void 0?(x=new hp(e,_,p,a),l.push(x),u.set(_,x)):++x.usedTimes,x},releaseProgram:function(p){if(--p.usedTimes===0){let _=l.indexOf(p);l[_]=l[l.length-1],l.pop(),u.delete(p.cacheKey),p.destroy()}},releaseShaderCache:function(p){o.remove(p)},programs:l,dispose:function(){o.dispose()}}}function fp(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let i=e.get(t);return i===void 0&&(i={},e.set(t,i)),i},remove:function(t){e.delete(t)},update:function(t,i,r){e.get(t)[i]=r},dispose:function(){e=new WeakMap}}}function mp(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function nl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ol(){let e=[],t=0,i=[],r=[],a=[];function s(o){let h=0;return o.isInstancedMesh&&(h+=2),o.isSkinnedMesh&&(h+=1),h}function n(o,h,l,u,c,d){let f=e[t];return f===void 0?(f={id:o.id,object:o,geometry:h,material:l,materialVariant:s(o),groupOrder:u,renderOrder:o.renderOrder,z:c,group:d},e[t]=f):(f.id=o.id,f.object=o,f.geometry=h,f.material=l,f.materialVariant=s(o),f.groupOrder=u,f.renderOrder=o.renderOrder,f.z=c,f.group=d),t++,f}return{opaque:i,transmissive:r,transparent:a,init:function(){t=0,i.length=0,r.length=0,a.length=0},push:function(o,h,l,u,c,d,f){f.reversedDepth===!0&&(c=-c);let p=n(o,h,l,u,c,d);l.transmission>0?r.push(p):l.transparent===!0?a.push(p):i.push(p)},unshift:function(o,h,l,u,c,d){let f=n(o,h,l,u,c,d);l.transmission>0?r.unshift(f):l.transparent===!0?a.unshift(f):i.unshift(f)},finish:function(){for(let o=t,h=e.length;o<h;o++){let l=e[o];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(o,h){i.length>1&&i.sort(o||mp),r.length>1&&r.sort(h||nl),a.length>1&&a.sort(h||nl)}}}function gp(){let e=new WeakMap;return{get:function(t,i){let r=e.get(t),a;return r===void 0?(a=new ol,e.set(t,[a])):i>=r.length?(a=new ol,r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function vp(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new I,color:new qe};break;case"SpotLight":i={position:new I,direction:new I,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new I,color:new qe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new I,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":i={color:new qe,position:new I,halfWidth:new I,halfHeight:new I}}return e[t.id]=i,i}}}var _p=0;function xp(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function yp(e){let t=new vp,i=(function(){let o={};return{get:function(h){if(o[h.id]!==void 0)return o[h.id];let l;switch(h.type){case"SunLight":case"DirectionalLight":case"SpotLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":l={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3}}return o[h.id]=l,l}}})(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new I,s=new st,n=new st;return{setup:function(o){let h=0,l=0,u=0,c=0,d=0,f=0,p=0,_=0,x=0,m=0,S=0,y=0,b=0,R=0,w=0,N=0;o.sort(xp);for(let L=0,B=o.length;L<B;L++){let P=o[L],H=P.color,q=P.intensity,Z=P.distance,V=null;if(P.shadow&&P.shadow.map&&(V=P.shadow.map.texture.format===1030?P.shadow.map.texture:P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=H.r*q,l+=H.g*q,u+=H.b*q;else if(P.isSunLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,Y=i.get(P);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),r.sunShadow[d]=Y,r.sunShadowMap[d]=V;let fe=O.getViewportCount();for(let ue=0;ue<fe;ue++)r.sunShadowMatrix[f+ue]=O.getMatrix(ue),r.sunShadowCascade[f+ue]=O._cascadeData[ue];f+=fe,d++}r.sun[c]=k,c++}else if(P.isDirectionalLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,Y=i.get(P);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,r.directionalShadow[p]=Y,r.directionalShadowMap[p]=V,r.directionalShadowMatrix[p]=P.shadow.matrix,y++}r.directional[p]=k,p++}else if(P.isSpotLight){let k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(H).multiplyScalar(q),k.distance=Z,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,r.spot[x]=k;let O=P.shadow;if(P.map&&(r.spotLightMap[w]=P.map,w++,O.updateMatrices(P),P.castShadow&&N++),r.spotLightMatrix[x]=O.matrix,P.castShadow){let Y=i.get(P);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,r.spotShadow[x]=Y,r.spotShadowMap[x]=V,R++}x++}else if(P.isRectAreaLight){let k=t.get(P);k.color.copy(H).multiplyScalar(q),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),r.rectArea[m]=k,m++}else if(P.isPointLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let O=P.shadow,Y=i.get(P);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,Y.shadowCameraNear=O.camera.near,Y.shadowCameraFar=O.camera.far,r.pointShadow[_]=Y,r.pointShadowMap[_]=V,r.pointShadowMatrix[_]=P.shadow.matrix,b++}r.point[_]=k,_++}else if(P.isHemisphereLight){let k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(q),k.groundColor.copy(P.groundColor).multiplyScalar(q),r.hemi[S]=k,S++}}m>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=he.LTC_FLOAT_1,r.rectAreaLTC2=he.LTC_FLOAT_2):(r.rectAreaLTC1=he.LTC_HALF_1,r.rectAreaLTC2=he.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=l,r.ambient[2]=u;let D=r.hash;(D.sunLength!==c||D.directionalLength!==p||D.pointLength!==_||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==S||D.numSunShadows!==d||D.numDirectionalShadows!==y||D.numPointShadows!==b||D.numSpotShadows!==R||D.numSpotMaps!==w)&&(r.sun.length=c,r.directional.length=p,r.spot.length=x,r.rectArea.length=m,r.point.length=_,r.hemi.length=S,r.sunShadow.length=d,r.sunShadowMap.length=d,r.sunShadowMatrix.length=f,r.sunShadowCascade.length=f,r.directionalShadow.length=y,r.directionalShadowMap.length=y,r.directionalShadowMatrix.length=y,r.pointShadow.length=b,r.pointShadowMap.length=b,r.pointShadowMatrix.length=b,r.spotShadow.length=R,r.spotShadowMap.length=R,r.spotLightMatrix.length=R+w-N,r.spotLightMap.length=w,r.numSpotLightShadowsWithMaps=N,D.sunLength=c,D.directionalLength=p,D.pointLength=_,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=S,D.numSunShadows=d,D.numDirectionalShadows=y,D.numPointShadows=b,D.numSpotShadows=R,D.numSpotMaps=w,r.version=_p++)},setupView:function(o,h){let l=0,u=0,c=0,d=0,f=0,p=0,_=h.matrixWorldInverse;for(let x=0,m=o.length;x<m;x++){let S=o[x];if(S.isSunLight){let y=r.sun[l];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(_),l++}else if(S.isDirectionalLight){let y=r.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(_),u++}else if(S.isSpotLight){let y=r.spot[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(_),y.direction.setFromMatrixPosition(S.matrixWorld),a.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(_),d++}else if(S.isRectAreaLight){let y=r.rectArea[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(_),n.identity(),s.copy(S.matrixWorld),s.premultiply(_),n.extractRotation(s),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(n),y.halfHeight.applyMatrix4(n),f++}else if(S.isPointLight){let y=r.point[c];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(_),c++}else if(S.isHemisphereLight){let y=r.hemi[p];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(_),p++}}},state:r}}function ll(e){let t=new yp(e),i=[],r=[],a=[],s={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(n){s.camera=n,i.length=0,r.length=0,a.length=0},state:s,setupLights:function(){t.setup(i),a.sort((n,o)=>n.priority-o.priority||n.id-o.id)},setupLightsView:function(n){t.setupView(i,n)},pushLight:function(n){n.isLightProbeGrid?a.push(n):i.push(n)},pushShadow:function(n){r.push(n)}}}function Mp(e){let t=new WeakMap;return{get:function(i,r=0){let a=t.get(i),s;return a===void 0?(s=new ll(e),t.set(i,[s])):r>=a.length?(s=new ll(e),a.push(s)):s=a[r],s},dispose:function(){t=new WeakMap}}}var Sp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bp=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ep=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Tp=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],hl=new st,zr=new I,Xs=new I;function wp(e,t,i){let r=new Xr,a=new ne,s=new ne,n=new nt,o=new gc,h=new vc,l={},u=i.maxTextureSize,c={0:1,1:0,2:2},d=new Ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:Sp,fragmentShader:bp}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Pt;p.setAttribute("position",new Wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new li(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(w,N,D){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;this.type===2&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);let L=e.getRenderTarget(),B=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),H=e.state;H.setBlending(0),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let q=m!==this.type;q&&N.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(V=>V.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,V=w.length;Z<V;Z++){let k=w[Z],O=k.shadow;if(O===void 0){Le("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;a.copy(O.mapSize);let Y=O.getFrameExtents();a.multiply(Y),s.copy(O.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(s.x=Math.floor(u/Y.x),a.x=s.x*Y.x,O.mapSize.x=s.x),a.y>u&&(s.y=Math.floor(u/Y.y),a.y=s.y*Y.y,O.mapSize.y=s.y));let fe=e.state.buffers.depth.getReversed();if(O.camera._reversedDepth=fe,O.map===null||q===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===3){if(k.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new oi(a.x,a.y,{format:za,type:Ii,minFilter:Gt,magFilter:Gt,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new yr(a.x,a.y,Ya),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=qr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Et,O.map.depthTexture.magFilter=Et}else k.isPointLight?(O.map=new Mn(a.x),O.map.depthTexture=new Il(a.x,Xi)):(O.map=new oi(a.x,a.y),O.map.depthTexture=new yr(a.x,a.y,Xi)),O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=qr,this.type===1?(O.map.depthTexture.compareFunction=fe?518:515,O.map.depthTexture.minFilter=Gt,O.map.depthTexture.magFilter=Gt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Et,O.map.depthTexture.magFilter=Et);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==a.x||O.map.height!==a.y)&&O.map.setSize(a.x,a.y);let ue=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();k.isPointLight!==!0&&O.updateMatrices(k,D);let K=O.camera.layers.mask&4294967294?O.camera.layers:D.layers;for(let ee=0;ee<ue;ee++){let ge=O.getCamera(ee);if(k.isPointLight){let de=O.camera,ae=O.matrix,re=k.distance||de.far;re!==de.far&&(de.far=re,de.updateProjectionMatrix()),zr.setFromMatrixPosition(k.matrixWorld),de.position.copy(zr),Xs.copy(de.position),Xs.add(Ep[ee]),de.up.copy(Tp[ee]),de.lookAt(Xs),de.updateMatrixWorld(),ae.makeTranslation(-zr.x,-zr.y,-zr.z),hl.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),O._frustum.setFromProjectionMatrix(hl,de.coordinateSystem,de.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)e.setRenderTarget(O.map,ee),e.clear();else{ee===0&&(e.setRenderTarget(O.map),e.clear());let de=O.getViewport(ee);n.set(s.x*de.x,s.y*de.y,s.x*de.z,s.y*de.w),H.viewport(n)}r=O.getFrustum(ee),b(N,D,ge,k,K,this.type)}O.isPointLightShadow!==!0&&this.type===3&&S(O,D),O.needsUpdate=!1}m=this.type,x.needsUpdate=!1,e.setRenderTarget(L,B,P)};function S(w,N){let D=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new oi(a.x,a.y,{format:za,type:Ii}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(N,null,D,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(N,null,D,f,_,null)}function y(w,N,D,L){let B=null,P=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)B=P;else if(B=D.isPointLight===!0?h:o,e.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){let H=B.uuid,q=N.uuid,Z=l[H];Z===void 0&&(Z={},l[H]=Z);let V=Z[q];V===void 0&&(V=B.clone(),Z[q]=V,N.addEventListener("dispose",R)),B=V}if(B.visible=N.visible,B.wireframe=N.wireframe,L===3?B.side=N.shadowSide===null?N.side:N.shadowSide:B.side=N.shadowSide===null?c[N.side]:N.shadowSide,B.alphaMap=N.alphaMap,B.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,B.map=N.map,B.clipShadows=N.clipShadows,B.clippingPlanes=N.clippingPlanes,B.clipIntersection=N.clipIntersection,B.displacementMap=N.displacementMap,B.displacementScale=N.displacementScale,B.displacementBias=N.displacementBias,B.wireframeLinewidth=N.wireframeLinewidth,B.linewidth=N.linewidth,D.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let H=e.properties.get(B);H.light=D}return B}function b(w,N,D,L,B,P){if(w.visible===!1)return;if(w.layers.test(B)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===3)&&(!w.frustumCulled||w.intersectsFrustum(r))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);let q=t.update(w),Z=w.material;if(Array.isArray(Z)){let V=q.groups;for(let k=0,O=V.length;k<O;k++){let Y=V[k],fe=Z[Y.materialIndex];if(fe&&fe.visible){let ue=y(w,fe,L,P);w.onBeforeShadow(e,w,N,D,q,ue,Y),e.renderBufferDirect(D,null,q,ue,w,Y),w.onAfterShadow(e,w,N,D,q,ue,Y)}}}else if(Z.visible){let V=y(w,Z,L,P);w.onBeforeShadow(e,w,N,D,q,V,null),e.renderBufferDirect(D,null,q,V,w,null),w.onAfterShadow(e,w,N,D,q,V,null)}}let H=w.children;for(let q=0,Z=H.length;q<Z;q++)b(H[q],N,D,L,B,P)}function R(w){w.target.removeEventListener("dispose",R);for(let N in l){let D=l[N],L=w.target.uuid;L in D&&(D[L].dispose(),delete D[L])}}}function Ap(e,t){let i=new function(){let T=!1,G=new nt,g=null,v=new nt(0,0,0,0);return{setMask:function(A){g!==A&&!T&&(e.colorMask(A,A,A,A),g=A)},setLocked:function(A){T=A},setClear:function(A,z,U,j,$){$===!0&&(A*=j,z*=j,U*=j),G.set(A,z,U,j),v.equals(G)===!1&&(e.clearColor(A,z,U,j),v.copy(G))},reset:function(){T=!1,g=null,v.set(-1,0,0,0)}}},r=new function(){let T=!1,G=!1,g=null,v=null,A=null;return{setReversed:function(z){if(G!==z){let U=t.get("EXT_clip_control");z?U.clipControlEXT(U.LOWER_LEFT_EXT,U.ZERO_TO_ONE_EXT):U.clipControlEXT(U.LOWER_LEFT_EXT,U.NEGATIVE_ONE_TO_ONE_EXT),G=z;let j=A;A=null,this.setClear(j)}},getReversed:function(){return G},setTest:function(z){z?ae(e.DEPTH_TEST):re(e.DEPTH_TEST)},setMask:function(z){g!==z&&!T&&(e.depthMask(z),g=z)},setFunc:function(z){if(G&&(z=Mu[z]),v!==z){switch(z){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}v=z}},setLocked:function(z){T=z},setClear:function(z){A!==z&&(A=z,G&&(z=1-z),e.clearDepth(z))},reset:function(){T=!1,g=null,v=null,A=null,G=!1}}},a=new function(){let T=!1,G=null,g=null,v=null,A=null,z=null,U=null,j=null,$=null;return{setTest:function(C){T||(C?ae(e.STENCIL_TEST):re(e.STENCIL_TEST))},setMask:function(C){G!==C&&!T&&(e.stencilMask(C),G=C)},setFunc:function(C,E,_e){(g!==C||v!==E||A!==_e)&&(e.stencilFunc(C,E,_e),g=C,v=E,A=_e)},setOp:function(C,E,_e){(z!==C||U!==E||j!==_e)&&(e.stencilOp(C,E,_e),z=C,U=E,j=_e)},setLocked:function(C){T=C},setClear:function(C){$!==C&&(e.clearStencil(C),$=C)},reset:function(){T=!1,G=null,g=null,v=null,A=null,z=null,U=null,j=null,$=null}}},s={},n=new WeakMap,o={},h={},l={},u=new WeakMap,c=[],d=null,f=!1,p=null,_=null,x=null,m=null,S=null,y=null,b=null,R=new qe(0,0,0),w=0,N=!1,D=null,L=null,B=null,P=null,H=null,q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,V=0,k=e.getParameter(e.VERSION);k.indexOf("WebGL")===-1?k.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),Z=V>=2):(V=parseFloat(/^WebGL (\d)/.exec(k)[1]),Z=V>=1);let O=null,Y={},fe=e.getParameter(e.SCISSOR_BOX),ue=e.getParameter(e.VIEWPORT),K=new nt().fromArray(fe),ee=new nt().fromArray(ue);function ge(T,G,g,v){let A=new Uint8Array(4),z=e.createTexture();e.bindTexture(T,z),e.texParameteri(T,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(T,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let U=0;U<g;U++)T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY?e.texImage3D(G,0,e.RGBA,1,1,v,0,e.RGBA,e.UNSIGNED_BYTE,A):e.texImage2D(G+U,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,A);return z}let de={};de[e.TEXTURE_2D]=ge(e.TEXTURE_2D,e.TEXTURE_2D,1),de[e.TEXTURE_CUBE_MAP]=ge(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[e.TEXTURE_2D_ARRAY]=ge(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),de[e.TEXTURE_3D]=ge(e.TEXTURE_3D,e.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ze(!1),te(1),ae(e.CULL_FACE),be(0);function ae(T){o[T]!==!0&&(e.enable(T),o[T]=!0)}function re(T){o[T]!==!1&&(e.disable(T),o[T]=!1)}let Te={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};Te[103]=e.MIN,Te[104]=e.MAX;let Ee={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function be(T,G,g,v,A,z,U,j,$,C){if(T===0)f===!0&&(re(e.BLEND),f=!1);else if(f===!1&&(ae(e.BLEND),f=!0),T!==5){if(T!==p||C!==N){if((_!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,S=100),C)switch(T){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Re("WebGLState: Invalid blending: ",T)}else switch(T){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:Re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Re("WebGLState: Invalid blending: ",T)}x=null,m=null,y=null,b=null,R.set(0,0,0),w=0,p=T,N=C}}else A||=G,z||=g,U||=v,(G!==_||A!==S)&&(e.blendEquationSeparate(Te[G],Te[A]),_=G,S=A),(g!==x||v!==m||z!==y||U!==b)&&(e.blendFuncSeparate(Ee[g],Ee[v],Ee[z],Ee[U]),x=g,m=v,y=z,b=U),(j.equals(R)===!1||$!==w)&&(e.blendColor(j.r,j.g,j.b,$),R.copy(j),w=$),p=T,N=!1}function ze(T){D!==T&&(T?e.frontFace(e.CW):e.frontFace(e.CCW),D=T)}function te(T){T===0?re(e.CULL_FACE):(ae(e.CULL_FACE),T!==L&&(T===1?e.cullFace(e.BACK):T===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),L=T}function W(T,G,g){T?(ae(e.POLYGON_OFFSET_FILL),(P!==G||H!==g)&&(P=G,H=g,r.getReversed()&&(G=-G,g=-g),e.polygonOffset(G,g))):re(e.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:r,stencil:a},enable:ae,disable:re,bindFramebuffer:function(T,G){return T===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===G&&l[e.READ_FRAMEBUFFER]===G?!1:(e.bindFramebuffer(e.FRAMEBUFFER,G),l[e.DRAW_FRAMEBUFFER]=G,l[e.READ_FRAMEBUFFER]=G,!0):l[T]!==G&&(e.bindFramebuffer(T,G),l[T]=G,!0)},getBoundFramebuffer:function(T){return T===e.FRAMEBUFFER&&(T=e.DRAW_FRAMEBUFFER),l[T]||null},drawBuffers:function(T,G){let g=c,v=!1;if(T){(g=u.get(G))===void 0&&(g=[],u.set(G,g));let A=T.textures;if(g.length!==A.length||g[0]!==e.COLOR_ATTACHMENT0){for(let z=0,U=A.length;z<U;z++)g[z]=e.COLOR_ATTACHMENT0+z;g.length=A.length,v=!0}}else g[0]!==e.BACK&&(g[0]=e.BACK,v=!0);v&&e.drawBuffers(g)},useProgram:function(T){return d!==T&&(e.useProgram(T),d=T,!0)},setBlending:be,setMaterial:function(T,G){T.side===2?re(e.CULL_FACE):ae(e.CULL_FACE);let g=T.side===1;G&&(g=!g),ze(g),T.blending===1&&T.transparent===!1?be(0):be(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),r.setFunc(T.depthFunc),r.setTest(T.depthTest),r.setMask(T.depthWrite),i.setMask(T.colorWrite);let v=T.stencilWrite;a.setTest(v),v&&(a.setMask(T.stencilWriteMask),a.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),a.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),W(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):re(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ze,setCullFace:te,setLineWidth:function(T){T!==B&&(Z&&e.lineWidth(T),B=T)},setPolygonOffset:W,setScissorTest:function(T){T?ae(e.SCISSOR_TEST):re(e.SCISSOR_TEST)},activeTexture:function(T){T===void 0&&(T=e.TEXTURE0+q-1),O!==T&&(e.activeTexture(T),O=T)},bindTexture:function(T,G,g){g===void 0&&(g=O===null?e.TEXTURE0+q-1:O);let v=Y[g];v===void 0&&(v={type:void 0,texture:void 0},Y[g]=v),(v.type!==T||v.texture!==G)&&(O!==g&&(e.activeTexture(g),O=g),e.bindTexture(T,G||de[T]),v.type=T,v.texture=G)},unbindTexture:function(){let T=Y[O];T!==void 0&&T.type!==void 0&&(e.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(T){Re("WebGLState:",T)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(T){Re("WebGLState:",T)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(T){Re("WebGLState:",T)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(T){Re("WebGLState:",T)}},pixelStorei:function(T,G){h[T]!==G&&(e.pixelStorei(T,G),h[T]=G)},getParameter:function(T){return h[T]===void 0?e.getParameter(T):h[T]},updateUBOMapping:function(T,G){let g=n.get(G);g===void 0&&(g=new WeakMap,n.set(G,g));let v=g.get(T);v===void 0&&(v=e.getUniformBlockIndex(G,T.name),e.uniformBlockBinding(G,v,v),g.set(T,v))},uniformBlockBinding:function(T,G,g){let v=n.get(G).get(T);s[v]!==g&&(e.bindBufferBase(e.UNIFORM_BUFFER,v,g),s[v]=g)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(T){Re("WebGLState:",T)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(T){Re("WebGLState:",T)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(T){Re("WebGLState:",T)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(T){Re("WebGLState:",T)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(T){Re("WebGLState:",T)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(T){Re("WebGLState:",T)}},scissor:function(T){K.equals(T)===!1&&(e.scissor(T.x,T.y,T.z,T.w),K.copy(T))},viewport:function(T){ee.equals(T)===!1&&(e.viewport(T.x,T.y,T.z,T.w),ee.copy(T))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),o={},h={},O=null,Y={},l={},s={},u=new WeakMap,c=[],d=null,f=!1,p=null,_=null,x=null,m=null,S=null,y=null,b=null,R=new qe(0,0,0),w=0,N=!1,D=null,L=null,B=null,P=null,H=null,K.set(0,0,e.canvas.width,e.canvas.height),ee.set(0,0,e.canvas.width,e.canvas.height),i.reset(),r.reset(),a.reset()}}}function Rp(e,t,i,r,a,s,n){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ne,u=new WeakMap,c=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(g=>p.delete(g)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(g,v){return x?new OffscreenCanvas(g,v):Ha("canvas")}function S(g,v,A){let z=1,U=G(g);if((U.width>A||U.height>A)&&(z=A/Math.max(U.width,U.height)),z<1){if(typeof HTMLImageElement<"u"&&g instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&g instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&g instanceof ImageBitmap||typeof VideoFrame<"u"&&g instanceof VideoFrame){let j=Math.floor(z*U.width),$=Math.floor(z*U.height);d===void 0&&(d=m(j,$));let C=v?m(j,$):d;return C.width=j,C.height=$,C.getContext("2d").drawImage(g,0,0,j,$),Le("WebGLRenderer: Texture has been resized from ("+U.width+"x"+U.height+") to ("+j+"x"+$+")."),C}return"data"in g&&Le("WebGLRenderer: Image in DataTexture is too big ("+U.width+"x"+U.height+")."),g}return g}function y(g){return g.type===1015&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:g.generateMipmaps}function b(g){e.generateMipmap(g)}function R(g){return g.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:g.isWebGL3DRenderTarget?e.TEXTURE_3D:g.isWebGLArrayRenderTarget||g.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(g,v,A,z,U,j=!1){if(g!==null){if(e[g]!==void 0)return e[g];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+g+"'")}let $;z&&(($=t.get("EXT_texture_norm16"))||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let C=v;if(v===e.RED&&(A===e.FLOAT&&(C=e.R32F),A===e.HALF_FLOAT&&(C=e.R16F),A===e.UNSIGNED_BYTE&&(C=e.R8),A===e.UNSIGNED_SHORT&&$&&(C=$.R16_EXT),A===e.SHORT&&$&&(C=$.R16_SNORM_EXT)),v===e.RED_INTEGER&&(A===e.UNSIGNED_BYTE&&(C=e.R8UI),A===e.UNSIGNED_SHORT&&(C=e.R16UI),A===e.UNSIGNED_INT&&(C=e.R32UI),A===e.BYTE&&(C=e.R8I),A===e.SHORT&&(C=e.R16I),A===e.INT&&(C=e.R32I)),v===e.RG&&(A===e.FLOAT&&(C=e.RG32F),A===e.HALF_FLOAT&&(C=e.RG16F),A===e.UNSIGNED_BYTE&&(C=e.RG8),A===e.UNSIGNED_SHORT&&$&&(C=$.RG16_EXT),A===e.SHORT&&$&&(C=$.RG16_SNORM_EXT)),v===e.RG_INTEGER&&(A===e.UNSIGNED_BYTE&&(C=e.RG8UI),A===e.UNSIGNED_SHORT&&(C=e.RG16UI),A===e.UNSIGNED_INT&&(C=e.RG32UI),A===e.BYTE&&(C=e.RG8I),A===e.SHORT&&(C=e.RG16I),A===e.INT&&(C=e.RG32I)),v===e.RGB_INTEGER&&(A===e.UNSIGNED_BYTE&&(C=e.RGB8UI),A===e.UNSIGNED_SHORT&&(C=e.RGB16UI),A===e.UNSIGNED_INT&&(C=e.RGB32UI),A===e.BYTE&&(C=e.RGB8I),A===e.SHORT&&(C=e.RGB16I),A===e.INT&&(C=e.RGB32I)),v===e.RGBA_INTEGER&&(A===e.UNSIGNED_BYTE&&(C=e.RGBA8UI),A===e.UNSIGNED_SHORT&&(C=e.RGBA16UI),A===e.UNSIGNED_INT&&(C=e.RGBA32UI),A===e.BYTE&&(C=e.RGBA8I),A===e.SHORT&&(C=e.RGBA16I),A===e.INT&&(C=e.RGBA32I)),v===e.RGB&&(A===e.UNSIGNED_SHORT&&$&&(C=$.RGB16_EXT),A===e.SHORT&&$&&(C=$.RGB16_SNORM_EXT),A===e.UNSIGNED_INT_5_9_9_9_REV&&(C=e.RGB9_E5),A===e.UNSIGNED_INT_10F_11F_11F_REV&&(C=e.R11F_G11F_B10F)),v===e.RGBA){let E=j?Ga:je.getTransfer(U);A===e.FLOAT&&(C=e.RGBA32F),A===e.HALF_FLOAT&&(C=e.RGBA16F),A===e.UNSIGNED_BYTE&&(C=E==="srgb"?e.SRGB8_ALPHA8:e.RGBA8),A===e.UNSIGNED_SHORT&&$&&(C=$.RGBA16_EXT),A===e.SHORT&&$&&(C=$.RGBA16_SNORM_EXT),A===e.UNSIGNED_SHORT_4_4_4_4&&(C=e.RGBA4),A===e.UNSIGNED_SHORT_5_5_5_1&&(C=e.RGB5_A1)}return(C===e.R16F||C===e.R32F||C===e.RG16F||C===e.RG32F||C===e.RGBA16F||C===e.RGBA32F)&&t.get("EXT_color_buffer_float"),C}function N(g,v){let A;return g?v===null||v===1014||v===1020?A=e.DEPTH24_STENCIL8:v===1015?A=e.DEPTH32F_STENCIL8:v===1012&&(A=e.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===1014||v===1020?A=e.DEPTH_COMPONENT24:v===1015?A=e.DEPTH_COMPONENT32F:v===1012&&(A=e.DEPTH_COMPONENT16),A}function D(g,v){return y(g)===!0||g.isFramebufferTexture&&g.minFilter!==1003&&g.minFilter!==1006?Math.log2(Math.max(v.width,v.height))+1:g.mipmaps.length>0?g.mipmaps.length:g.isCompressedTexture&&Array.isArray(g.image)?v.mipmaps.length:1}function L(g){let v=new WeakRef(g);r.get(g).__ref=v,p.add(v),_.register(g,v,v)}function B(g){let v=r.get(g).__ref;v!==void 0&&(p.delete(v),_.unregister(v))}function P(g){q(g.target)}function H(g){Z(g.target)}function q(g){g.removeEventListener("dispose",P),B(g),(function(v){let A=r.get(v);if(A.__webglInit===void 0)return;let z=v.source,U=f.get(z);if(U){let j=U[A.__cacheKey];j.usedTimes--,j.usedTimes===0&&V(v),Object.keys(U).length===0&&f.delete(z)}r.remove(v)})(g),g.isVideoTexture&&u.delete(g),g.isHTMLTexture&&c.delete(g)}function Z(g){g.removeEventListener("dispose",H),B(g),(function(v){let A=r.get(v);A.__depthDisposeCallback&&A.__depthDisposeCallback();let z=v.depthTexture;if(z&&z.renderTarget===v&&q(z),v.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let $=0;$<A.__webglFramebuffer[j].length;$++)e.deleteFramebuffer(A.__webglFramebuffer[j][$]);else e.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)e.deleteFramebuffer(A.__webglFramebuffer[j]);else e.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&e.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&e.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let U=v.textures;for(let j=0,$=U.length;j<$;j++){let C=r.get(U[j]);C.__webglTexture&&(e.deleteTexture(C.__webglTexture),n.memory.textures--),r.remove(U[j])}r.remove(v)})(g)}function V(g){let v=r.get(g);e.deleteTexture(v.__webglTexture);let A=g.source,z=f.get(A);delete z[v.__cacheKey],n.memory.textures--}let k=0;function O(g,v){let A=r.get(g);if(g.isVideoTexture&&(function(z){let U=n.render.frame;u.get(z)!==U&&(u.set(z,U),z.update())})(g),g.isRenderTargetTexture===!1&&g.isExternalTexture!==!0&&g.version>0&&A.__version!==g.version){let z=g.image;if(z===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(A,g,v);return}}else g.isExternalTexture&&(A.__webglTexture=g.sourceTexture?g.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,A.__webglTexture,e.TEXTURE0+v)}function Y(g,v){let A=r.get(g);g.version>0&&A.__version!==g.version?(function(z,U,j){if(U.image.length!==6)return;let $=ge(z,U),C=U.source;i.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+j);let E=r.get(C);if(C.version!==E.__version||$===!0){i.activeTexture(e.TEXTURE0+j);let _e=je.getPrimaries(je.workingColorSpace),ye=U.colorSpace===""?null:je.getPrimaries(U.colorSpace),se=U.colorSpace===""||_e===ye?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ie=U.isCompressedTexture||U.image[0].isCompressedTexture,He=U.image[0]&&U.image[0].isDataTexture,ce=[];for(let ve=0;ve<6;ve++)!ie&&!He?ce[ve]=S(U.image[ve],!0,a.maxCubemapSize):ce[ve]=He?U.image[ve].image:U.image[ve],ce[ve]=T(U,ce[ve]);let Me=ce[0],Xe=s.convert(U.format,U.colorSpace),oe=s.convert(U.type),Ae=w(U.internalFormat,Xe,oe,U.normalized,U.colorSpace),Be=U.isVideoTexture!==!0,$e=E.__version===void 0||$===!0,Qe=C.dataReady,gt=D(U,Me),ut;if(ee(e.TEXTURE_CUBE_MAP,U),U.isDepthTexture){if(Ae=N(U.format===Ba,U.type),$e)if(Be)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ae,Me.width,Me.height);else for(let ve=0;ve<6;ve++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ae,Me.width,Me.height,0,Xe,oe,null)}else if(ie){Be&&$e&&i.texStorage2D(e.TEXTURE_CUBE_MAP,gt,Ae,Me.width,Me.height);for(let ve=0;ve<6;ve++){ut=ce[ve].mipmaps;for(let We=0;We<ut.length;We++){let Pe=ut[We];U.format===1023?Be?Qe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We,0,0,Pe.width,Pe.height,Xe,oe,Pe.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We,Ae,Pe.width,Pe.height,0,Xe,oe,Pe.data):Xe===null?Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?Qe&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We,0,0,Pe.width,Pe.height,Xe,Pe.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We,Ae,Pe.width,Pe.height,0,Pe.data)}}}else{if(ut=U.mipmaps,Be&&$e){ut.length>0&&gt++;let ve=G(ce[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,gt,Ae,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(He){Be?Qe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ce[ve].width,ce[ve].height,Xe,oe,ce[ve].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ae,ce[ve].width,ce[ve].height,0,Xe,oe,ce[ve].data);for(let We=0;We<ut.length;We++){let Pe=ut[We].image[ve].image;Be?Qe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We+1,0,0,Pe.width,Pe.height,Xe,oe,Pe.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We+1,Ae,Pe.width,Pe.height,0,Xe,oe,Pe.data)}}else{Be?Qe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Xe,oe,ce[ve]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ae,Xe,oe,ce[ve]);for(let We=0;We<ut.length;We++){let Pe=ut[We];Be?Qe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We+1,0,0,Xe,oe,Pe.image[ve]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,We+1,Ae,Xe,oe,Pe.image[ve])}}}y(U)&&U.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),E.__version=C.version,U.onUpdate&&U.onUpdate(U)}z.__version=U.version})(A,g,v):i.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+v)}let fe={[Ks]:e.REPEAT,[vi]:e.CLAMP_TO_EDGE,[Js]:e.MIRRORED_REPEAT},ue={[Et]:e.NEAREST,[qn]:e.NEAREST_MIPMAP_NEAREST,[Ah]:e.NEAREST_MIPMAP_LINEAR,[Gt]:e.LINEAR,[Rh]:e.LINEAR_MIPMAP_NEAREST,[ja]:e.LINEAR_MIPMAP_LINEAR},K={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ee(g,v){let A=v.magFilter,z=v.minFilter;if(v.type===1015&&v.format!==1026&&v.format!==1027&&t.has("OES_texture_float_linear")===!1&&((A!==1003||z!==1003&&z!==1004)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),A=Et,z=z!==1003&&z!==1006&&v.mipmaps.length>0?qn:Et),e.texParameteri(g,e.TEXTURE_WRAP_S,fe[v.wrapS]),e.texParameteri(g,e.TEXTURE_WRAP_T,fe[v.wrapT]),(g===e.TEXTURE_3D||g===e.TEXTURE_2D_ARRAY)&&e.texParameteri(g,e.TEXTURE_WRAP_R,fe[v.wrapR]),e.texParameteri(g,e.TEXTURE_MAG_FILTER,ue[A]),e.texParameteri(g,e.TEXTURE_MIN_FILTER,ue[z]),v.compareFunction&&(e.texParameteri(g,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(g,e.TEXTURE_COMPARE_FUNC,K[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===1003||v.minFilter!==1005&&v.minFilter!==1008||v.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||r.get(v).__currentAnisotropy){let U=t.get("EXT_texture_filter_anisotropic");e.texParameterf(g,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,a.getMaxAnisotropy())),r.get(v).__currentAnisotropy=v.anisotropy}}}function ge(g,v){let A=!1;g.__webglInit===void 0&&(g.__webglInit=!0,v.addEventListener("dispose",P),L(v));let z=v.source,U=f.get(z);U===void 0&&(U={},f.set(z,U));let j=(function($){let C=[];return C.push($.wrapS),C.push($.wrapT),C.push($.wrapR||0),C.push($.magFilter),C.push($.minFilter),C.push($.anisotropy),C.push($.internalFormat),C.push($.format),C.push($.type),C.push($.generateMipmaps),C.push($.mipmapsAutoUpdate),C.push($.premultiplyAlpha),C.push($.flipY),C.push($.unpackAlignment),C.push($.colorSpace),C.join()})(v);if(j!==g.__cacheKey){U[j]===void 0&&(U[j]={texture:e.createTexture(),usedTimes:0},n.memory.textures++,A=!0),U[j].usedTimes++;let $=U[g.__cacheKey];$!==void 0&&(U[g.__cacheKey].usedTimes--,$.usedTimes===0&&V(v)),g.__cacheKey=j,g.__webglTexture=U[j].texture}return A}function de(g,v,A){return Math.floor(Math.floor(g/A)/v)}function ae(g,v,A){let z=e.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(z=e.TEXTURE_2D_ARRAY),v.isData3DTexture&&(z=e.TEXTURE_3D);let U=ge(g,v),j=v.source;i.bindTexture(z,g.__webglTexture,e.TEXTURE0+A);let $=r.get(j);if(j.version!==$.__version||U===!0){if(i.activeTexture(e.TEXTURE0+A),!(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)){let oe=je.getPrimaries(je.workingColorSpace),Ae=v.colorSpace===""?null:je.getPrimaries(v.colorSpace),Be=v.colorSpace===""||oe===Ae?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}i.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment);let C=S(v.image,!1,a.maxTextureSize);C=T(v,C);let E=s.convert(v.format,v.colorSpace),_e=s.convert(v.type),ye=w(v.internalFormat,E,_e,v.normalized,v.colorSpace,v.isVideoTexture);ee(z,v);let se,ie=v.mipmaps,He=v.isVideoTexture!==!0,ce=$.__version===void 0||U===!0,Me=j.dataReady,Xe=D(v,C);if(v.isDepthTexture)ye=N(v.format===Ba,v.type),ce&&(He?i.texStorage2D(e.TEXTURE_2D,1,ye,C.width,C.height):i.texImage2D(e.TEXTURE_2D,0,ye,C.width,C.height,0,E,_e,null));else if(v.isDataTexture)if(ie.length>0){He&&ce&&i.texStorage2D(e.TEXTURE_2D,Xe,ye,ie[0].width,ie[0].height);for(let oe=0,Ae=ie.length;oe<Ae;oe++)se=ie[oe],He?Me&&i.texSubImage2D(e.TEXTURE_2D,oe,0,0,se.width,se.height,E,_e,se.data):i.texImage2D(e.TEXTURE_2D,oe,ye,se.width,se.height,0,E,_e,se.data);v.generateMipmaps=!1}else He?(ce&&i.texStorage2D(e.TEXTURE_2D,Xe,ye,C.width,C.height),Me&&(function(oe,Ae,Be,$e){let Qe=oe.updateRanges;if(Qe.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,Ae.width,Ae.height,Be,$e,Ae.data);else{Qe.sort((Pe,Tt)=>Pe.start-Tt.start);let gt=0;for(let Pe=1;Pe<Qe.length;Pe++){let Tt=Qe[gt],yt=Qe[Pe],vt=Tt.start+Tt.count,St=de(yt.start,Ae.width,4),Lt=de(Tt.start,Ae.width,4);yt.start<=vt+1&&St===Lt&&de(yt.start+yt.count-1,Ae.width,4)===St?Tt.count=Math.max(Tt.count,yt.start+yt.count-Tt.start):(++gt,Qe[gt]=yt)}Qe.length=gt+1;let ut=i.getParameter(e.UNPACK_ROW_LENGTH),ve=i.getParameter(e.UNPACK_SKIP_PIXELS),We=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,Ae.width);for(let Pe=0,Tt=Qe.length;Pe<Tt;Pe++){let yt=Qe[Pe],vt=Math.floor(yt.start/4),St=Math.ceil(yt.count/4),Lt=vt%Ae.width,Di=Math.floor(vt/Ae.width),$r=St;i.pixelStorei(e.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(e.UNPACK_SKIP_ROWS,Di),i.texSubImage2D(e.TEXTURE_2D,0,Lt,Di,$r,1,Be,$e,Ae.data)}oe.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,ut),i.pixelStorei(e.UNPACK_SKIP_PIXELS,ve),i.pixelStorei(e.UNPACK_SKIP_ROWS,We)}})(v,C,E,_e)):i.texImage2D(e.TEXTURE_2D,0,ye,C.width,C.height,0,E,_e,C.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){He&&ce&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Xe,ye,ie[0].width,ie[0].height,C.depth);for(let oe=0,Ae=ie.length;oe<Ae;oe++)if(se=ie[oe],v.format!==1023)if(E!==null)if(He){if(Me)if(v.layerUpdates.size>0){let Be=zo(se.width,se.height,v.format,v.type);for(let $e of v.layerUpdates){let Qe=se.data.subarray($e*Be/se.data.BYTES_PER_ELEMENT,($e+1)*Be/se.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,$e,se.width,se.height,1,E,Qe)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,se.width,se.height,C.depth,E,se.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,oe,ye,se.width,se.height,C.depth,0,se.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?Me&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,oe,0,0,0,se.width,se.height,C.depth,E,_e,se.data):i.texImage3D(e.TEXTURE_2D_ARRAY,oe,ye,se.width,se.height,C.depth,0,E,_e,se.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{He&&ce&&i.texStorage2D(e.TEXTURE_2D,Xe,ye,ie[0].width,ie[0].height);for(let oe=0,Ae=ie.length;oe<Ae;oe++)se=ie[oe],v.format===1023?He?Me&&i.texSubImage2D(e.TEXTURE_2D,oe,0,0,se.width,se.height,E,_e,se.data):i.texImage2D(e.TEXTURE_2D,oe,ye,se.width,se.height,0,E,_e,se.data):E===null?Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?Me&&i.compressedTexSubImage2D(e.TEXTURE_2D,oe,0,0,se.width,se.height,E,se.data):i.compressedTexImage2D(e.TEXTURE_2D,oe,ye,se.width,se.height,0,se.data)}else if(v.isDataArrayTexture)if(He){if(ce&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Xe,ye,C.width,C.height,C.depth),Me)if(v.layerUpdates.size>0){let oe=zo(C.width,C.height,v.format,v.type);for(let Ae of v.layerUpdates){let Be=C.data.subarray(Ae*oe/C.data.BYTES_PER_ELEMENT,(Ae+1)*oe/C.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ae,C.width,C.height,1,E,_e,Be)}v.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,E,_e,C.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,ye,C.width,C.height,C.depth,0,E,_e,C.data);else if(v.isData3DTexture)He?(ce&&i.texStorage3D(e.TEXTURE_3D,Xe,ye,C.width,C.height,C.depth),Me&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,E,_e,C.data)):i.texImage3D(e.TEXTURE_3D,0,ye,C.width,C.height,C.depth,0,E,_e,C.data);else if(v.isFramebufferTexture){if(ce)if(He)i.texStorage2D(e.TEXTURE_2D,Xe,ye,C.width,C.height);else{let oe=C.width,Ae=C.height;for(let Be=0;Be<Xe;Be++)i.texImage2D(e.TEXTURE_2D,Be,ye,oe,Ae,0,E,_e,null),oe>>=1,Ae>>=1}}else if(v.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let oe=e.canvas,Ae;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),C.hasAttribute("drawable")||C.setAttribute("drawable",""),C.parentNode!==oe){oe.appendChild(C),c.add(v),oe.onpaint=Qe=>{let gt=Qe.changedElements;for(let ut of c)gt.includes(ut.image)&&(ut.needsUpdate=!0)},oe.requestPaint();return}try{Ae=oe.getElementImageDefaultSize(C)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;oe.requestPaint();return}let Be=Math.ceil(Ae.width),$e=Math.ceil(Ae.height);if(Be===0||$e===0)return;(ce||g.__width!==Be||g.__height!==$e)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Be,$e,0,e.RGBA,e.UNSIGNED_BYTE,null),g.__width=Be,g.__height=$e),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,C,{width:Be,height:$e}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ie.length>0){if(He&&ce){let oe=G(ie[0]);i.texStorage2D(e.TEXTURE_2D,Xe,ye,oe.width,oe.height)}for(let oe=0,Ae=ie.length;oe<Ae;oe++)se=ie[oe],He?Me&&i.texSubImage2D(e.TEXTURE_2D,oe,0,0,E,_e,se):i.texImage2D(e.TEXTURE_2D,oe,ye,E,_e,se);v.generateMipmaps=!1}else if(He){if(ce){let oe=G(C);i.texStorage2D(e.TEXTURE_2D,Xe,ye,oe.width,oe.height)}Me&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,E,_e,C)}else i.texImage2D(e.TEXTURE_2D,0,ye,E,_e,C);y(v)&&v.mipmapsAutoUpdate===!0&&b(z),$.__version=j.version,v.onUpdate&&v.onUpdate(v)}g.__version=v.version}function re(g,v,A,z,U,j){let $=s.convert(A.format,A.colorSpace),C=s.convert(A.type),E=w(A.internalFormat,$,C,A.normalized,A.colorSpace),_e=r.get(v),ye=r.get(A);if(ye.__renderTarget=v,!_e.__hasExternalTextures){let se=Math.max(1,v.width>>j),ie=Math.max(1,v.height>>j);U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?i.texImage3D(U,j,E,se,ie,v.depth,0,$,C,null):i.texImage2D(U,j,E,se,ie,0,$,C,null)}i.bindFramebuffer(e.FRAMEBUFFER,g),W(v)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,z,U,ye.__webglTexture,0,te(v)):(U===e.TEXTURE_2D||U>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&U<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,z,U,ye.__webglTexture,j),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Te(g,v,A){if(e.bindRenderbuffer(e.RENDERBUFFER,g),v.depthBuffer){let z=v.depthTexture,U=z&&z.isDepthTexture?z.type:null,j=N(v.stencilBuffer,U),$=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;W(v)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,te(v),j,v.width,v.height):A?e.renderbufferStorageMultisample(e.RENDERBUFFER,te(v),j,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,j,v.width,v.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,g)}else{let z=v.textures;for(let U=0;U<z.length;U++){let j=z[U],$=s.convert(j.format,j.colorSpace),C=s.convert(j.type),E=w(j.internalFormat,$,C,j.normalized,j.colorSpace);W(v)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,te(v),E,v.width,v.height):A?e.renderbufferStorageMultisample(e.RENDERBUFFER,te(v),E,v.width,v.height):e.renderbufferStorage(e.RENDERBUFFER,E,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(g,v,A){let z=v.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,g),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let U=r.get(v.depthTexture);U.__renderTarget=v;let j=z?v.depthTexture.image[0]:v.depthTexture.image;U.__webglTexture&&j.width===v.width&&j.height===v.height||(j.width=v.width,j.height=v.height,v.depthTexture.needsUpdate=!0),z?Y(v.depthTexture,0):O(v.depthTexture,0);let $=U.__webglTexture,C=te(v),E=z?e.TEXTURE_CUBE_MAP_POSITIVE_X+A:e.TEXTURE_2D,_e=v.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(v.depthTexture.format===1026)W(v)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,E,$,0,C):e.framebufferTexture2D(e.FRAMEBUFFER,_e,E,$,0);else if(v.depthTexture.format===1027)W(v)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,E,$,0,C):e.framebufferTexture2D(e.FRAMEBUFFER,_e,E,$,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function be(g){let v=r.get(g),A=g.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==g.depthTexture){let z=g.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),z){let U=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,z.removeEventListener("dispose",U)};z.addEventListener("dispose",U),v.__depthDisposeCallback=U}v.__boundDepthTexture=z}if(g.depthTexture&&!v.__autoAllocateDepthBuffer)if(A)for(let z=0;z<6;z++)Ee(v.__webglFramebuffer[z],g,z);else g.texture.mipmaps.length>0?Ee(v.__webglFramebuffer[0],g,0):Ee(v.__webglFramebuffer,g,0);else if(A){v.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(i.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[z]),v.__webglDepthbuffer[z]===void 0)v.__webglDepthbuffer[z]=e.createRenderbuffer(),Te(v.__webglDepthbuffer[z],g,!1);else{let U=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer[z];e.bindRenderbuffer(e.RENDERBUFFER,j),e.framebufferRenderbuffer(e.FRAMEBUFFER,U,e.RENDERBUFFER,j)}}else if(g.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=e.createRenderbuffer(),Te(v.__webglDepthbuffer,g,!1);else{let z=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,U=v.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,U),e.framebufferRenderbuffer(e.FRAMEBUFFER,z,e.RENDERBUFFER,U)}i.bindFramebuffer(e.FRAMEBUFFER,null)}let ze=[];function te(g){return Math.min(a.maxSamples,g.samples)}function W(g){let v=r.get(g);return g.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function T(g,v){let A=g.colorSpace,z=g.format,U=g.type;return g.isCompressedTexture===!0||g.isVideoTexture===!0||A!=="srgb-linear"&&A!==""&&(je.getTransfer(A)==="srgb"?(z!==1023||U!==1009)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Re("WebGLTextures: Unsupported texture color space:",A)),v}function G(g){return typeof HTMLImageElement<"u"&&g instanceof HTMLImageElement?(l.width=g.naturalWidth||g.width,l.height=g.naturalHeight||g.height):typeof VideoFrame<"u"&&g instanceof VideoFrame?(l.width=g.displayWidth,l.height=g.displayHeight):(l.width=g.width,l.height=g.height),l}this.allocateTextureUnit=function(){let g=k;return g>=a.maxTextures&&Le("WebGLTextures: Trying to use "+(g+1)+" texture units while this GPU supports only "+a.maxTextures),k+=1,g},this.resetTextureUnits=function(){k=0},this.getTextureUnits=function(){return k},this.setTextureUnits=function(g){k=g},this.setTexture2D=O,this.setTexture2DArray=function(g,v){let A=r.get(g);g.isRenderTargetTexture===!1&&g.version>0&&A.__version!==g.version?ae(A,g,v):(g.isExternalTexture&&(A.__webglTexture=g.sourceTexture?g.sourceTexture:null),i.bindTexture(e.TEXTURE_2D_ARRAY,A.__webglTexture,e.TEXTURE0+v))},this.setTexture3D=function(g,v){let A=r.get(g);g.isRenderTargetTexture===!1&&g.version>0&&A.__version!==g.version?ae(A,g,v):i.bindTexture(e.TEXTURE_3D,A.__webglTexture,e.TEXTURE0+v)},this.setTextureCube=Y,this.rebindTextures=function(g,v,A){let z=r.get(g);v!==void 0&&re(z.__webglFramebuffer,g,g.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),A!==void 0&&be(g)},this.setupRenderTarget=function(g){let v=g.texture,A=r.get(g),z=r.get(v);g.addEventListener("dispose",H),L(g);let U=g.textures,j=g.isWebGLCubeRenderTarget===!0,$=U.length>1;if($||(z.__webglTexture===void 0&&(z.__webglTexture=e.createTexture()),z.__version=v.version,n.memory.textures++),j){A.__webglFramebuffer=[];for(let C=0;C<6;C++)if(v.mipmaps.length>0){A.__webglFramebuffer[C]=[];for(let E=0;E<v.mipmaps.length;E++)A.__webglFramebuffer[C][E]=e.createFramebuffer()}else A.__webglFramebuffer[C]=e.createFramebuffer()}else{if(v.mipmaps.length>0){A.__webglFramebuffer=[];for(let C=0;C<v.mipmaps.length;C++)A.__webglFramebuffer[C]=e.createFramebuffer()}else A.__webglFramebuffer=e.createFramebuffer();if($)for(let C=0,E=U.length;C<E;C++){let _e=r.get(U[C]);_e.__webglTexture===void 0&&(_e.__webglTexture=e.createTexture(),n.memory.textures++)}if(g.samples>0&&W(g)===!1){A.__webglMultisampledFramebuffer=e.createFramebuffer(),A.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let C=0;C<U.length;C++){let E=U[C];A.__webglColorRenderbuffer[C]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,A.__webglColorRenderbuffer[C]);let _e=s.convert(E.format,E.colorSpace),ye=s.convert(E.type),se=w(E.internalFormat,_e,ye,E.normalized,E.colorSpace,g.isXRRenderTarget===!0),ie=te(g);e.renderbufferStorageMultisample(e.RENDERBUFFER,ie,se,g.width,g.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+C,e.RENDERBUFFER,A.__webglColorRenderbuffer[C])}e.bindRenderbuffer(e.RENDERBUFFER,null),g.depthBuffer&&(A.__webglDepthRenderbuffer=e.createRenderbuffer(),Te(A.__webglDepthRenderbuffer,g,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(j){i.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture),ee(e.TEXTURE_CUBE_MAP,v);for(let C=0;C<6;C++)if(v.mipmaps.length>0)for(let E=0;E<v.mipmaps.length;E++)re(A.__webglFramebuffer[C][E],g,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+C,E);else re(A.__webglFramebuffer[C],g,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+C,0);y(v)?b(e.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),i.unbindTexture()}else if($){for(let C=0,E=U.length;C<E;C++){let _e=U[C],ye=r.get(_e),se=e.TEXTURE_2D;(g.isWebGL3DRenderTarget||g.isWebGLArrayRenderTarget)&&(se=g.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(se,ye.__webglTexture),ee(se,_e),re(A.__webglFramebuffer,g,_e,e.COLOR_ATTACHMENT0+C,se,0),y(_e)&&b(se)}i.unbindTexture()}else{let C=e.TEXTURE_2D;if((g.isWebGL3DRenderTarget||g.isWebGLArrayRenderTarget)&&(C=g.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(C,z.__webglTexture),ee(C,v),v.mipmaps.length>0)for(let E=0;E<v.mipmaps.length;E++)re(A.__webglFramebuffer[E],g,v,e.COLOR_ATTACHMENT0,C,E);else re(A.__webglFramebuffer,g,v,e.COLOR_ATTACHMENT0,C,0);y(v)?b(C):v.mipmaps.length>0&&e.texParameteri(C,e.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),i.unbindTexture()}g.depthBuffer&&be(g)},this.updateRenderTargetMipmap=function(g){let v=g.textures;for(let A=0,z=v.length;A<z;A++){let U=v[A];if(y(U)&&U.mipmapsAutoUpdate===!0){let j=R(g),$=r.get(U).__webglTexture;i.bindTexture(j,$),b(j),i.unbindTexture()}}},this.updateMultisampleRenderTarget=function(g){if(g.samples>0){if(W(g)===!1){let v=g.textures,A=g.width,z=g.height,U=e.COLOR_BUFFER_BIT,j=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=r.get(g),C=v.length>1;if(C)for(let E=0;E<v.length;E++)i.bindFramebuffer(e.FRAMEBUFFER,$.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+E,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,$.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+E,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,$.__webglMultisampledFramebuffer),g.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,$.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let E=0;E<v.length;E++){if(g.resolveDepthBuffer&&(g.depthBuffer&&(U|=e.DEPTH_BUFFER_BIT),g.stencilBuffer&&g.resolveStencilBuffer&&(U|=e.STENCIL_BUFFER_BIT)),C){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,$.__webglColorRenderbuffer[E]);let _e=r.get(v[E]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,_e,0)}e.blitFramebuffer(0,0,A,z,0,0,A,z,U,e.NEAREST),h===!0&&(ze.length=0,ze.push(e.COLOR_ATTACHMENT0+E),g.depthBuffer&&g.storeMultisampledDepthBuffer===!1&&ze.push(j),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ze))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),C)for(let E=0;E<v.length;E++){i.bindFramebuffer(e.FRAMEBUFFER,$.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+E,e.RENDERBUFFER,$.__webglColorRenderbuffer[E]);let _e=r.get(v[E]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,$.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+E,e.TEXTURE_2D,_e,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,$.__webglMultisampledFramebuffer)}else if(g.depthBuffer&&g.storeMultisampledDepthBuffer===!1&&h){let v=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[v])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=re,this.useMultisampledRTT=W,this.dispose=function(){for(let g of p){let v=g.deref();v!==void 0&&(v.isRenderTarget===!0?Z(v):q(v))}p.clear(),c.clear()}}function Cp(e,t){return{convert:function(i,r=""){let a,s=je.getTransfer(r);if(i===1009)return e.UNSIGNED_BYTE;if(i===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return e.BYTE;if(i===1011)return e.SHORT;if(i===1012)return e.UNSIGNED_SHORT;if(i===1013)return e.INT;if(i===1014)return e.UNSIGNED_INT;if(i===1015)return e.FLOAT;if(i===1016)return e.HALF_FLOAT;if(i===1021)return e.ALPHA;if(i===1022)return e.RGB;if(i===1023)return e.RGBA;if(i===1026)return e.DEPTH_COMPONENT;if(i===1027)return e.DEPTH_STENCIL;if(i===1028)return e.RED;if(i===1029)return e.RED_INTEGER;if(i===1030)return e.RG;if(i===1031)return e.RG_INTEGER;if(i===1033)return e.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(s==="srgb")if((a=t.get("WEBGL_compressed_texture_s3tc_srgb"))!==null){if(i===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if((a=t.get("WEBGL_compressed_texture_s3tc"))!==null){if(i===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if((a=t.get("WEBGL_compressed_texture_pvrtc"))!==null){if(i===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if((a=t.get("WEBGL_compressed_texture_etc"))!==null){if(i===36196||i===37492)return s==="srgb"?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===37496)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return a.COMPRESSED_R11_EAC;if(i===37489)return a.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return a.COMPRESSED_RG11_EAC;if(i===37491)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if((a=t.get("WEBGL_compressed_texture_astc"))!==null){if(i===37808)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return s==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if((a=t.get("EXT_texture_compression_bptc"))!==null){if(i===36492)return s==="srgb"?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if((a=t.get("EXT_texture_compression_rgtc"))!==null){if(i===36283)return a.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?e.UNSIGNED_INT_24_8:e[i]===void 0?null:e[i]}}}var Pp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lp=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Np=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Dl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ki({vertexShader:Pp,fragmentShader:Lp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new li(new vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ip=class extends Ji{constructor(e,t){super();let i=this,r=null,a=1,s=null,n="local-floor",o=1,h=null,l=null,u=null,c=null,d=null,f=null,p=typeof XRWebGLBinding<"u",_=new Np,x={},m=t.getContextAttributes(),S=null,y=null,b=[],R=[],w=new ne,N=null,D=null,L=new kt;L.viewport=new nt;let B=new kt;B.viewport=new nt;let P=[L,B],H=new Nc,q=null,Z=null;function V(K){let ee=R.indexOf(K.inputSource);if(ee===-1)return;let ge=b[ee];ge!==void 0&&(ge.update(K.inputSource,K.frame,h||s),ge.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",O);for(let K=0;K<b.length;K++){let ee=R[K];ee!==null&&(R[K]=null,b[K].disconnect(ee))}q=null,Z=null,_.reset();for(let K in x)delete x[K];if(e.setRenderTarget(S),d=null,c=null,u=null,r=null,y=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(N),e.setSize(w.width,w.height,!1),D!==null){let K=D.camera;K.fov=D.fov,K.zoom=D.zoom,K.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}function O(K){for(let ee=0;ee<K.removed.length;ee++){let ge=K.removed[ee],de=R.indexOf(ge);de>=0&&(R[de]=null,b[de].disconnect(ge))}for(let ee=0;ee<K.added.length;ee++){let ge=K.added[ee],de=R.indexOf(ge);if(de===-1){for(let re=0;re<b.length;re++)if(re>=R.length){R.push(ge),de=re;break}else if(R[re]===null){R[re]=ge,de=re;break}if(de===-1)break}let ae=b[de];ae&&ae.connect(ge)}}function Y(K,ee){ee===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ee.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ee=b[K];return ee===void 0&&(ee=new Es,b[K]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(K){let ee=b[K];return ee===void 0&&(ee=new Es,b[K]=ee),ee.getGripSpace()},this.getHand=function(K){let ee=b[K];return ee===void 0&&(ee=new Es,b[K]=ee),ee.getHandSpace()},this.setFramebufferScaleFactor=function(K){a=K,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){n=K,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||s},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return c===null?d:c},this.getBinding=function(){return u===null&&p&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(K){if((r=K)!==null){if(S=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",k),r.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(w),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,ge=null,de=null;m.depth&&(de=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?Ba:qr,ge=m.stencil?hn:Xi);let ae={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:a};u=this.getBinding(),c=u.createProjectionLayer(ae),r.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),y=new oi(c.textureWidth,c.textureHeight,{format:Fa,type:Ni,depthTexture:new yr(c.textureWidth,c.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new oi(d.framebufferWidth,d.framebufferHeight,{format:Fa,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),h=null,s=await r.requestReferenceSpace(n),ue.setContext(r),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(K){if(r===null)return;let ee=K.near,ge=K.far;_.texture!==null&&(_.depthNear>0&&(ee=_.depthNear),_.depthFar>0&&(ge=_.depthFar)),H.near=B.near=L.near=ee,H.far=B.far=L.far=ge,(q!==H.near||Z!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),q=H.near,Z=H.far),H.layers.mask=K.layers.mask|6,L.layers.mask=H.layers.mask&-5,B.layers.mask=H.layers.mask&-3;let de=K.parent,ae=H.cameras;Y(H,de);for(let re=0;re<ae.length;re++)Y(ae[re],de);H.projectionMatrix.copy(L.projectionMatrix),H.projectionMatrixInverse.copy(L.projectionMatrixInverse),D===null&&K.isPerspectiveCamera&&(D={camera:K,fov:K.fov,zoom:K.zoom}),(function(re,Te,Ee){Ee===null?re.matrix.copy(Te.matrixWorld):(re.matrix.copy(Ee.matrixWorld),re.matrix.invert(),re.matrix.multiply(Te.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(Te.projectionMatrix),re.projectionMatrixInverse.copy(Te.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Qs*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)})(K,H,de)},this.getCamera=function(){return H},this.getFoveation=function(){if(c!==null||d!==null)return o},this.setFoveation=function(K){o=K,c!==null&&(c.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(H)},this.getCameraTexture=function(K){return x[K]};let fe=null,ue=new lh;ue.setAnimationLoop(function(K,ee){if(l=ee.getViewerPose(h||s),f=ee,l!==null){let ge=l.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let de=!1;ge.length!==H.cameras.length&&(H.cameras.length=0,de=!0);for(let re=0;re<ge.length;re++){let Te=ge[re],Ee=null;if(d!==null)Ee=d.getViewport(Te);else{let ze=u.getViewSubImage(c,Te);Ee=ze.viewport,re===0&&(e.setRenderTargetTextures(y,ze.colorTexture,ze.depthStencilTexture),e.setRenderTarget(y))}let be=P[re];be===void 0&&(be=new kt,be.layers.enable(re),be.viewport=new nt,P[re]=be),be.matrix.fromArray(Te.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Te.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),re===0&&(H.matrix.copy(be.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),de===!0&&H.cameras.push(be)}let ae=r.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&p){u=i.getBinding();let re=u.getDepthInformation(ge[0]);re&&re.isValid&&re.texture&&_.init(re,r.renderState)}if(ae&&ae.includes("camera-access")&&p){e.state.unbindTexture(),u=i.getBinding();for(let re=0;re<ge.length;re++){let Te=ge[re].camera;if(Te){let Ee=x[Te];Ee||(Ee=new Dl,x[Te]=Ee);let be=u.getCameraImage(Te);Ee.sourceTexture=be}}}}for(let ge=0;ge<b.length;ge++){let de=R[ge],ae=b[ge];de!==null&&ae!==void 0&&ae.update(de,ee,h||s)}fe&&fe(K,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),f=null}),this.setAnimationLoop=function(K){fe=K},this.dispose=function(){}}},Dp=new st,_h=new De;_h.set(-1,0,0,0,1,0,0,0,1);function Up(e,t){function i(a,s){a.matrixAutoUpdate===!0&&a.updateMatrix(),s.value.copy(a.matrix)}function r(a,s){a.opacity.value=s.opacity,s.color&&a.diffuse.value.copy(s.color),s.emissive&&a.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(a.map.value=s.map,i(s.map,a.mapTransform)),s.alphaMap&&(a.alphaMap.value=s.alphaMap,i(s.alphaMap,a.alphaMapTransform)),s.bumpMap&&(a.bumpMap.value=s.bumpMap,i(s.bumpMap,a.bumpMapTransform),a.bumpScale.value=s.bumpScale,s.side===1&&(a.bumpScale.value*=-1)),s.normalMap&&(a.normalMap.value=s.normalMap,i(s.normalMap,a.normalMapTransform),a.normalScale.value.copy(s.normalScale),s.side===1&&a.normalScale.value.negate()),s.displacementMap&&(a.displacementMap.value=s.displacementMap,i(s.displacementMap,a.displacementMapTransform),a.displacementScale.value=s.displacementScale,a.displacementBias.value=s.displacementBias),s.emissiveMap&&(a.emissiveMap.value=s.emissiveMap,i(s.emissiveMap,a.emissiveMapTransform)),s.specularMap&&(a.specularMap.value=s.specularMap,i(s.specularMap,a.specularMapTransform)),s.alphaTest>0&&(a.alphaTest.value=s.alphaTest);let n=t.get(s),o=n.envMap,h=n.envMapRotation;o&&(a.envMap.value=o,a.envMapRotation.value.setFromMatrix4(Dp.makeRotationFromEuler(h)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&a.envMapRotation.value.premultiply(_h),a.reflectivity.value=s.reflectivity,a.ior.value=s.ior,a.refractionRatio.value=s.refractionRatio),s.lightMap&&(a.lightMap.value=s.lightMap,a.lightMapIntensity.value=s.lightMapIntensity,i(s.lightMap,a.lightMapTransform)),s.aoMap&&(a.aoMap.value=s.aoMap,a.aoMapIntensity.value=s.aoMapIntensity,i(s.aoMap,a.aoMapTransform))}return{refreshFogUniforms:function(a,s){s.color.getRGB(a.fogColor.value,rh(e)),s.isFog?(a.fogNear.value=s.near,a.fogFar.value=s.far):s.isFogExp2&&(a.fogDensity.value=s.density)},refreshMaterialUniforms:function(a,s,n,o,h){s.isNodeMaterial?s.uniformsNeedUpdate=!1:s.isMeshBasicMaterial?r(a,s):s.isMeshLambertMaterial?(r(a,s),s.envMap&&(a.envMapIntensity.value=s.envMapIntensity)):s.isMeshToonMaterial?(r(a,s),(function(l,u){u.gradientMap&&(l.gradientMap.value=u.gradientMap)})(a,s)):s.isMeshPhongMaterial?(r(a,s),(function(l,u){l.specular.value.copy(u.specular),l.shininess.value=Math.max(u.shininess,1e-4)})(a,s),s.envMap&&(a.envMapIntensity.value=s.envMapIntensity)):s.isMeshStandardMaterial?(r(a,s),(function(l,u){l.metalness.value=u.metalness,u.metalnessMap&&(l.metalnessMap.value=u.metalnessMap,i(u.metalnessMap,l.metalnessMapTransform)),l.roughness.value=u.roughness,u.roughnessMap&&(l.roughnessMap.value=u.roughnessMap,i(u.roughnessMap,l.roughnessMapTransform)),u.envMap&&(l.envMapIntensity.value=u.envMapIntensity)})(a,s),s.isMeshPhysicalMaterial&&(function(l,u,c){l.ior.value=u.ior,u.diffuseRoughness>0&&(l.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(l.diffuseRoughnessMap.value=u.diffuseRoughnessMap,i(u.diffuseRoughnessMap,l.diffuseRoughnessMapTransform))),u.sheen>0&&(l.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),l.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(l.sheenColorMap.value=u.sheenColorMap,i(u.sheenColorMap,l.sheenColorMapTransform)),u.sheenRoughnessMap&&(l.sheenRoughnessMap.value=u.sheenRoughnessMap,i(u.sheenRoughnessMap,l.sheenRoughnessMapTransform))),u.clearcoat>0&&(l.clearcoat.value=u.clearcoat,l.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(l.clearcoatMap.value=u.clearcoatMap,i(u.clearcoatMap,l.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(l.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,i(u.clearcoatRoughnessMap,l.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(l.clearcoatNormalMap.value=u.clearcoatNormalMap,i(u.clearcoatNormalMap,l.clearcoatNormalMapTransform),l.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===1&&l.clearcoatNormalScale.value.negate())),u.dispersion>0&&(l.dispersion.value=u.dispersion),u.retroreflectivity>0&&(l.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(l.iridescence.value=u.iridescence,l.iridescenceIOR.value=u.iridescenceIOR,l.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,l.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(l.iridescenceMap.value=u.iridescenceMap,i(u.iridescenceMap,l.iridescenceMapTransform)),u.iridescenceThicknessMap&&(l.iridescenceThicknessMap.value=u.iridescenceThicknessMap,i(u.iridescenceThicknessMap,l.iridescenceThicknessMapTransform))),u.transmission>0&&(l.transmission.value=u.transmission,l.transmissionSamplerMap.value=c.texture,l.transmissionSamplerSize.value.set(c.width,c.height),u.transmissionMap&&(l.transmissionMap.value=u.transmissionMap,i(u.transmissionMap,l.transmissionMapTransform)),l.thickness.value=u.thickness,u.thicknessMap&&(l.thicknessMap.value=u.thicknessMap,i(u.thicknessMap,l.thicknessMapTransform)),l.attenuationDistance.value=u.attenuationDistance,l.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(l.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(l.anisotropyMap.value=u.anisotropyMap,i(u.anisotropyMap,l.anisotropyMapTransform))),l.specularIntensity.value=u.specularIntensity,l.specularColor.value.copy(u.specularColor),u.specularColorMap&&(l.specularColorMap.value=u.specularColorMap,i(u.specularColorMap,l.specularColorMapTransform)),u.specularIntensityMap&&(l.specularIntensityMap.value=u.specularIntensityMap,i(u.specularIntensityMap,l.specularIntensityMapTransform))})(a,s,h)):s.isMeshMatcapMaterial?(r(a,s),(function(l,u){u.matcap&&(l.matcap.value=u.matcap)})(a,s)):s.isMeshDepthMaterial?r(a,s):s.isMeshDistanceMaterial?(r(a,s),(function(l,u){let c=t.get(u).light;l.referencePosition.value.setFromMatrixPosition(c.matrixWorld),l.nearDistance.value=c.shadow.camera.near,l.farDistance.value=c.shadow.camera.far})(a,s)):s.isMeshNormalMaterial?r(a,s):s.isLineBasicMaterial?((function(l,u){l.diffuse.value.copy(u.color),l.opacity.value=u.opacity,u.map&&(l.map.value=u.map,i(u.map,l.mapTransform))})(a,s),s.isLineDashedMaterial&&(function(l,u){l.dashSize.value=u.dashSize,l.totalSize.value=u.dashSize+u.gapSize,l.scale.value=u.scale})(a,s)):s.isPointsMaterial?(function(l,u,c,d){l.diffuse.value.copy(u.color),l.opacity.value=u.opacity,l.size.value=u.size*c,l.scale.value=d*.5,u.map&&(l.map.value=u.map,i(u.map,l.uvTransform)),u.alphaMap&&(l.alphaMap.value=u.alphaMap,i(u.alphaMap,l.alphaMapTransform)),u.alphaTest>0&&(l.alphaTest.value=u.alphaTest)})(a,s,n,o):s.isSpriteMaterial?(function(l,u){l.diffuse.value.copy(u.color),l.opacity.value=u.opacity,l.rotation.value=u.rotation,u.map&&(l.map.value=u.map,i(u.map,l.mapTransform)),u.alphaMap&&(l.alphaMap.value=u.alphaMap,i(u.alphaMap,l.alphaMapTransform)),u.alphaTest>0&&(l.alphaTest.value=u.alphaTest)})(a,s):s.isShadowMaterial?(a.color.value.copy(s.color),a.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Op(e,t,i,r){let a={},s={};function n(c,d,f,p){if((function(_,x,m,S){let y=_.value,b=x+"_"+m;if(Array.isArray(y)){S[b]===void 0&&(S[b]=[]);let R=S[b],w=!1;for(let N=0;N<y.length;N++)h(y[N],R,N)===!0&&(w=!0);return w}return h(y,S,b)})(c,d,f,p)===!0){let _=c.__offset,x=c.value;if(Array.isArray(x)){let m=0;for(let S=0;S<x.length;S++){let y=x[S],b=l(y,!0);o(y,c.__data,m),m+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else o(x,c.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,_,c.__data)}}function o(c,d,f){typeof c=="number"||typeof c=="boolean"?d[f]=c:c.isMatrix3?(d[f]=c.elements[0],d[f+1]=c.elements[1],d[f+2]=c.elements[2],d[f+3]=0,d[f+4]=c.elements[3],d[f+5]=c.elements[4],d[f+6]=c.elements[5],d[f+7]=0,d[f+8]=c.elements[6],d[f+9]=c.elements[7],d[f+10]=c.elements[8],d[f+11]=0):ArrayBuffer.isView(c)?d.set(c.subarray(0,d.length-f),f):c.toArray(d,f)}function h(c,d,f){if(d[f]===void 0)return d[f]=typeof c=="number"||typeof c=="boolean"?c:ArrayBuffer.isView(c)?c.slice():c.clone(),!0;{let p=d[f];if(typeof c=="number"||typeof c=="boolean"){if(p!==c)return d[f]=c,!0}else{if(ArrayBuffer.isView(c))return!0;if(p.equals(c)===!1)return p.copy(c),!0}}return!1}function l(c,d){let f={boundary:0,storage:0};return typeof c=="number"||typeof c=="boolean"?(f.boundary=4,f.storage=4):c.isVector2?(f.boundary=8,f.storage=8):c.isVector3||c.isColor?(f.boundary=16,f.storage=12):c.isVector4?(f.boundary=16,f.storage=16):c.isMatrix3?(f.boundary=16,f.storage=48):c.isMatrix4?(f.boundary=16,f.storage=64):c.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(c)?(f.boundary=16,f.storage=c.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",c),d===!0&&(f.boundary=16,f.storage=Math.ceil(f.storage/16)*16),f}function u(c){let d=c.target;d.removeEventListener("dispose",u),e.deleteBuffer(a[d.id]),delete a[d.id],delete s[d.id]}return{bind:function(c,d){let f=d.program;r.uniformBlockBinding(c,f,a[c.id])},update:function(c,d){let f=a[c.id];f===void 0&&((function(x){let m=x.uniforms,S=0;for(let b=0,R=m.length;b<R;b++){let w=Array.isArray(m[b])?m[b]:[m[b]];for(let N=0,D=w.length;N<D;N++){let L=w[N],B=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(m[b])||Array.isArray(L.value),H=S;for(let q=0,Z=B.length;q<Z;q++){let V=l(B[q],P),k=S%16,O=k%V.boundary,Y=k+O;S+=O,Y!==0&&16-Y<V.storage&&(S+=16-Y),q===0&&(H=S),S+=V.storage}L.__data=new(L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array)((S-H)/Float32Array.BYTES_PER_ELEMENT),L.__offset=H}}let y=S%16;return y>0&&(S+=16-y),x.__size=S,x.__cache={},this})(c),f=(function(x){let m=e.createBuffer(),S=x.__size,y=x.usage;return e.bindBuffer(e.UNIFORM_BUFFER,m),e.bufferData(e.UNIFORM_BUFFER,S,y),e.bindBuffer(e.UNIFORM_BUFFER,null),m})(c),a[c.id]=f,c.addEventListener("dispose",u));let p=d.program;r.updateUBOMapping(c,p);let _=t.render.frame;s[c.id]!==_&&((function(x){let m=a[x.id],S=x.uniforms,y=x.__cache;e.bindBuffer(e.UNIFORM_BUFFER,m);for(let b=0,R=S.length;b<R;b++){let w=S[b];if(Array.isArray(w))for(let N=0,D=w.length;N<D;N++)n(w[N],b,N,y);else n(w,b,0,y)}e.bindBuffer(e.UNIFORM_BUFFER,null)})(c),s[c.id]=_)},dispose:function(){for(let c in a)e.deleteBuffer(a[c]);a={},s={}}}}var Fp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null,Bp=class{constructor(e={}){let{canvas:t=(function(){let M=Ha("canvas");return M.style.display="block",M})(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:n=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:c=!1,outputBufferType:d=Ni}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=s;let p=d,_=new Set([xl,_l,vl]),x=new Set([Ni,Xi,fl,hn,ml,gl]),m=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,R=null,w=[],N=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,B=!1,P=null,H=null,q=null,Z=null;this._outputColorSpace=zt;let V=0,k=0,O=null,Y=-1,fe=null,ue=new nt,K=new nt,ee=null,ge=new qe(0),de=0,ae=t.width,re=t.height,Te=1,Ee=null,be=null,ze=new nt(0,0,ae,re),te=new nt(0,0,ae,re),W=!1,T=new Xr,G=new qu,g=!1,v=!1,A=new st,z=new I,U=new nt,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function C(){return O===null?Te:1}let E=i;function _e(M,F){return t.getContext(M,F)}let ye,se,ie,He,ce,Me,Xe,oe,Ae,Be,$e,Qe,gt,ut,ve,We,Pe,Tt,yt,vt,St,Lt,Di;try{let M={alpha:!0,depth:r,stencil:a,antialias:n,premultipliedAlpha:o,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",es,!1),t.addEventListener("webglcontextrestored",ts,!1),t.addEventListener("webglcontextcreationerror",is,!1),E===null){let F="webgl2";if((E=_e(F,M))===null)throw _e(F)?Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):Error("THREE.WebGLRenderer: Error creating WebGL context.")}$r()}catch(M){throw t.removeEventListener("webglcontextlost",es,!1),t.removeEventListener("webglcontextrestored",ts,!1),t.removeEventListener("webglcontextcreationerror",is,!1),Re("WebGLRenderer: "+M.message),M}function $r(){ye=new rd(E),ye.init(),St=new Cp(E,ye),se=new Kc(E,ye,e,St),ie=new Ap(E,ye),se.reversedDepthBuffer&&c&&ie.buffers.depth.setReversed(!0),H=E.createFramebuffer(),q=E.createFramebuffer(),Z=E.createFramebuffer(),He=new nd(E),ce=new fp,Me=new Rp(E,ye,ie,ce,se,St,He),Xe=new id(L),oe=new Gc(E),Lt=new jc(E,oe),Ae=new ad(E,oe,He,Lt),Be=new ld(E,Ae,oe,Lt,He),Tt=new od(E,se,Me),ve=new Jc(ce),$e=new pp(L,Xe,ye,se,Lt,ve),Qe=new Up(L,ce),gt=new gp,ut=new Mp(ye),Pe=new Xc(L,Xe,ie,Be,f,o),We=new wp(L,Be,se),Di=new Op(E,He,se,ie),yt=new Yc(E,ye,He),vt=new sd(E,ye,He),He.programs=$e.programs,L.capabilities=se,L.extensions=ye,L.properties=ce,L.renderLists=gt,L.shadowMap=We,L.state=ie,L.info=He}p!==1009&&(D=new ud(p,t.width,t.height,n,r,a));let pt=new Ip(L,E);function es(M){M.preventDefault(),Zn("WebGLRenderer: Context Lost."),B=!0}function ts(){Zn("WebGLRenderer: Context Restored."),B=!1;let M=He.autoReset,F=We.enabled,X=We.autoUpdate,Q=We.needsUpdate,J=We.type;$r(),He.autoReset=M,We.enabled=F,We.autoUpdate=X,We.needsUpdate=Q,We.type=J}function is(M){Re("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function bn(M){let F=M.target;F.removeEventListener("dispose",bn),(function(X){(function(Q){let J=ce.get(Q).programs;J!==void 0&&(J.forEach(function(le){$e.releaseProgram(le)}),Q.isShaderMaterial||Q.isNodeMaterial)&&$e.releaseShaderCache(Q)})(X),ce.remove(X)})(F)}function En(M,F,X,Q){P!==null&&M.isNodeMaterial&&P.setObject(Q,M),g===!0&&ve.setState(M,X,!1),M.transparent===!0&&M.side===2&&M.forceSinglePass===!1?(M.side=1,M.needsUpdate=!0,wr(M,F,Q),M.side=0,M.needsUpdate=!0,wr(M,F,Q),M.side=2):wr(M,F,Q)}this.xr=pt,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let M=ye.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=ye.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(M){M!==void 0&&M!==Te&&(Te=M,this.setSize(ae,re,!1))},this.getSize=function(M){return M.set(ae,re)},this.setSize=function(M,F,X=!0){pt.isPresenting?Le("WebGLRenderer: Can't change size while VR device is presenting."):(ae=M,re=F,t.width=Math.floor(M*Te),t.height=Math.floor(F*Te),X===!0&&(t.style.width=M+"px",t.style.height=F+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,M,F))},this.getDrawingBufferSize=function(M){return M.set(ae*Te,re*Te).floor()},this.setDrawingBufferSize=function(M,F,X){ae=M,re=F,Te=X,t.width=Math.floor(M*X),t.height=Math.floor(F*X),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,M,F)},this.setEffects=function(M){if(p===1009)Re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");else{if(M){for(let F=0;F<M.length;F++)if(M[F].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(M||[])}},this.getCurrentViewport=function(M){return M.copy(ue)},this.getViewport=function(M){return M.copy(ze)},this.setViewport=function(M,F,X,Q){M.isVector4?ze.set(M.x,M.y,M.z,M.w):ze.set(M,F,X,Q),ie.viewport(ue.copy(ze).multiplyScalar(C()).round())},this.getScissor=function(M){return M.copy(te)},this.setScissor=function(M,F,X,Q){M.isVector4?te.set(M.x,M.y,M.z,M.w):te.set(M,F,X,Q),ie.scissor(K.copy(te).multiplyScalar(C()).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(M){ie.setScissorTest(W=M)},this.setOpaqueSort=function(M){Ee=M},this.setTransparentSort=function(M){be=M},this.getClearColor=function(M){return M.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(M=!0,F=!0,X=!0){let Q=0;if(M){let J=!1;if(O!==null){let le=O.texture.format;J=_.has(le)}if(J){let le=O.texture.type,pe=x.has(le),me=Pe.getClearColor(),xe=Pe.getClearAlpha(),Ie=me.r,ke=me.g,Je=me.b;pe?(m[0]=Ie,m[1]=ke,m[2]=Je,m[3]=xe,E.clearBufferuiv(E.COLOR,0,m)):(S[0]=Ie,S[1]=ke,S[2]=Je,S[3]=xe,E.clearBufferiv(E.COLOR,0,S))}else Q|=E.COLOR_BUFFER_BIT}F&&(Q|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(Q|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&E.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),P=M},this.dispose=function(){t.removeEventListener("webglcontextlost",es,!1),t.removeEventListener("webglcontextrestored",ts,!1),t.removeEventListener("webglcontextcreationerror",is,!1),D!==null&&D.dispose(),Pe.dispose(),gt.dispose(),ut.dispose(),Me.dispose(),ce.dispose(),Xe.dispose(),Be.dispose(),Ae.dispose(),Lt.dispose(),Di.dispose(),$e.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Tn),pt.removeEventListener("sessionend",wn),Ui.stop()},this.renderBufferDirect=function(M,F,X,Q,J,le){F===null&&(F=j);let pe=J.isMesh&&J.matrixWorld.determinantAffine()<0,me=(function(Ke,tt,bt,Ce,Ne){tt.isScene!==!0&&(tt=j),Me.resetTextureUnits();let Wt=tt.fog,ss=Ce.isMeshStandardMaterial||Ce.isMeshLambertMaterial||Ce.isMeshPhongMaterial?tt.environment:null,Ar=O===null?L.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:je.workingColorSpace,Rr=Ce.isMeshStandardMaterial||Ce.isMeshLambertMaterial&&!Ce.envMap||Ce.isMeshPhongMaterial&&!Ce.envMap,$t=Xe.get(Ce.envMap||ss,Rr),$i=Ce.vertexColors===!0&&!!bt.attributes.color&&bt.attributes.color.itemSize===4,ui=!!bt.attributes.tangent&&(!!Ce.normalMap||Ce.anisotropy>0),ns=!!bt.morphAttributes.position,Qi=!!bt.morphAttributes.normal,Th=!!bt.morphAttributes.color,os=0;Ce.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(os=L.toneMapping);let Dn=bt.morphAttributes.position||bt.morphAttributes.normal||bt.morphAttributes.color,wh=Dn===void 0?0:Dn.length,Ue=ce.get(Ce),ci=R.state.lights;if(g===!0&&(v===!0||Ke!==fe)){let Oe=Ke===fe&&Ce.id===Y;ve.setState(Ce,Ke,Oe)}let er=!1,ls=!1;Ce.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==ci.state.version||Ne.isBatchedMesh&&Ue.batching===!1||!Ne.isBatchedMesh&&Ue.batching===!0||Ne.isBatchedMesh&&Ue.batchingColor===!0&&Ne._colorsTexture===null||Ne.isBatchedMesh&&Ue.batchingColor===!1&&Ne._colorsTexture!==null||Ne.isInstancedMesh&&Ue.instancing===!1||!Ne.isInstancedMesh&&Ue.instancing===!0||Ne.isSkinnedMesh&&Ue.skinning===!1||!Ne.isSkinnedMesh&&Ue.skinning===!0||Ne.isInstancedMesh&&Ue.instancingColor===!0&&Ne.instanceColor===null||Ne.isInstancedMesh&&Ue.instancingColor===!1&&Ne.instanceColor!==null||Ne.isInstancedMesh&&Ue.instancingMorph===!0&&Ne.morphTexture===null||Ne.isInstancedMesh&&Ue.instancingMorph===!1&&Ne.morphTexture!==null?er=!0:Ue.envMap===$t?Ce.fog===!0&&Ue.fog!==Wt||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ve.numPlanes||Ue.numIntersection!==ve.numIntersection)?er=!0:Ue.vertexAlphas===$i&&Ue.vertexTangents===ui&&Ue.morphTargets===ns&&Ue.morphNormals===Qi&&Ue.morphColors===Th&&Ue.morphTargetsCount===wh&&Ue.numLightProbeGrids===Pn(R.state.lightProbeGridArray)?(Ue.outputColorSpace!==Ar||Ue.toneMapping!==os)&&(ls=!0):er=!0:er=!0:(er=!0,Ue.__version=Ce.version);let Mi=Ue.currentProgram;(er===!0||ls===!0)&&(Mi=ls===!0?(function(Oe,rt,Ot,Pr,On){let Oi=ce.get(Oe),Fn=Oi.currentProgram.id+","+Pr+","+On,Lr=Oi.programVariants.get(Fn);return Lr===void 0?(Lr=wr(Oe,rt,Ot),Oi.programVariants.set(Fn,Lr)):(Oi.currentProgram=Lr,Oi.uniformsList=null,Oi.outputColorSpace=Pr,Oi.toneMapping=On),Lr})(Ce,tt,Ne,Ar,os):wr(Ce,tt,Ne),P&&Ce.isNodeMaterial&&P.onUpdateProgram(Ce,Mi,Ue));let Un=!1,Cr=!1,hs=!1,at=Mi.getUniforms(),Nt=Ue.uniforms;if(ie.useProgram(Mi.program)&&(hs=Cr=Un=!0),Ce.id!==Y&&(Y=Ce.id,Cr=!0),Un||fe!==Ke){ie.buffers.depth.getReversed()&&Ke.reversedDepth!==!0&&(Ke._reversedDepth=!0,Ke.updateProjectionMatrix()),at.setValue(E,"projectionMatrix",Ke.projectionMatrix),at.setValue(E,"viewMatrix",Ke.matrixWorldInverse);let Oe=at.map.cameraPosition;Oe!==void 0&&Oe.setValue(E,z.setFromMatrixPosition(Ke.matrixWorld)),se.logarithmicDepthBuffer&&at.setValue(E,"logDepthBufFC",2/(Math.log(Ke.far+1)/Math.LN2)),(Ce.isMeshPhongMaterial||Ce.isMeshToonMaterial||Ce.isMeshLambertMaterial||Ce.isMeshBasicMaterial||Ce.isMeshStandardMaterial||Ce.isShaderMaterial)&&at.setValue(E,"isOrthographic",Ke.isOrthographicCamera===!0),fe!==Ke&&(fe=Ke,hs=Cr=!0)}if(Ue.needsLights&&(ci.state.sunShadowMap.length>0&&at.setValue(E,"sunShadowMap",ci.state.sunShadowMap,Me),ci.state.directionalShadowMap.length>0&&at.setValue(E,"directionalShadowMap",ci.state.directionalShadowMap,Me),ci.state.spotShadowMap.length>0&&at.setValue(E,"spotShadowMap",ci.state.spotShadowMap,Me),ci.state.pointShadowMap.length>0&&at.setValue(E,"pointShadowMap",ci.state.pointShadowMap,Me)),Ne.isSkinnedMesh){at.setOptional(E,Ne,"bindMatrix"),at.setOptional(E,Ne,"bindMatrixInverse");let Oe=Ne.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),at.setValue(E,"boneTexture",Oe.boneTexture,Me))}Ne.isBatchedMesh&&(at.setOptional(E,Ne,"batchingTexture"),at.setValue(E,"batchingTexture",Ne._matricesTexture,Me),at.setOptional(E,Ne,"batchingIdTexture"),at.setValue(E,"batchingIdTexture",Ne._indirectTexture,Me),at.setOptional(E,Ne,"batchingColorTexture"),Ne._colorsTexture!==null&&at.setValue(E,"batchingColorTexture",Ne._colorsTexture,Me));let us=bt.morphAttributes;if((us.position!==void 0||us.normal!==void 0||us.color!==void 0)&&Tt.update(Ne,bt,Mi),(Cr||Ue.receiveShadow!==Ne.receiveShadow)&&(Ue.receiveShadow=Ne.receiveShadow,at.setValue(E,"receiveShadow",Ne.receiveShadow)),(Ce.isMeshStandardMaterial||Ce.isMeshLambertMaterial||Ce.isMeshPhongMaterial)&&Ce.envMap===null&&tt.environment!==null&&(Nt.envMapIntensity.value=tt.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=(ii===null&&(ii=new Hu(Fp,16,16,za,Ii),ii.name="DFG_LUT",ii.minFilter=Gt,ii.magFilter=Gt,ii.wrapS=vi,ii.wrapT=vi,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii)),Cr){if(at.setValue(E,"toneMappingExposure",L.toneMappingExposure),Ue.needsLights&&(function(Oe,rt){Oe.ambientLightColor.needsUpdate=rt,Oe.sunLights.needsUpdate=rt,Oe.sunLightShadows.needsUpdate=rt,Oe.directionalLights.needsUpdate=rt,Oe.directionalLightShadows.needsUpdate=rt,Oe.pointLights.needsUpdate=rt,Oe.pointLightShadows.needsUpdate=rt,Oe.spotLights.needsUpdate=rt,Oe.spotLightShadows.needsUpdate=rt,Oe.rectAreaLights.needsUpdate=rt,Oe.hemisphereLights.needsUpdate=rt})(Nt,hs),Wt&&Ce.fog===!0&&Qe.refreshFogUniforms(Nt,Wt),Qe.refreshMaterialUniforms(Nt,Ce,Te,re,R.state.transmissionRenderTarget[Ke.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Oe=y,rt=0;for(let Ot of R.state.lightProbeGridArray)Ot.texture!==null&&(Oe.textures[rt]=Ot.texture,Oe.min[rt]=Ot.boundingBox.min,Oe.max[rt]=Ot.boundingBox.max,Oe.resolution[rt]=Ot.resolution,Oe.intensity[rt]=Ot.intensity,rt++);for(let Ot in Oe)Oe[Ot].length=rt;Nt.probesSH.value=Oe.textures,Nt.probesMin.value=Oe.min,Nt.probesMax.value=Oe.max,Nt.probesResolution.value=Oe.resolution,Nt.probesIntensity.value=Oe.intensity}Ua.upload(E,Ln(Ue),Nt,Me)}if(Ce.isShaderMaterial&&Ce.uniformsNeedUpdate===!0&&(Ua.upload(E,Ln(Ue),Nt,Me),Ce.uniformsNeedUpdate=!1),Ce.isSpriteMaterial&&at.setValue(E,"center",Ne.center),at.setValue(E,"modelViewMatrix",Ne.modelViewMatrix),at.setValue(E,"normalMatrix",Ne.normalMatrix),at.setValue(E,"modelMatrix",Ne.matrixWorld),Ce.uniformsGroups!==void 0){let Oe=Ce.uniformsGroups;for(let rt=0,Ot=Oe.length;rt<Ot;rt++){let Pr=Oe[rt];Di.update(Pr,Mi),Di.bind(Pr,Mi)}}return Mi})(M,F,X,Q,J);ie.setMaterial(Q,pe);let xe=X.index,Ie=1;if(Q.wireframe===!0){if((xe=Ae.getWireframeAttribute(X))===void 0)return;Ie=2}let ke=X.drawRange,Je=X.attributes.position,Se=ke.start*Ie,Ge=(ke.start+ke.count)*Ie;le!==null&&(Se=Math.max(Se,le.start*Ie),Ge=Math.min(Ge,(le.start+le.count)*Ie)),xe===null?Je!=null&&(Se=Math.max(Se,0),Ge=Math.min(Ge,Je.count)):(Se=Math.max(Se,0),Ge=Math.min(Ge,xe.count));let ct=Ge-Se;if(ct<0||ct===1/0)return;Lt.setup(J,Q,me,X,xe);let lt,Ye=yt;if(xe!==null&&(lt=oe.get(xe),(Ye=vt).setIndex(lt)),J.isMesh)Q.wireframe===!0?(ie.setLineWidth(Q.wireframeLinewidth*C()),Ye.setMode(E.LINES)):Ye.setMode(E.TRIANGLES);else if(J.isLine){let Ke=Q.linewidth;Ke===void 0&&(Ke=1),ie.setLineWidth(Ke*C()),J.isLineSegments?Ye.setMode(E.LINES):J.isLineLoop?Ye.setMode(E.LINE_LOOP):Ye.setMode(E.LINE_STRIP)}else J.isPoints?Ye.setMode(E.POINTS):J.isSprite&&Ye.setMode(E.TRIANGLES);if(J.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Ye.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ke=J._multiDrawStarts,tt=J._multiDrawCounts,bt=J._multiDrawCount,Ce=xe?oe.get(xe).bytesPerElement:1,Ne=ce.get(Q).currentProgram.getUniforms();for(let Wt=0;Wt<bt;Wt++)Ne.setValue(E,"_gl_DrawID",Wt),Ye.render(Ke[Wt]/Ce,tt[Wt])}else if(J.isInstancedMesh)Ye.renderInstances(Se,ct,J.count);else if(X.isInstancedBufferGeometry){let Ke=X._maxInstanceCount===void 0?1/0:X._maxInstanceCount,tt=Math.min(X.instanceCount,Ke);Ye.renderInstances(Se,ct,tt)}else Ye.render(Se,ct)},this.compile=function(M,F,X=null){X===null&&(X=M),P!==null&&P.renderStart(M,F,X),R=ut.get(X),R.init(F),N.push(R),X.traverseVisible(function(J){J.isLight&&J.layers.test(F.layers)&&(R.pushLight(J),J.castShadow&&R.pushShadow(J))}),M!==X&&M.traverseVisible(function(J){J.isLight&&J.layers.test(F.layers)&&(R.pushLight(J),J.castShadow&&R.pushShadow(J))}),R.setupLights(),P!==null&&P.updateLights(R.state.lightsArray),v=this.localClippingEnabled,(g=ve.init(this.clippingPlanes,v))===!0&&ve.setGlobalState(this.clippingPlanes,F),P!==null&&We.render(R.state.shadowsArray,X,F);let Q=new Set;return M.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let le=J.material;if(le)if(Array.isArray(le))for(let pe=0;pe<le.length;pe++){let me=le[pe];En(me,X,F,J),Q.add(me)}else En(le,X,F,J),Q.add(le)}),R=N.pop(),P!==null&&P.renderEnd(),Q},this.compileAsync=function(M,F,X=null){let Q=this.compile(M,F,X);return new Promise(J=>{function le(){Q.forEach(function(pe){let me=ce.get(pe).currentProgram;(me===void 0||me.isReady())&&Q.delete(pe)}),Q.size===0?J(M):setTimeout(le,10)}ye.get("KHR_parallel_shader_compile")===null?setTimeout(le,10):le()})};let rs=null;function Tn(){Ui.stop()}function wn(){Ui.start()}let Ui=new lh;function as(M,F,X,Q){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)R.pushLight(M),M.castShadow&&R.pushShadow(M);else if(M.isSprite){let le=F.isArrayCamera?G:T;if(!M.frustumCulled||M.intersectsFrustum(le)){Q&&U.setFromMatrixPosition(M.matrixWorld).applyMatrix4(A);let pe=Be.update(M),me=M.material;me.visible&&b.push(M,pe,me,X,U.z,null,F)}}else if(M.isMesh||M.isLine||M.isPoints){let le=F.isArrayCamera?G:T;if(!M.frustumCulled||M.intersectsFrustum(le)){let pe=Be.update(M),me=M.material;if(Q&&(M.boundingSphere===void 0?(pe.boundingSphere===null&&pe.computeBoundingSphere(),U.copy(pe.boundingSphere.center)):(M.boundingSphere===null&&M.computeBoundingSphere(),U.copy(M.boundingSphere.center)),U.applyMatrix4(M.matrixWorld).applyMatrix4(A)),Array.isArray(me)){let xe=pe.groups;for(let Ie=0,ke=xe.length;Ie<ke;Ie++){let Je=xe[Ie],Se=me[Je.materialIndex];Se&&Se.visible&&b.push(M,pe,Se,X,U.z,Je,F)}}else me.visible&&b.push(M,pe,me,X,U.z,null,F)}}}let J=M.children;for(let le=0,pe=J.length;le<pe;le++)as(J[le],F,X,Q)}function An(M,F,X,Q){let{opaque:J,transmissive:le,transparent:pe}=M;R.setupLightsView(X),g===!0&&ve.setGlobalState(L.clippingPlanes,X),Q&&ie.viewport(ue.copy(Q)),J.length>0&&Qr(J,F,X),le.length>0&&Qr(le,F,X),pe.length>0&&Qr(pe,F,X),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function Rn(M,F,X,Q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[Q.id]===void 0){let Je=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[Q.id]=new oi(1,1,{generateMipmaps:!0,type:Je?Ii:Ni,minFilter:ja,samples:Math.max(4,se.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let J=R.state.transmissionRenderTarget[Q.id],le=Q.viewport||ue;J.setSize(le.z*L.transmissionResolutionScale,le.w*L.transmissionResolutionScale);let pe=L.getRenderTarget(),me=L.getActiveCubeFace(),xe=L.getActiveMipmapLevel();L.setRenderTarget(J),L.getClearColor(ge),(de=L.getClearAlpha())<1&&L.setClearColor(16777215,.5),L.clear(),$&&Pe.render(X);let Ie=L.toneMapping;L.toneMapping=0;let ke=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),R.setupLightsView(Q),g===!0&&ve.setGlobalState(L.clippingPlanes,Q),Qr(M,X,Q),Me.updateMultisampleRenderTarget(J),Me.updateRenderTargetMipmap(J),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Se=0,Ge=F.length;Se<Ge;Se++){let{object:ct,geometry:lt,material:Ye,group:Ke}=F[Se];if(Ye.side===2&&ct.layers.test(Q.layers)){let tt=Ye.side;Ye.side=1,Ye.needsUpdate=!0,Cn(ct,X,Q,lt,Ye,Ke),Ye.side=tt,Ye.needsUpdate=!0,Je=!0}}Je===!0&&(Me.updateMultisampleRenderTarget(J),Me.updateRenderTargetMipmap(J))}L.setRenderTarget(pe,me,xe),L.setClearColor(ge,de),ke!==void 0&&(Q.viewport=ke),L.toneMapping=Ie}function Qr(M,F,X){let Q=F.isScene===!0?F.overrideMaterial:null;for(let J=0,le=M.length;J<le;J++){let pe=M[J],{object:me,geometry:xe,group:Ie}=pe,ke=pe.material;ke.allowOverride===!0&&Q!==null&&(ke=Q),me.layers.test(X.layers)&&Cn(me,F,X,xe,ke,Ie)}}function Cn(M,F,X,Q,J,le){P!==null&&J.isNodeMaterial&&P.setObject(M,J),M.onBeforeRender(L,F,X,Q,J,le),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),J.onBeforeRender(L,F,X,Q,M,le),J.transparent===!0&&J.side===2&&J.forceSinglePass===!1?(J.side=1,J.needsUpdate=!0,L.renderBufferDirect(X,F,Q,J,M,le),J.side=0,J.needsUpdate=!0,L.renderBufferDirect(X,F,Q,J,M,le),J.side=2):L.renderBufferDirect(X,F,Q,J,M,le),M.onAfterRender(L,F,X,Q,J,le)}function Pn(M){let F=0;for(let X of M)X.texture!==null&&F++;return F}function wr(M,F,X){F.isScene!==!0&&(F=j);let Q=ce.get(M),J=R.state.lights,le=R.state.shadowsArray,pe=J.state.version,me=$e.getParameters(M,J.state,le,F,X,R.state.lightProbeGridArray),xe=$e.getProgramCacheKey(me),Ie=Q.programs;Q.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?F.environment:null,Q.fog=F.fog;let ke=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;Q.envMap=Xe.get(M.envMap||Q.environment,ke),Q.envMapRotation=Q.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,Ie===void 0&&(M.addEventListener("dispose",bn),Ie=new Map,Q.programs=Ie,Q.programVariants=new Map);let Je=Ie.get(xe);if(Je!==void 0){if(Q.currentProgram===Je&&Q.lightsStateVersion===pe)return Nn(M,me),Je}else me.uniforms=$e.getUniforms(M),P!==null&&M.isNodeMaterial&&P.build(M,X,me),M.onBeforeCompile(me,L),Je=$e.acquireProgram(me,xe),Ie.set(xe,Je),Q.uniforms=me.uniforms;let Se=Q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Se.clippingPlanes=ve.uniform),Nn(M,me),Q.needsLights=(function(Ge){return Ge.isMeshLambertMaterial||Ge.isMeshToonMaterial||Ge.isMeshPhongMaterial||Ge.isMeshStandardMaterial||Ge.isShadowMaterial||Ge.isShaderMaterial&&Ge.lights===!0})(M),Q.lightsStateVersion=pe,Q.needsLights&&(Se.ambientLightColor.value=J.state.ambient,Se.sunLights.value=J.state.sun,Se.sunLightShadows.value=J.state.sunShadow,Se.directionalLights.value=J.state.directional,Se.directionalLightShadows.value=J.state.directionalShadow,Se.spotLights.value=J.state.spot,Se.spotLightShadows.value=J.state.spotShadow,Se.rectAreaLights.value=J.state.rectArea,Se.ltc_1.value=J.state.rectAreaLTC1,Se.ltc_2.value=J.state.rectAreaLTC2,Se.pointLights.value=J.state.point,Se.pointLightShadows.value=J.state.pointShadow,Se.hemisphereLights.value=J.state.hemi,Se.sunShadowMatrix.value=J.state.sunShadowMatrix,Se.sunShadowCascade.value=J.state.sunShadowCascade,Se.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Se.spotLightMatrix.value=J.state.spotLightMatrix,Se.spotLightMap.value=J.state.spotLightMap,Se.pointShadowMatrix.value=J.state.pointShadowMatrix),Q.numLightProbeGrids=Pn(R.state.lightProbeGridArray),Q.currentProgram=Je,Q.uniformsList=null,Je}function Ln(M){if(M.uniformsList===null){let F=M.currentProgram.getUniforms();M.uniformsList=Ua.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function Nn(M,F){let X=ce.get(M);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function In(M){let F=ce.get(M);return(F.__readFormat!==M.format||F.__readType!==M.type)&&(F.__readFormat=M.format,F.__readType=M.type,F.__formatReadable=se.textureFormatReadable(M.format),F.__typeReadable=se.textureTypeReadable(M.type)),F}Ui.setAnimationLoop(function(M){rs&&rs(M)}),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(M){rs=M,pt.setAnimationLoop(M),M===null?Ui.stop():Ui.start()},pt.addEventListener("sessionstart",Tn),pt.addEventListener("sessionend",wn),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){Re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;P!==null&&P.renderStart(M,F);let X=pt.enabled===!0&&pt.isPresenting===!0,Q=D!==null&&(O===null||X)&&D.begin(L,O);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(F),F=pt.getCamera()),M.isScene===!0&&M.onBeforeRender(L,M,F,O),R=ut.get(M,N.length),R.init(F),R.state.textureUnits=Me.getTextureUnits(),N.push(R),A.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?G.setFromArrayCamera(F):T.setFromProjectionMatrix(A,ji,F.reversedDepth),v=this.localClippingEnabled,g=ve.init(this.clippingPlanes,v),b=gt.get(M,w.length),b.init(),w.push(b),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let le=L.xr.getDepthSensingMesh();le!==null&&as(le,F,-1/0,L.sortObjects)}as(M,F,0,L.sortObjects),b.finish(),P!==null&&P.updateLights(R.state.lightsArray),L.sortObjects===!0&&b.sort(Ee,be),($=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1)&&Pe.addToRenderList(b,M),this.info.autoReset===!0&&this.info.reset(),g===!0&&ve.beginShadows();let J=R.state.shadowsArray;if(We.render(J,M,F),g===!0&&ve.endShadows(),(Q&&D.hasRenderPass())===!1){let le=b.opaque,pe=b.transmissive;if(R.setupLights(),F.isArrayCamera){let me=F.cameras;if(pe.length>0)for(let xe=0,Ie=me.length;xe<Ie;xe++)Rn(le,pe,M,me[xe]);$&&Pe.render(M);for(let xe=0,Ie=me.length;xe<Ie;xe++){let ke=me[xe];An(b,M,ke,ke.viewport)}}else pe.length>0&&Rn(le,pe,M,F),$&&Pe.render(M),An(b,M,F)}O!==null&&k===0&&(Me.updateMultisampleRenderTarget(O),Me.updateRenderTargetMipmap(O)),Q&&D.end(L),M.isScene===!0&&M.onAfterRender(L,M,F),Lt.resetDefaultState(),Y=-1,fe=null,N.pop(),N.length>0?(R=N[N.length-1],Me.setTextureUnits(R.state.textureUnits),g===!0&&ve.setGlobalState(L.clippingPlanes,R.state.camera)):R=null,w.pop(),b=w.length>0?w[w.length-1]:null,P!==null&&P.renderEnd()},this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(M,F,X){let Q=ce.get(M);Q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ce.get(M.texture).__webglTexture=F,ce.get(M.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:X,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,F){let X=ce.get(M);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(M,F=0,X=0){O=M,V=F,k=X;let Q=null,J=!1,le=!1;if(M){let pe=ce.get(M);if(pe.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(E.FRAMEBUFFER,pe.__webglFramebuffer),ue.copy(M.viewport),K.copy(M.scissor),ee=M.scissorTest,ie.viewport(ue),ie.scissor(K),ie.setScissorTest(ee),Y=-1;return}if(pe.__webglFramebuffer===void 0)Me.setupRenderTarget(M);else if(pe.__hasExternalTextures)Me.rebindTextures(M,ce.get(M.texture).__webglTexture,ce.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ie=M.depthTexture;if(pe.__boundDepthTexture!==Ie){if(Ie!==null&&ce.has(Ie)&&(M.width!==Ie.image.width||M.height!==Ie.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(M)}}let me=M.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(le=!0);let xe=ce.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Q=Array.isArray(xe[F])?xe[F][X]:xe[F],J=!0):Q=M.samples>0&&Me.useMultisampledRTT(M)===!1?ce.get(M).__webglMultisampledFramebuffer:Array.isArray(xe)?xe[X]:xe,ue.copy(M.viewport),K.copy(M.scissor),ee=M.scissorTest}else ue.copy(ze).multiplyScalar(Te).round(),K.copy(te).multiplyScalar(Te).round(),ee=W;if(X!==0&&(Q=H),ie.bindFramebuffer(E.FRAMEBUFFER,Q)&&ie.drawBuffers(M,Q),ie.viewport(ue),ie.scissor(K),ie.setScissorTest(ee),J){let pe=ce.get(M.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+F,pe.__webglTexture,X)}else if(le){let pe=F;for(let me=0;me<M.textures.length;me++){let xe=ce.get(M.textures[me]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+me,xe.__webglTexture,X,pe)}}else if(M!==null&&X!==0){let pe=ce.get(M.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,pe.__webglTexture,X)}Y=-1},this.readRenderTargetPixels=function(M,F,X,Q,J,le,pe,me=0){if(!(M&&M.isWebGLRenderTarget)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=ce.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&pe!==void 0&&(xe=xe[pe]),Array.isArray(xe)&&(xe=xe[0]),xe){let Ie=ie.getBoundFramebuffer(E.READ_FRAMEBUFFER);ie.bindFramebuffer(E.READ_FRAMEBUFFER,xe);try{let ke=M.textures[me],Je=ke.format,Se=ke.type;M.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+me);let Ge=In(ke);if(Ge.__formatReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-Q&&X>=0&&X<=M.height-J&&E.readPixels(F,X,Q,J,St.convert(Je),St.convert(Se),le)}finally{ie.bindFramebuffer(E.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(M,F,X,Q,J,le,pe,me=0){if(!(M&&M.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=ce.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&pe!==void 0&&(xe=xe[pe]),Array.isArray(xe)&&(xe=xe[0]),xe){if(F>=0&&F<=M.width-Q&&X>=0&&X<=M.height-J){let Ie=ie.getBoundFramebuffer(E.READ_FRAMEBUFFER);ie.bindFramebuffer(E.READ_FRAMEBUFFER,xe);let ke=M.textures[me],Je=ke.format,Se=ke.type;M.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+me);let Ge=In(ke);if(Ge.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,ct),E.bufferData(E.PIXEL_PACK_BUFFER,le.byteLength,E.STREAM_READ),E.readPixels(F,X,Q,J,St.convert(Je),St.convert(Se),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),ie.bindFramebuffer(E.READ_FRAMEBUFFER,Ie);let lt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await(function(Ye,Ke,tt){return new Promise(function(bt,Ce){function Ne(){switch(Ye.clientWaitSync(Ke,Ye.SYNC_FLUSH_COMMANDS_BIT,0)){case Ye.WAIT_FAILED:Ce();break;case Ye.TIMEOUT_EXPIRED:setTimeout(Ne,tt);break;default:bt()}}setTimeout(Ne,tt)})})(E,lt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,ct),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,le),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer(ct),E.deleteSync(lt),le}throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,F=null,X=0){let Q=2**-X,J=Math.floor(M.image.width*Q),le=Math.floor(M.image.height*Q),pe=F===null?0:F.x,me=F===null?0:F.y;Me.setTexture2D(M,0),ie.activeTexture(E.TEXTURE0),E.copyTexSubImage2D(E.TEXTURE_2D,X,0,0,pe,me,J,le),ie.unbindTexture()},this.copyTextureToTexture=function(M,F,X=null,Q=null,J=0,le=0){let pe,me,xe,Ie,ke,Je,Se,Ge,ct,lt=M.isCompressedTexture?M.mipmaps[le]:M.image;if(X!==null)pe=X.max.x-X.min.x,me=X.max.y-X.min.y,xe=X.isBox3?X.max.z-X.min.z:1,Ie=X.min.x,ke=X.min.y,Je=X.isBox3?X.min.z:0;else{let $t=2**-J;pe=Math.floor(M.width*$t),me=Math.floor(M.height*$t),xe=M.isDataArrayTexture?lt.depth:M.isData3DTexture?Math.floor(lt.depth*$t):1,Je=ke=Ie=0}Q===null?ct=Ge=Se=0:(Se=Q.x,Ge=Q.y,ct=Q.z);let Ye=St.convert(F.format),Ke=St.convert(F.type),tt;F.isData3DTexture?(Me.setTexture3D(F,0),tt=E.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Me.setTexture2DArray(F,0),tt=E.TEXTURE_2D_ARRAY):(Me.setTexture2D(F,0),tt=E.TEXTURE_2D),ie.activeTexture(E.TEXTURE0),ie.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,F.flipY),ie.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ie.pixelStorei(E.UNPACK_ALIGNMENT,F.unpackAlignment);let bt=ie.getParameter(E.UNPACK_ROW_LENGTH),Ce=ie.getParameter(E.UNPACK_IMAGE_HEIGHT),Ne=ie.getParameter(E.UNPACK_SKIP_PIXELS),Wt=ie.getParameter(E.UNPACK_SKIP_ROWS),ss=ie.getParameter(E.UNPACK_SKIP_IMAGES);ie.pixelStorei(E.UNPACK_ROW_LENGTH,lt.width),ie.pixelStorei(E.UNPACK_IMAGE_HEIGHT,lt.height),ie.pixelStorei(E.UNPACK_SKIP_PIXELS,Ie),ie.pixelStorei(E.UNPACK_SKIP_ROWS,ke),ie.pixelStorei(E.UNPACK_SKIP_IMAGES,Je);let Ar=M.isDataArrayTexture||M.isData3DTexture,Rr=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){let $t=ce.get(M),$i=ce.get(F),ui=ce.get($t.__renderTarget),ns=ce.get($i.__renderTarget);ie.bindFramebuffer(E.READ_FRAMEBUFFER,ui.__webglFramebuffer),ie.bindFramebuffer(E.DRAW_FRAMEBUFFER,ns.__webglFramebuffer);for(let Qi=0;Qi<xe;Qi++)Ar&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ce.get(M).__webglTexture,J,Je+Qi),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ce.get(F).__webglTexture,le,ct+Qi)),E.blitFramebuffer(Ie,ke,Ie+pe,ke+me,Se,Ge,Se+pe,Ge+me,E.DEPTH_BUFFER_BIT,E.NEAREST);ie.bindFramebuffer(E.READ_FRAMEBUFFER,null),ie.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(J!==0||M.isRenderTargetTexture||ce.has(M)){let $t=ce.get(M),$i=ce.get(F);ie.bindFramebuffer(E.READ_FRAMEBUFFER,q),ie.bindFramebuffer(E.DRAW_FRAMEBUFFER,Z);for(let ui=0;ui<xe;ui++)Ar?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,$t.__webglTexture,J,Je+ui):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,$t.__webglTexture,J),Rr?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,$i.__webglTexture,le,ct+ui):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,$i.__webglTexture,le),J===0?Rr?E.copyTexSubImage3D(tt,le,Se,Ge,ct+ui,Ie,ke,pe,me):E.copyTexSubImage2D(tt,le,Se,Ge,Ie,ke,pe,me):E.blitFramebuffer(Ie,ke,Ie+pe,ke+me,Se,Ge,Se+pe,Ge+me,E.COLOR_BUFFER_BIT,E.NEAREST);ie.bindFramebuffer(E.READ_FRAMEBUFFER,null),ie.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Rr?M.isDataTexture||M.isData3DTexture?E.texSubImage3D(tt,le,Se,Ge,ct,pe,me,xe,Ye,Ke,lt.data):F.isCompressedArrayTexture?E.compressedTexSubImage3D(tt,le,Se,Ge,ct,lt.width,lt.height,xe,Ye,lt.data):E.texSubImage3D(tt,le,Se,Ge,ct,pe,me,xe,Ye,Ke,lt):M.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,le,Se,Ge,pe,me,Ye,Ke,lt.data):M.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,le,Se,Ge,lt.width,lt.height,Ye,lt.data):E.texSubImage2D(E.TEXTURE_2D,le,Se,Ge,pe,me,Ye,Ke,lt);ie.pixelStorei(E.UNPACK_ROW_LENGTH,bt),ie.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ce),ie.pixelStorei(E.UNPACK_SKIP_PIXELS,Ne),ie.pixelStorei(E.UNPACK_SKIP_ROWS,Wt),ie.pixelStorei(E.UNPACK_SKIP_IMAGES,ss),le===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&E.generateMipmap(tt),ie.unbindTexture()},this.initRenderTarget=function(M){ce.get(M).__webglFramebuffer===void 0&&Me.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Me.setTextureCube(M,0):M.isData3DTexture?Me.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Me.setTexture2DArray(M,0):Me.setTexture2D(M,0),ie.unbindTexture()},this.resetState=function(){V=0,k=0,O=null,ie.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}},kr=new I;function Bt(e,t,i,r,a,s){let n=2*Math.PI*a/4,o=Math.max(s-2*a,0),h=Math.PI/4;kr.copy(t),kr[r]=0,kr.normalize();let l=.5*n/(n+o),u=1-kr.angleTo(e)/h;return Math.sign(kr[i])===1?u*l:o/(n+o)+l+l*(1-u)}var zp=class xh extends Ja{constructor(t=1,i=1,r=1,a=2,s=.1){let n=a*2+1;if(s=Math.min(t/2,i/2,r/2,s),super(1,1,1,n,n,n),this.type="RoundedBoxGeometry",this.parameters={width:t,height:i,depth:r,segments:a,radius:s},n===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let h=new I,l=new I,u=new I(t,i,r).divideScalar(2).subScalar(s),c=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=c.length/6,_=new I,x=.5/n;for(let m=0,S=0;m<c.length;m+=3,S+=2)switch(h.fromArray(c,m),l.copy(h),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),c[m+0]=u.x*Math.sign(h.x)+l.x*s,c[m+1]=u.y*Math.sign(h.y)+l.y*s,c[m+2]=u.z*Math.sign(h.z)+l.z*s,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/p)){case 0:_.set(1,0,0),f[S+0]=Bt(_,l,"z","y",s,r),f[S+1]=1-Bt(_,l,"y","z",s,i);break;case 1:_.set(-1,0,0),f[S+0]=1-Bt(_,l,"z","y",s,r),f[S+1]=1-Bt(_,l,"y","z",s,i);break;case 2:_.set(0,1,0),f[S+0]=1-Bt(_,l,"x","z",s,t),f[S+1]=Bt(_,l,"z","x",s,r);break;case 3:_.set(0,-1,0),f[S+0]=1-Bt(_,l,"x","z",s,t),f[S+1]=1-Bt(_,l,"z","x",s,r);break;case 4:_.set(0,0,1),f[S+0]=1-Bt(_,l,"x","y",s,t),f[S+1]=1-Bt(_,l,"y","x",s,i);break;case 5:_.set(0,0,-1),f[S+0]=Bt(_,l,"x","y",s,t),f[S+1]=1-Bt(_,l,"y","x",s,i)}}static fromJSON(t){return new xh(t.width,t.height,t.depth,t.segments,t.radius)}},js=new Map,yh=(e,t={})=>{let i=e+JSON.stringify(t);return js.has(i)||js.set(i,new nn({color:e,roughness:.78,...t})),js.get(i)},ri=(e,t=1)=>yh(e,{emissive:e,emissiveIntensity:t}),Mt=(e,t,i=0,r=0,a=0)=>{let s=new li(e,typeof t=="string"?yh(t):t);return s.position.set(i,r,a),s.castShadow=s.receiveShadow=!0,s},we=(e,t,i,r,a,s,n,o=.06)=>Mt(new zp(e,t,i,3,Math.min(o,e/2.1,t/2.1,i/2.1)),r,a,s,n),mt=(e,t,i,r,a,s,n,o=28)=>Mt(new Bl(e,t,i,o),r,a,s,n),Jt=(e,t,i,r,a)=>Mt(new uc(e,28,20),t,i,r,a),et=(...e)=>{let t=new Li;return t.add(...e),t},ai=(e,t=0,i=0,r=0)=>(e.rotation.set(t,i,r),e);function Vi(e,t,i,r=128){let a=document.createElement("canvas");a.width=e*r,a.height=t*r,i(a.getContext("2d"),a.width,a.height);let s=new ju(a);return s.colorSpace=zt,s.anisotropy=4,new li(new vn(e,t),new pn({map:s}))}var Ct=(e,t,...i)=>{e.fillStyle=t,e.fillRect(...i)},Gr=(e,t,i,r)=>et(we(e,.12,t,r,0,i,0),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,s])=>we(.1,i,.1,r,a*(e/2-.12),i/2,s*(t/2-.12)))),Kt="#a4643a",it="#1d1638",Ut="#fbf7ff",dt="#f2433c",Zt="#ffc93c",fr="#3fd6d0",ul="#3157e8",kp={kaya:["talk",-1.9,0,.5,()=>{let e=et(we(2,.5,1,dt,0,.35,0,.16),we(2,.9,.3,dt,0,.75,-.42,.16),we(.3,.7,1,dt,-1,.5,0,.14),we(.3,.7,1,dt,1,.5,0,.14)),t=et(we(.62,1.15,.08,it,0,0,0,.08)),i=Vi(.52,1.02,(r,a,s)=>{Ct(r,"#e9fbf4",0,0,a,s),[[.08,.1,.6,"#fff"],[.3,.28,.62,"#8ff0c0"],[.08,.46,.5,"#fff"],[.22,.64,.7,"#8ff0c0"]].forEach(([n,o,h,l])=>{r.fillStyle=l,r.beginPath(),r.roundRect(n*a,o*s,h*a,s*.12,8),r.fill()})});return i.position.z=.045,t.add(i),t.position.set(.1,1.05,.1),ai(t,-.18,.12,.1),e.add(t),e},1.9],"lab-assistant":["talk",.2,0,-1.6,()=>{let e=et(mt(.38,.42,1.1,Kt,0,.55,0),mt(.33,.36,.75,it,0,1.5,0)),t=Mt(new qa(.33,.045,12,40),ri(fr,1.6),0,1.88,0);return t.rotation.x=Math.PI/2,e.add(t),e.userData.ring=t,e},2.35],"lab-notes":["talk",1.35,0,.9,()=>{let e=Gr(1.1,.9,.95,Kt),t=et(we(.72,.1,.56,Zt,0,0,0,.03),we(.66,.06,.5,Ut,0,.06,0,.02),ai(mt(.028,.028,.6,dt,.2,.12,.02),0,.4,Math.PI/2));return t.position.set(0,1.08,0),t.rotation.y=.3,e.add(t),e},1.65],"lab-browser":["talk",2.25,0,-1.25,()=>{let e=Gr(1.2,.8,1.15,Ut),t=et(we(.95,.06,.6,"#c9c4da",0,0,.1,.02)),i=et(we(.95,.66,.05,"#c9c4da",0,0,0,.03)),r=Vi(.87,.56,(a,s,n)=>{Ct(a,"#fff",0,0,s,n),Ct(a,ul,0,0,s,n*.18),Ct(a,"#dfe5fb",s*.08,n*.3,s*.84,n*.12),Ct(a,"#dfe5fb",s*.08,n*.5,s*.6,n*.12),Ct(a,dt,s*.6,n*.74,s*.32,n*.16)});return r.position.z=.03,i.add(r),i.position.set(0,.34,-.2),i.rotation.x=-.16,t.add(i),t.position.y=1.25,e.add(t),e},2.25],"idea-pipeline":["build",-1.7,0,.3,()=>{let e=Gr(2.1,1.1,1,Kt);e.add(we(.5,.3,.5,it,-.6,1.2,0));let t=et(we(.18,.95,.18,Zt,0,.47,0,.07)),i=et(we(.15,.8,.15,Zt,0,.4,0,.06),we(.34,.1,.14,it,0,.84,0,.03));return i.position.y=.92,i.rotation.z=-1.9,t.add(Jt(.14,it,0,.93,0),i),t.position.set(-.6,1.3,0),t.rotation.z=.1,e.add(t),e.userData.arm=t,[[dt,.35,1.2],[fr,.72,1.2],[Ut,.53,1.52]].forEach(([r,a,s])=>e.add(we(.32,.3,.32,r,a,s,.05))),e.userData.block=e.children.at(-1),e},2.75],"lab-medic":["build",.55,1.35,-2.25,()=>et(we(1.1,1.2,.32,Ut,0,.6,0),we(.66,.2,.06,dt,0,.62,.18,.03),we(.2,.66,.06,dt,0,.62,.18,.03)),1.55],labwatch:["build",1.75,0,-.5,()=>{let e=Gr(2,.8,1,it);return[[-.62,.35],[.62,-.35]].forEach(([t,i],r)=>{let a=et(we(1.12,.78,.07,it,0,0,0,.04)),s=Vi(1.02,.68,(n,o,h)=>{Ct(n,"#12103a",0,0,o,h),r?[.4,.7,.5,.9,.65,.8].forEach((l,u)=>Ct(n,u===3?"#ffc93c":"#3fd6d0",o*(.08+u*.145),h*(.92-l*.75),o*.1,h*l*.75)):(n.strokeStyle="#ffc93c",n.lineWidth=5,n.beginPath(),[.7,.5,.6,.3,.4,.15,.25].forEach((l,u)=>n.lineTo(o*(.06+u*.147),h*(l+.1))),n.stroke())});s.position.z=.04,a.add(s),a.position.set(t,1.62,-.05),a.rotation.y=i,e.add(a,we(.08,.4,.08,it,t,1.18,-.08))}),e},2.3],"flight-deals":["scout",-2.05,0,.6,()=>{let e=et(ai(mt(.2,.27,1.5,Ut,0,0,0),0,0,Math.PI/2),ai(mt(.29,.29,.12,Zt,-.78,0,0),0,0,Math.PI/2),ai(mt(.1,.1,.3,it,.85,0,0),0,0,Math.PI/2));e.position.y=1.65,e.rotation.z=-.5;let t=et(e,...[0,2.1,4.2].map(i=>{let r=mt(.04,.05,1.65,Kt,Math.cos(i)*.3,.8,Math.sin(i)*.3);return r.rotation.set(-Math.sin(i)*.36,0,Math.cos(i)*.36),r}));return t.rotation.y=-.3,t},2.55],"price-scout":["scout",-.55,0,-1.4,()=>{let e=et(we(.95,1.05,.55,Zt,0,.53,0,.05));[-.2,.2].forEach(()=>0);let t=Mt(new qa(.24,.04,10,30,Math.PI),it,0,1.03,0),i=et(we(.5,.34,.04,dt,0,0,0,.04)),r=Vi(.4,.24,(a,s,n)=>{Ct(a,dt,0,0,s,n),a.fillStyle="#fff",a.font=`800 ${n*.95}px sans-serif`,a.textAlign="center",a.fillText("-30%",s/2,n*.84,s)},256);return r.position.z=.025,i.add(r),i.position.set(.18,.62,.33),i.rotation.z=-.15,e.add(t,i),e},1.6],"series-watch":["scout",.55,1.5,-2.3,()=>{let e=et(we(1.15,.72,.1,it,0,.36,0,.03)),t=et(...[0,1,2,3].map(i=>we(.28,.17,.11,i%2?it:Ut,-.43+i*.288,0,0,.01)));return t.position.set(0,.84,0),t.rotation.z=.16,e.add(t),e.userData.clap=t,e},1.3],"game-alerts":["scout",1.05,0,.3,()=>{let e=et(we(.95,2.05,.8,"#7a3bf0",0,1.03,0,.08),ai(we(.95,.1,.5,it,0,1.02,.55),.3)),t=Vi(.72,.56,(i,r,a)=>{Ct(i,"#0d0830",0,0,r,a),[[.2,.25,fr],[.45,.25,dt],[.7,.25,Zt],[.33,.45,dt],[.58,.45,fr],[.45,.8,"#fff"]].forEach(([s,n,o])=>Ct(i,o,s*r,n*a,r*.1,a*.1))});return t.position.set(0,1.5,.41),e.add(t,mt(.03,.03,.22,Ut,-.2,1.2,.58),Jt(.08,dt,-.2,1.32,.58),mt(.06,.06,.05,Zt,.15,1.12,.6),we(.85,.2,.1,Zt,0,1.92,.4)),e.rotation.y=-.35,e},2.4],paywatch:["scout",2.4,0,-.9,()=>{let e=et(mt(.09,.12,1.25,Kt,0,.62,0),we(.62,.5,.85,ul,0,1.45,0,.16),we(.05,.3,.07,dt,.34,1.65,-.2,.02)),t=we(.46,.04,.5,Ut,0,1.5,.5,.01);return e.add(t),e.rotation.y=-.35,e},2.05],redditcast:["side",-.3,0,.9,()=>{let e=Gr(1.5,.8,.9,Kt);return[-.4,.4].forEach((t,i)=>{let r=et(mt(.18,.2,.06,it,0,0,0),mt(.025,.025,.5,it,0,.25,0),Mt(new rn(.13,.2,8,20),i?dt:fr,0,.64,0));r.position.set(t,1,0),r.rotation.z=t*-.3,e.add(r)}),e},2.1],subs:["side",-1.75,0,-1.8,()=>{let e=et(we(2.3,.55,.6,it,0,.28,0),we(2.2,1.35,.1,it,0,1.45,0,.04)),t=Vi(2.08,1.22,(i,r,a)=>{let s=i.createLinearGradient(0,0,0,a);s.addColorStop(0,"#ff8a5c"),s.addColorStop(1,"#7a3bf0"),i.fillStyle=s,i.fillRect(0,0,r,a),i.fillStyle="#ffe9a8",i.beginPath(),i.arc(r*.7,a*.42,a*.16,0,7),i.fill(),i.fillStyle="#2b1160",i.beginPath(),i.moveTo(0,a*.75),i.lineTo(r*.3,a*.4),i.lineTo(r*.55,a*.72),i.lineTo(r*.8,a*.5),i.lineTo(r,a*.7),i.lineTo(r,a),i.lineTo(0,a),i.fill(),i.fillStyle="#fff",i.font=`700 ${a*.105}px sans-serif`,i.textAlign="center",i.fillText("Voltamos para casa?",r/2,a*.9)});return t.position.set(0,1.45,.055),e.add(t),e},2.4],watchlist:["side",-2.25,0,.85,()=>{let e=et(mt(.3,.3,.08,Kt,0,.62,0),mt(.05,.07,.6,Kt,0,.3,0),mt(.22,.22,.04,Kt,0,.02,0),mt(.22,.22,.5,Ut,0,.91,0));for(let t=0;t<8;t++){let i=t*Math.PI/4;e.add(ai(we(.075,.5,.016,dt,Math.sin(i)*.222,.91,Math.cos(i)*.222,.006),0,i,0))}return[[0,0,.1],[.1,.05,0],[-.1,.04,.02],[.05,-.1,.01],[-.07,-.09,0],[.12,-.04,-.02],[-.13,.08,-.02],[.03,.12,.02]].forEach(([t,i,r])=>e.add(Jt(.068,"#fff1c7",t,1.2+r,i))),e},1.6],"personal-hub":["side",1.15,1.55,-2.38,()=>{let e=Vi(1.3,1.1,(t,i,r)=>{Ct(t,"#fff",0,0,i,r),Ct(t,dt,0,0,i,r*.2);for(let a=0;a<12;a++)Ct(t,["#dfe5fb","#3fd6d0","#ffc93c"][a%3],i*(.07+a%4*.225),r*(.29+(a/4|0)*.225),i*.18,r*.16)});return e.position.set(0,.55,.05),et(we(1.36,1.16,.06,it,0,.55,0,.02),e)},1.4],"home-dns":["side",2.1,0,-.6,()=>{let e=et(we(.8,1.05,.6,Kt,0,.53,0),we(.72,.18,.46,Ut,0,1.15,0,.05));[-.25,.25].forEach(i=>e.add(ai(mt(.025,.025,.6,it,i*1.3,1.5,-.15),0,0,-i*.6)));let t=new gn;return t.moveTo(0,.3),t.quadraticCurveTo(.2,.3,.25,.22),t.quadraticCurveTo(.26,-.15,0,-.3),t.quadraticCurveTo(-.26,-.15,-.25,.22),t.quadraticCurveTo(-.2,.3,0,.3),e.add(Mt(new Zl(t,{depth:.06,bevelSize:.02,bevelThickness:.02}),ri(fr,.5),0,1.58,.1)),e},2.15]},Ri={build:[-4.3,4.4,"#19a59a"],scout:[4.3,4.4,"#3d63f2"],side:[-4.3,0,"#f0a92b"],talk:[4.3,0,"#ff7a59"]},cl={night:{sky:"#23124d",ground:"#2f1c66",amb:.5,hemi:"#8d7bff",sun:.55,sunC:"#a9a0ff",lamp:34},day:{sky:"#ff9eb0",ground:"#ff7f97",amb:1.5,hemi:"#fff1e8",sun:2.6,sunC:"#fff2d6",lamp:7}};function Gp(e,t){let i=new Bp({canvas:e,antialias:!0,powerPreference:"low-power"});i.shadowMap.enabled=!0,i.shadowMap.type=1,i.toneMapping=4,i.toneMappingExposure=1.12;let r=new Uu,a=new kt(28,1,1,120),s=new Li;r.add(s);let n=new Rc("#fff","#5b3b7a",1),o=new Lc("#fff",1);o.position.set(9,17,16),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-12,right:12,top:13,bottom:-8,far:50}),o.shadow.bias=-6e-4,o.shadow.normalBias=.03,r.add(n,o),r.fog=new Du("#000",34,70);let h=Mt(new zs(60,48),new nn({roughness:1}),0,-.42,0);h.rotation.x=-Math.PI/2,r.add(h);let l="#efe7ff",u={},c={},d=[];s.add(we(15.2,.4,6,l,0,-.2,0),we(15.2,.3,5.6,l,0,4.2,-.1),we(15.2,.3,5.6,l,0,8.6,-.1),we(15.2,8.9,.3,l,0,4.3,-2.75),we(.3,8.9,5.5,l,-7.45,4.3,-.1),we(.3,8.9,5.5,l,7.45,4.3,-.1)),[-1.2,1.2].forEach(W=>s.add(we(.22,8.7,5.3,l,W,4.3,-.1))),s.add(we(2.2,8.5,.1,"#1d1638",0,4.35,-2.55,.01),we(.05,8.5,5,"#1d1638",-1.07,4.35,-.15,.01),we(.05,8.5,5,"#1d1638",1.07,4.35,-.15,.01));let f=W=>ai(we(8.75,.32,6.3,dt,W*4,10.15,-.1,.1),0,0,-W*.4);s.add(f(1),f(-1));let p=new gn;p.moveTo(-7.4,0),p.lineTo(7.4,0),p.lineTo(0,3.1),s.add(Mt(new Zl(p,{depth:.2,bevelEnabled:!1}),l,0,8.7,2.2));let _=Mt(new zs(.75,40),ri(Zt,.9),0,9.95,2.42);s.add(_,Mt(new qa(.78,.09,12,44),Ut,0,9.95,2.42),we(1.1,1.9,1.1,l,4.4,11.1,-1));let x=et(Mt(new rn(.2,.3,8,18),it,0,.33,0),Jt(.19,it,0,.8,.05),Mt(new ks(.07,.15,4),it,-.1,.98,.05),Mt(new ks(.07,.15,4),it,.1,.98,.05),Jt(.03,ri(Zt,1.5),-.07,.83,.22),Jt(.03,ri(Zt,1.5),.07,.83,.22)),m=Mt(new qa(.24,.05,8,20,3.4),it,.28,.3,-.05);x.add(m),x.position.set(-4.2,10.08,1.6),x.scale.setScalar(1.25),s.add(x),[[-10.2,1.25,"#2fbf87"],[10.4,1,"#1fa37a"],[12.2,.7,"#2fbf87"]].forEach(([W,T,G])=>{let g=et(mt(.18,.24,1.6,Kt,0,.6,0),Jt(1.15,G,0,2.3,0),Jt(.8,G,.7,1.8,.3));g.scale.setScalar(T),g.position.set(W,-.3,-.5),r.add(g)}),Object.entries(Ri).forEach(([W,[T,G,g]])=>{let v=new Li;v.position.set(T,G,0),v.add(we(5.95,4,.08,g,0,2,-2.56,.01),we(.06,4,5.1,g,T<0?-2.97:2.97,2,-.1,.01),we(5.95,.1,5.2,"#c98352",0,.02,0,.01),we(3.6,.05,2.2,Ut,0,.09,.5,.02));let A=et(mt(.02,.02,.55,it,0,3.75,0),Mt(new ks(.42,.34,28,1,!0),new nn({color:it,side:2}),0,3.4,0),Jt(.13,ri("#ffe2a0",2.4),0,3.28,0));A.position.z=.3,v.add(A);let z=new Oo("#ffd9a0",20,9,1.7);z.position.set(0,3,.9),v.add(z),u[W]=z,s.add(v)});let S=new Li,y=([W,T])=>new I((W-80)/62,(90-T)/62,0),b=(W,T,G,g)=>{let v=T.clone().sub(W),A=mt(G,G,v.length(),g,0,0,0,10);return A.position.copy(W).addScaledVector(v,.5),A.quaternion.setFromUnitVectors(new I(0,1,0),v.normalize()),A},R=[[146,46],[146,32],[102,32],[58,32],[14,32],[49,61],[84,90],[49,119],[14,148],[58,148],[102,148],[146,148],[146,134]].map(y),w=[[120,44],[80,44],[40,44],[60,90],[40,136],[80,136],[120,136]].map(y),N=ri("#4d8bff",1.1),D=ri("#7ff6f2",2);[R,w].forEach(W=>W.forEach((T,G)=>{G&&S.add(b(W[G-1],T,.035,N)),S.add(Jt(.065,D,T.x,T.y,T.z))})),[[0,0],[2,1],[3,1],[4,2],[5,3],[6,3],[7,3],[8,4],[9,5],[10,6]].forEach(([W,T])=>S.add(b(R[W],w[T],.02,N))),S.scale.setScalar(.88),S.position.set(0,4.75,1.6),s.add(S);let L=new Oo("#5fe0ff",18,7,1.6);L.position.set(0,4.6,2.2),s.add(L);let B=[];Object.entries(kp).forEach(([W,[T,G,g,v,A,z]])=>{let[U,j]=Ri[T],$=A();$.position.set(U+G,j+g+.07,v),$.userData.id=W,s.add($),$.traverse(ie=>{ie.userData.id=W,ie.isMesh&&d.push(ie)}),c[W]={g:$,room:T,top:new I(U+G,j+g+z,v),mid:new I(U+G,j+g+z*.5,v)};let C=Math.sign(U),E=j+3.92,_e=new Gl([new I(0,4.75,1.6),new I(C*.6,(4.75+E)/2+.3,1.9),new I(C*1.25,E,2.3),new I(U+G*.8,E-.12,1.6),new I(U+G,E-.5,v+.2),new I(U+G,j+g+z-.1,v)],!1,"centripetal"),ye=Mt(new cc(_e,70,.022,6),ri("#7ff6f2",.9));ye.castShadow=!1;let se=Jt(.09,ri("#ffffff",2.5),0,0,0);se.castShadow=!1,s.add(ye,se),B.push({path:_e,dot:se,off:B.length*.37%1})});let P=et(ai(Mt(new rn(.16,.9,8,16),Ut),0,0,Math.PI/2),we(.34,.05,1.7,dt,0,0,0,.02),we(.2,.4,.05,dt,-.5,.2,0,.02));r.add(P);let H=new Pt;H.setAttribute("position",new Ze(Array.from({length:260},(W,T)=>{let G=T*2.399,g=22+T*7.3%20;return[Math.cos(G)*g,3+T*3.7%24,-20-T%9]}).flat(),3));let q=new Xu(H,new Ll({color:"#fff",size:.14,fog:!1}));r.add(q);let Z=new li(new zs(1.7,48),new pn({fog:!1,toneMapped:!1}));Z.position.set(11,14,-18),r.add(Z);let V={pos:new I(3,7,40),look:new I(0,5,0)},k={pos:V.pos.clone(),look:V.look.clone()},O=null,Y="all",fe=null,ue="night",K=1,ee=1,ge=!1;function de(){let W=ge?K/(ee*.52):K*.6/ee;if(fe){let T=c[fe].mid;k.look.copy(T),k.pos.set(T.x+(T.x>0?-1.6:1.6),T.y+1.1,T.z+(ge?10:8.5)),O=c[fe].room}else if(Ri[Y]){let[T,G]=Ri[Y],g=Math.max(9.6,14.4/W);k.look.set(T,G+1.9,0),k.pos.set(T*.55,G+3,g+1.5),O=Y}else{let T=Math.max(29,38/W);k.look.set(0,ge?5:5.4,0),k.pos.set(Y==="end"?-9:6,Y==="end"?9:7.4,T),O=null}t.still&&(V.pos.copy(k.pos),V.look.copy(k.look))}function ae(){K=e.clientWidth,ee=e.clientHeight,ge=K<860,i.setPixelRatio(Math.min(devicePixelRatio||1,1.75)),i.setSize(K,ee,!1),a.aspect=K/ee,ge?a.setViewOffset(K,ee,0,ee*.22,K,ee):a.setViewOffset(K,ee,-K*.19,0,K,ee),a.updateProjectionMatrix(),de(),Ee(performance.now(),1)}function re(W){ue=W;let T=cl[W];r.background=new qe(T.sky),r.fog.color.set(T.sky),h.material.color.set(T.ground),n.color.set(T.hemi),n.intensity=T.amb,o.intensity=T.sun,o.color.set(T.sunC),q.visible=W==="night",Z.material.color.set(W==="night"?"#fff3c9":"#fff7e0"),t.still&&Ee(0,1)}let Te=new I;function Ee(W,T){V.pos.lerp(k.pos,T),V.look.lerp(k.look,T),a.position.copy(V.pos),a.lookAt(V.look),Object.entries(u).forEach(([A,z])=>{let U=cl[ue].lamp*(!O||O===A?1.25:.45);z.intensity+=(U-z.intensity)*T});let G=W/1e3;S.rotation.y=Math.sin(G*.5)*.55,S.position.y=4.75+Math.sin(G*.9)*.08,m.rotation.z=Math.sin(G*1.6)*.3,B.forEach(A=>A.dot.position.copy(A.path.getPointAt((G*.16+A.off)%1)));let g=c["idea-pipeline"].g.userData;g.arm.rotation.z=.1+Math.sin(G*1.3)*.28,g.arm.rotation.y=Math.sin(G*.65)*.4,g.block.position.y=1.52+Math.max(0,Math.sin(G*1.3))*.22,c["series-watch"].g.userData.clap.rotation.z=.08+Math.abs(Math.sin(G*1.1))*.22,c["lab-assistant"].g.userData.ring.scale.setScalar(1+Math.sin(G*3)*.07);let v=G*.16;P.position.set(Math.cos(v)*15,13.2+Math.sin(v*2)*.6,Math.sin(v)*7-4),P.rotation.y=-v-Math.PI/2,i.render(r,a),t.labels(A=>{let z=Ri[A]?Te.set(Ri[A][0],Ri[A][1]+2,2.6):Te.copy(c[A].top);return z.project(a),[(z.x+1)/2*K,(1-z.y)/2*ee]},fe?"focus":Ri[Y]?Y:"all",K,ee)}let be=0,ze=W=>{if(requestAnimationFrame(ze),document.hidden)return;let T=Math.min(W-be,80);be=W,Ee(W,1-Math.exp(-T/330))},te=new kc;return addEventListener("resize",ae),re(t.mode),ae(),t.still||requestAnimationFrame(ze),{go(W){Y!==W&&(Y=W,de(),t.still&&Ee(0,1))},focus(W){fe=W,de(),t.still&&Ee(0,1)},light:re,find:W=>(te.setFromCamera(new ne(W.clientX/K*2-1,1-W.clientY/ee*2),a),te.intersectObjects(d,!1)[0]?.object.userData.id),room:W=>c[W].room}}var Qa=kn(),Mh=Gn(Qa),Oa=Hn[Qa],Vp=Oa.house;Vn(Mh.projects,Qa);var xi=e=>document.querySelector(e),Sn=e=>[...document.querySelectorAll(e)],Hp=Object.fromEntries(Mh.projects.map(e=>[e.id,e])),Sh=Sn(".lab"),Pi=xi("#card"),bh=new Date,dl=+new Intl.DateTimeFormat("en-GB",{hour:"2-digit",hour12:!1,timeZone:"Europe/Lisbon"}).format(bh),Wp=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Europe/Lisbon"}).format(bh),Hi=dl>=8&&dl<18?"day":"night";xi(".clock").textContent=Vp.clock[Hi](Wp),document.body.dataset.mode=Hi;function qp(e,t,i,r){let a=[],s=xi("header").getBoundingClientRect().bottom;Sh.forEach(n=>{let o=t==="all"?n.classList.contains("room"):n.dataset.room===t;if(n.classList.toggle("show",o),!o)return;let[h,l]=e(n.dataset.lab),u=n.offsetWidth,c=n.offsetHeight;h=Math.max(8,Math.min(i-u-8,h-u/2)),l=Math.max(s,l-c-8);let d=()=>a.some(p=>h<p[2]+4&&h+u>p[0]-4&&l<p[3]+4&&l+c>p[1]-4),f=l;for(let p=0;p<9&&d()&&l>s;p++)l=Math.max(s,l-c*.62);if(d())for(l=f;d();)l+=c*.62;a.push([h,l,h+u,l+c]),n.style.transform=`translate(${h}px,${l}px)`})}var qi;try{qi=Gp(xi("#scene"),{labels:qp,still:Wn(),mode:Hi})}catch{xi("#scene").remove(),xi("#labels").remove(),xi("#lamp").remove()}xi("#lamp")?.addEventListener("click",()=>{Hi=Hi==="day"?"night":"day",document.body.dataset.mode=Hi,qi.light(Hi)});var Xp=Sn("[data-view]"),pl=()=>{let e=innerHeight*.5,t=Xp.find(i=>{let r=i.getBoundingClientRect();return r.top<=e&&r.bottom>e});t&&qi?.go(t.dataset.view)};addEventListener("scroll",pl,{passive:!0}),pl();var Eh;function Ys(e,t){let i=Hp[e],r=document.createElement("div"),a=(n,o,h=r)=>{let l=document.createElement(n);return l.textContent=o,h.append(l),l};if(a("h2",i.name),a("p",i.desc),i.flow.length){let n=a("ol","");i.flow.forEach(o=>a("li",o,n))}i.stats.forEach(n=>a("strong",ta(n,Qa))),a("small",`${Oa.runs}: ${i.runs}. ${Oa.built} ${i.built.join(", ")}.`);let s=a("button",Oa.close);s.type="button",s.onclick=()=>Pi.close(),Pi.replaceChildren(r),Eh=t,qi?.focus(e),Pi.showModal()}Pi.addEventListener("close",()=>{qi?.focus(null),Eh?.focus?.({preventScroll:!0})}),Pi.addEventListener("click",e=>{e.target===Pi&&Pi.close()}),Sh.filter(e=>e.dataset.room).forEach(e=>e.addEventListener("click",()=>Ys(e.dataset.lab,e))),Sn("[data-open]").forEach(e=>e.addEventListener("click",()=>Ys(e.dataset.open,e))),xi("main").addEventListener("click",()=>{}),document.addEventListener("click",e=>{if(!qi||Pi.open||e.target.closest(".txt,header,.lab,dialog"))return;let t=qi.find(e);t&&Ys(t)});
