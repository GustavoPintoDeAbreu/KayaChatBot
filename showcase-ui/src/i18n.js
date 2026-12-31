// Every sentence of the three versions that is not project data, in English and European Portuguese.
import raw from './data/kaya.json';
export const LINKEDIN = 'https://www.linkedin.com/in/gustavo-abreu-7687b0133/';
export const GITHUB = 'https://github.com/GustavoPintoDeAbreu';
export const LOGIN = 'https://my.sigmakayachat.pt/';
export const LANGS = ['en', 'pt'];

const count = raw.projects.length;
const words = { en: { 16: 'Sixteen', 17: 'Seventeen', 18: 'Eighteen', 19: 'Nineteen', 20: 'Twenty' }, pt: { 16: 'Dezasseis', 17: 'Dezassete', 18: 'Dezoito', 19: 'Dezanove', 20: 'Vinte' } };
const N = { en: words.en[count] || String(count), pt: words.pt[count] || String(count) }, n = { en: N.en.toLowerCase(), pt: N.pt.toLowerCase() };
const scouts = raw.projects.filter((p) => p.group === 'scout').length;
const small = { en: { 5: 'Five', 6: 'Six', 7: 'Seven', 8: 'Eight' }, pt: { 5: 'Cinco', 6: 'Seis', 7: 'Sete', 8: 'Oito' } };

export const strings = {
  en: {
    groups: { talk: 'Interactive agents', build: 'Builder agents', scout: 'Scout agents', side: 'Side projects' },
    runs: 'Runs', built: 'Built with', close: 'Close', photo: 'Gustavo Abreu, smiling, sitting on a light sofa',
    form: { name: 'Your name', email: 'Your email', message: 'Your message', send: 'Send' },
    story: [
      "In December 2025 I started a chatbot for my friends' WhatsApp group. It reads along, remembers years of conversation and answers when someone calls it. I trained a model on our own messages, tested it against an untouched one, and the untouched one won. So I dropped mine.",
      'Then I wanted to ask it about other things: flights, prices, my notes. Every new wish needed the same parts. Something that hears a voice note. Something that asks me before it acts. A way for each project to know what the others can already do. I built those parts once and kept reusing them.',
      'In September 2026 I built the agent that builds the others. I send it an idea from my phone. It asks its questions, writes a plan, writes the code and opens a pull request for me to read. Fourteen projects have joined since that month, and this website started as a message to it.',
      'By day I am a forward deployed engineer at KI performance in Lisbon, taking AI products from the first talk with a client to the day they are handed over. Kaya is the same job at home, with me as the client. It is still growing.',
    ],
    jobs: [
      ['2026 to now', 'Forward Deployed Engineer', 'KI performance, Lisbon'],
      ['2022 to 2025', 'Machine Learning Engineer, then AI Engineer', 'Axians Portugal'],
      ['2017 to 2021', 'Tutor and assistant teacher', 'Tira Teimas, Oeiras'],
    ],
    principles: [
      ['Private by default', "My friends' messages, photos and voice notes are processed at home and are never sent to a cloud AI."],
      ['Agents propose, a person approves', 'Anything that writes, merges or deploys waits for my yes.'],
      ['Measured, not assumed', 'Changes to the group chat are checked against a test set before they go live.'],
      ['Open to any agent', 'WhatsApp is how I talk to it, but every service also speaks MCP, so Claude Code or any coding CLI, from any provider, can use it, and the services use each other the same way.'],
    ],
    offer: 'full-stack websites, data architecture for companies, hardware and IoT projects, multilingual and cross-platform products',
    portrait: {
      title: 'Gustavo Abreu, AI engineer', about: `Gustavo Abreu builds AI agents. ${N.en} of his projects run at home, under the name Kaya.`,
      nav: ['Work', 'All projects', 'My story', 'Contact'], h1: 'I build AI agents that do real work.',
      intro: `I'm Gustavo Abreu, an AI and forward deployed engineer in Lisbon. At home I run Kaya: ${n.en} projects that answer my friends, watch prices, write code, and ask me before they act.`,
      go: 'See the work', three: 'Three that show how I work',
      idea: 'It reads links and photos, asks its questions on WhatsApp, writes the plan, builds it with no network access, and grades its own work before I see it.',
      friends: "It counts instead of guessing, cites the page of a shared PDF, and keeps a new fact about someone only when two of the group's own messages say so. Only a question that needs the web, and names no member, leaves home.",
      browser: 'One action at a time, checked by rules in code and not by the model. It never types a password, and banks are read-only.',
      chat: ['@Kaya who still owes money for the dinner?', 'Two people. You paid for six on Friday, and four have said they sent it.', 'and who picked that restaurant', 'You did. Twice.'], invented: 'Invented conversation, to show the idea.',
      draft: ['Draft reply', 'Hi, Thursday at 15:00 works for me. See you then.', 'Waiting for my word', 'send', 'Sent, because you said so', 'sent', 'Try it. Nothing goes out until someone says so.'],
      all: `All ${n.en}`, under: 'The numbers come from the projects themselves and update on their own.',
      story: 'My story', worked: "Where I've worked", hold: 'What I hold on to', touch: 'Get in touch',
      ask: 'About a role, a talk, a project, or a question on how any of this works. It reaches me directly.', also: 'I also take on work: ',
    },
    metro: {
      title: 'Kaya network map', about: `${N.en} projects drawn as a transit map, with Kaya as the central station. By Gustavo Abreu.`,
      nav: ['Shared parts', 'Timetable', 'History', 'Help point'], h1: `${N.en} AI projects, one network.`,
      intro: "I'm Gustavo Abreu, an AI engineer in Lisbon. I built these at home. Every message I send changes trains at Kaya.",
      ride: 'Take a ride', rides: [['lab-notes', 'Dictate a note'], ['idea-pipeline', 'Send an idea'], ['flight-deals', 'Catch a cheap flight'], ['redditcast', "Monday's podcast"]], grow: 'Watch it grow',
      lines: { talk: 'Interactive line', build: 'Builder line', scout: 'Scout line', side: 'Side line' }, map: `Map of the ${n.en} projects`,
      parts: 'Built once, used by many', partsText: 'Most projects are made from the same few parts. Pick one to see every station that uses it.', stations: 'stations',
      times: 'Timetable', timesText: 'When each one runs, and what it has done. The numbers update on their own.', cols: ['Station', 'Runs', 'So far'], none: 'Not counted yet',
      story: 'How the network grew', who: 'Network planner and builder', rules: 'House rules', help: 'Help point',
      ask: 'Ask about a role, a talk, a project, or how any of this works. It reaches me directly.', also: 'I also take on work: ',
      grown: (when, name, i) => `${when}: ${name}. ${i} of ${count}.`, used: (name, k) => `${name}: used by ${k} of ${count} projects`, shared: 'Shared parts',
    },
    house: {
      title: 'Kaya, the house', about: `A small 3D house where ${n.en} AI projects live. Built by Gustavo Abreu.`,
      lamp: 'Switch the lights', h1: `${N.en} AI projects live in my house.`,
      intro: "I'm Gustavo Abreu, an AI engineer in Lisbon. This is Kaya, the system I built at home. Come in and touch things.", go: 'Come in',
      clock: { day: (t) => `It is ${t} in Lisbon, so the sun is up.`, night: (t) => `It is ${t} in Lisbon, so the lights are on.` },
      rooms: [['talk', 'The living room', 'Where people talk to it. The sofa belongs to my friends, the rest is mine.'], ['build', 'The workshop', 'Where new projects get made, repaired and measured.'], ['scout', 'The lookout', `${small.en[scouts] || scouts} watchers with one job each: say something only when it is worth it.`], ['side', 'The TV room', 'Things I wanted at home, so I built them.']],
      story: 'Who lives here', rules: 'House rules', bell: 'Ring the bell', ask: 'About a role, a talk, a project, or how any of this works. I also take on work: ', ring: 'Ring',
    },
  },
  pt: {
    groups: { talk: 'Agentes interativos', build: 'Agentes construtores', scout: 'Agentes batedores', side: 'Projetos paralelos' },
    runs: 'Corre', built: 'Feito com', close: 'Fechar', photo: 'Gustavo Abreu, a sorrir, sentado num sofá claro',
    form: { name: 'O teu nome', email: 'O teu email', message: 'A tua mensagem', send: 'Enviar' },
    story: [
      'Em dezembro de 2025 comecei um chatbot para o grupo de WhatsApp dos meus amigos. Lê tudo, lembra-se de anos de conversa e responde quando alguém o chama. Treinei um modelo com as nossas mensagens, comparei-o com um modelo de base, e ganhou o de base. Deitei o meu fora.',
      'Depois quis perguntar-lhe outras coisas: voos, preços, as minhas notas. Cada novo desejo precisava das mesmas peças. Algo que ouvisse um áudio. Algo que me perguntasse antes de agir. Uma forma de cada projeto saber o que os outros já sabem fazer. Construí essas peças uma vez e fui-as reutilizando.',
      'Em setembro de 2026 construí o agente que constrói os outros. Mando-lhe uma ideia do telemóvel. Faz as suas perguntas, escreve um plano, escreve o código e abre um pull request para eu ler. Desde esse mês juntaram-se catorze projetos, e este site começou com uma mensagem para ele.',
      'Durante o dia sou forward deployed engineer na KI performance, em Lisboa: levo produtos de IA desde a primeira conversa com um cliente até ao dia da entrega. A Kaya é o mesmo trabalho em casa, comigo como cliente. E continua a crescer.',
    ],
    jobs: [
      ['2026 até hoje', 'Forward Deployed Engineer', 'KI performance, Lisboa'],
      ['2022 a 2025', 'Machine Learning Engineer, depois AI Engineer', 'Axians Portugal'],
      ['2017 a 2021', 'Explicador e professor assistente', 'Tira Teimas, Oeiras'],
    ],
    principles: [
      ['Privado por defeito', 'As mensagens, fotos e áudios dos meus amigos são processados em casa e nunca vão para uma IA na nuvem.'],
      ['Os agentes propõem, uma pessoa aprova', 'Tudo o que escreve, junta ou publica espera pelo meu sim.'],
      ['Medido, não assumido', 'As mudanças ao chat do grupo passam por um conjunto de testes antes de irem para o ar.'],
      ['Aberto a qualquer agente', 'O WhatsApp é por onde falo com ele, mas todos os serviços também falam MCP, por isso o Claude Code ou qualquer CLI de programação, de qualquer fornecedor, os pode usar, e os serviços usam-se uns aos outros da mesma forma.'],
    ],
    offer: 'sites full-stack, arquitetura de dados para empresas, projetos de hardware e IoT, produtos em várias línguas e plataformas',
    portrait: {
      title: 'Gustavo Abreu, engenheiro de IA', about: `O Gustavo Abreu constrói agentes de IA. ${N.pt} dos seus projetos correm em casa, com o nome Kaya.`,
      nav: ['Trabalho', 'Todos os projetos', 'A minha história', 'Contacto'], h1: 'Construo agentes de IA que trabalham a sério.',
      intro: `Sou o Gustavo Abreu, engenheiro de IA e forward deployed engineer em Lisboa. Em casa tenho a Kaya: ${n.pt} projetos que respondem aos meus amigos, vigiam preços, escrevem código e me perguntam antes de agir.`,
      go: 'Ver o trabalho', three: 'Três que mostram como trabalho',
      idea: 'Lê links e fotos, faz as suas perguntas no WhatsApp, escreve o plano, constrói tudo sem acesso à rede e avalia o próprio trabalho antes de eu o ver.',
      friends: 'Conta em vez de adivinhar, cita a página de um PDF partilhado e só guarda um facto novo sobre alguém quando duas mensagens do grupo o confirmam. Só sai de casa uma pergunta que precise da web e que não nomeie ninguém do grupo.',
      browser: 'Uma ação de cada vez, verificada por regras em código e não pelo modelo. Nunca escreve uma palavra-passe, e nos bancos só lê.',
      chat: ['@Kaya quem é que ainda deve dinheiro do jantar?', 'Duas pessoas. Pagaste por seis na sexta e quatro já disseram que enviaram.', 'e quem é que escolheu aquele restaurante', 'Foste tu. Duas vezes.'], invented: 'Conversa inventada, para mostrar a ideia.',
      draft: ['Rascunho da resposta', 'Olá, quinta às 15:00 dá-me jeito. Até lá.', 'À espera da minha palavra', 'enviar', 'Enviado, porque tu disseste', 'enviado', 'Experimenta. Nada sai sem alguém o dizer.'],
      all: `Os ${n.pt}`, under: 'Os números vêm dos próprios projetos e atualizam-se sozinhos.',
      story: 'A minha história', worked: 'Onde trabalhei', hold: 'Do que não abdico', touch: 'Fala comigo',
      ask: 'Sobre uma vaga, uma palestra, um projeto, ou como é que isto funciona. A mensagem chega-me diretamente.', also: 'Também aceito trabalhos: ',
    },
    metro: {
      title: 'Mapa da rede Kaya', about: `${N.pt} projetos desenhados como um mapa de metro, com a Kaya como estação central. Por Gustavo Abreu.`,
      nav: ['Peças comuns', 'Horário', 'História', 'Ajuda'], h1: `${N.pt} projetos de IA, uma só rede.`,
      intro: 'Sou o Gustavo Abreu, engenheiro de IA em Lisboa. Construí isto tudo em casa. Cada mensagem que envio muda de linha na Kaya.',
      ride: 'Faz uma viagem', rides: [['lab-notes', 'Ditar uma nota'], ['idea-pipeline', 'Enviar uma ideia'], ['flight-deals', 'Apanhar um voo barato'], ['redditcast', 'O podcast de segunda']], grow: 'Vê a rede crescer',
      lines: { talk: 'Linha interativa', build: 'Linha construtora', scout: 'Linha batedora', side: 'Linha paralela' }, map: `Mapa dos ${n.pt} projetos`,
      parts: 'Feito uma vez, usado por muitos', partsText: 'Quase todos os projetos são feitos das mesmas poucas peças. Escolhe uma para ver as estações que a usam.', stations: 'estações',
      times: 'Horário', timesText: 'Quando corre cada um e o que já fez. Os números atualizam-se sozinhos.', cols: ['Estação', 'Corre', 'Até agora'], none: 'Ainda sem contagem',
      story: 'Como a rede cresceu', who: 'Planeou e construiu a rede', rules: 'Regras da casa', help: 'Ponto de ajuda',
      ask: 'Pergunta sobre uma vaga, uma palestra, um projeto, ou como é que isto funciona. A mensagem chega-me diretamente.', also: 'Também aceito trabalhos: ',
      grown: (when, name, i) => `${when}: ${name}. ${i} de ${count}.`, used: (name, k) => `${name}: em ${k} de ${count} projetos`, shared: 'Peças comuns',
    },
    house: {
      title: 'Kaya, a casa', about: `Uma pequena casa em 3D onde vivem ${n.pt} projetos de IA. Construída por Gustavo Abreu.`,
      lamp: 'Mudar as luzes', h1: `${N.pt} projetos de IA vivem em minha casa.`,
      intro: 'Sou o Gustavo Abreu, engenheiro de IA em Lisboa. Esta é a Kaya, o sistema que construí em casa. Entra e mexe em tudo.', go: 'Entrar',
      clock: { day: (t) => `Hora de Lisboa: ${t}, por isso ainda é de dia.`, night: (t) => `Hora de Lisboa: ${t}, por isso as luzes estão acesas.` },
      rooms: [['talk', 'A sala', 'Onde se fala com ela. O sofá é dos meus amigos, o resto é meu.'], ['build', 'A oficina', 'Onde os projetos novos são feitos, reparados e medidos.'], ['scout', 'O miradouro', `${small.pt[scouts] || scouts} vigias com uma só tarefa: avisar apenas quando vale a pena.`], ['side', 'A sala da TV', 'Coisas que eu queria ter em casa, por isso construí-as.']],
      story: 'Quem vive aqui', rules: 'Regras da casa', bell: 'Toca à campainha', ask: 'Sobre uma vaga, uma palestra, um projeto, ou como é que isto funciona. Também aceito trabalhos: ', ring: 'Tocar',
    },
  },
};
