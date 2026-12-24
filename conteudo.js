/* =========================================================
   ATENÇÃO: contato, endereço e horário já são os dados reais.
   O número da OAB abaixo ainda é FICTÍCIO: substitua antes de publicar.
   conteudo.js — TODOS os textos e contatos do site ficam aqui.
   Edite apenas o que está entre aspas. Campos com "[PREENCHER...]"
   aparecem em itálico no site até serem substituídos.
   Mantenha a linguagem sóbria (Provimento 205/2021 da OAB):
   sem promessa de resultado, gratuidade, preços, depoimentos
   ou números de causas e clientes.
   ========================================================= */
const NOME = "Daniel Dantas";
const OAB = "OAB/RN 10253"; // 

const CONTEUDO = {
  site: {
    nome: "Daniel Dantas Advocacia",
    titulo: "Daniel Dantas Advocacia | Direito Trabalhista, Previdenciário e Civil e do Consumidor",
    descricao: "Daniel Dantas Advocacia: atuação em Direito Trabalhista, Previdenciário e Civil e do Consumidor. Conheça as áreas de atuação, o atendimento e os canais de contato."
  },
  advogado: { nome: NOME, oab: OAB, fotoAlt: "Retrato de Daniel Dantas, advogado" },

  contato: {
    titulo: "Contato",
    texto: "Para iniciar o atendimento, envie uma mensagem com um breve resumo da sua situação. Evite enviar documentos ou dados sensíveis antes do primeiro contato.",
    whatsappNumero: "5584986633251", // Só dígitos com DDI e DDD
    whatsappExibicao: "(84) 98663-3251",
    mensagemWhatsapp: "Olá, gostaria de agendar um atendimento com Daniel Dantas.",
    email: "dmdantas.adv@gmail.com",
    endereco: "Av. Sen. Salgado Filho, 2600, Sala 02, Candelária",
    cidade: "Natal/RN, CEP 59075-000",
    horario: "Segunda a sábado, das 8h às 18h"
  },

  hero: {
    titulo: "Orientação jurídica com clareza, ética e sigilo.",
    texto: "Atuação em Direito Trabalhista, Previdenciário e Civil e do Consumidor, com atendimento individual e atenção aos detalhes de cada caso.",
    botaoWhats: "Falar pelo WhatsApp",
    botaoAreas: "Conhecer as áreas de atuação"
  },

  areas: {
    titulo: "Áreas de atuação",
    intro: "Informações gerais sobre os temas em que o escritório atua. Cada situação exige análise individual.",
    lista: [
      { icone: "i-trabalhista", titulo: "Direito Trabalhista", resumo: "Orientação sobre as relações entre empregados e empregadores.",
        temas: ["Contrato de trabalho e registro em carteira", "Jornada, horas extras e férias", "Verbas rescisórias e FGTS"] },
      { icone: "i-previdenciario", titulo: "Direito Previdenciário", resumo: "Orientação sobre benefícios e serviços da Previdência Social.",
        temas: ["Aposentadorias", "Auxílios por incapacidade e pensão por morte", "Pedidos de benefício indeferidos ou cessados"] },
      { icone: "i-civil", titulo: "Direito Civil e do Consumidor", resumo: "Orientação sobre contratos, responsabilidade civil e relações de consumo.",
        temas: ["Contratos e cobranças", "Responsabilidade civil", "Produtos e serviços com defeito ou falha"] }
    ],
    link: "Conversar sobre esta área"
  },

  // MODELO DE LAYOUT COM NÚMEROS 
  resultados: {
    exibir: true, 
    titulo: "Nossa atuação em números",
    itens: [
      { valor: 2300000, prefixo: "R$ ", sufixo: "+", rotulo: "Recuperados aos trabalhadores" },
      { valor: 94, sufixo: "%", rotulo: "De sucesso em acordos na Justiça" },
      { valor: 2500, sufixo: "+", rotulo: "Trabalhadores representados" }
    ]
  },

  atendimento: {
    titulo: "Como funciona o atendimento",
    intro: "Quatro etapas, conduzidas com clareza desde o primeiro contato.",
    etapas: [
      { titulo: "Primeiro contato", texto: "Você entra em contato pelo WhatsApp ou por e-mail e apresenta, de forma resumida, a sua situação." },
      { titulo: "Análise do caso", texto: "Os fatos e os documentos são examinados para identificar a área do Direito e os caminhos jurídicos possíveis." },
      { titulo: "Orientação jurídica", texto: "Você recebe explicações em linguagem acessível sobre a situação, as alternativas existentes e os riscos envolvidos." },
      { titulo: "Acompanhamento", texto: "Havendo contratação, as condições são formalizadas por escrito e você é informado sobre o andamento do caso." }
    ]
  },

  faq: {
    titulo: "Perguntas frequentes",
    itens: [
      { p: "Como funciona o primeiro contato?", r: "Ele pode ser feito pelo WhatsApp ou por e-mail, com um breve resumo da situação. A partir dele, o escritório informa como o atendimento será conduzido." },
      { p: "Que documentos devo reunir antes do atendimento?", r: "Depende da área. Em geral, são úteis documentos pessoais, contratos, comprovantes e comunicações relacionadas ao caso. Na análise inicial, o advogado indica o que é necessário." },
      { p: "Quanto tempo leva um processo?", r: "O prazo varia conforme a natureza do caso, o órgão responsável e as circunstâncias de cada situação, por isso não é possível indicá-lo de forma geral." },
      { p: "As informações que compartilho são sigilosas?", r: "Sim. O sigilo profissional é um dever do advogado, previsto no Estatuto da Advocacia e no Código de Ética e Disciplina da OAB." }
    ]
  },

  rodape: {
    aviso: "Este site tem caráter exclusivamente informativo, nos termos do Provimento nº 205/2021 do Conselho Federal da OAB. Seu conteúdo não constitui promessa de resultado nem substitui a análise individual de cada caso."
  },

  // Modelo inicial: peça revisão do advogado antes de publicar.
  privacidade: {
    titulo: "Política de privacidade",
    secoes: [
      { t: "Quem somos", x: "Este site é mantido por Daniel Dantas Advocacia (" + OAB + "), responsável pelo tratamento dos dados descritos aqui, nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018)." },
      { t: "Dados coletados", x: "O site não possui formulários nem área de login. Ao usar o botão de WhatsApp ou o e-mail, você inicia uma conversa por serviço de terceiros, sujeito também às políticas desses serviços." },
      { t: "Cookies e acessos", x: "Com sua autorização, o Google Ads recebe dados de visita, identificadores de anúncios e eventos de clique no WhatsApp para medir resultados, usando cookies. Não enviamos o conteúdo das conversas nessa medição. Guardamos a escolha neste navegador. Para alterar ou retirar a autorização para medições futuras, use Preferências de cookies no rodapé. A hospedagem pode registrar dados técnicos de acesso, como endereço IP e horário, por motivos de segurança e funcionamento." },
      { t: "Finalidade", x: "Os dados que você enviar serão usados para responder ao seu contato e, havendo contratação, para a prestação dos serviços advocatícios, sob sigilo profissional." },
      { t: "Seus direitos", x: "Você pode solicitar confirmação do tratamento, acesso, correção ou eliminação dos seus dados, conforme o art. 18 da LGPD, pelos canais de contato deste site." }
    ]
  }
};
