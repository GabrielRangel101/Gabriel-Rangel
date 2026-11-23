// Conteúdo da página "Consumindo APIs com n8n". Os textos vêm do case e do cenário que acompanham o projeto;
// os números do cenário são ilustrativos e a página avisa isso.
export type AutomationCase = {
  repoUrl: string;
  scenario: {
    badge: string;
    company: string;
    intro: string;
    problems: { title: string; text: string }[];
    cost: string;
    goalsLabel: string;
    goals: string[];
  };
  mapping: { problem: string; resource: string }[];
  video: { src: string; poster: string; caption: string };
  testing: {
    text: string;
    webhookTitle: string;
    webhook: { input: string; output: string }[];
  };
  limits: { main: string; others: { title: string; text: string }[] };
  plain: { title: string; text: string; imageAlt: string };
  stack: string[];
};

export const n8nApis: AutomationCase = {
  repoUrl: "https://github.com/GabrielRangel101/n8n-consumindo-apis",
  scenario: {
    badge: "Cenário ilustrativo baseado em problemas reais de integração",
    company:
      "Casa Aurora, loja virtual de material de escritório, 3 pessoas no operacional, cerca de 400 pedidos por dia.",
    intro:
      "Os pedidos chegam do site, o estoque fica no ERP e o frete é cotado na API da transportadora. Hoje a ponte entre os três é uma pessoa e uma planilha.",
    problems: [
      {
        title: "Pedido em dobro.",
        text: "O site reenvia o aviso de pedido quando demora a receber resposta. Resultado: o mesmo pedido entra duas vezes e o cliente recebe duas caixas.",
      },
      {
        title: "Pedido perdido.",
        text: "Quando o ERP fica fora do ar por alguns minutos, os pedidos desse intervalo não entram em lugar nenhum. Alguém descobre dias depois, quando o cliente reclama.",
      },
      {
        title: "Estoque cortado pela metade.",
        text: "O ERP entrega os produtos em páginas de 100. A rotina antiga lia só a primeira, então 60 produtos nunca apareciam como disponíveis no site.",
      },
      {
        title: "Transportadora derruba tudo.",
        text: "Em horário de pico a API da transportadora responde “muitas requisições” (429). A rotina antiga travava e ninguém era avisado.",
      },
      {
        title: "Falha silenciosa.",
        text: "Nenhum erro gerava aviso. O problema só aparecia como prejuízo.",
      },
    ],
    cost: "Custo estimado (hipótese para o cenário): 2 h por dia de conferência manual, 8 a 12 pedidos duplicados ou perdidos por semana.",
    goalsLabel: "Resultado esperado (meta do cenário, não medição)",
    goals: [
      "Conferência manual de 2 h/dia para minutos de leitura do relatório.",
      "Zero pedido duplicado por reenvio do site.",
      "Todo erro visível no mesmo dia, em vez de descoberto pelo cliente.",
    ],
  },
  mapping: [
    {
      problem: "Pedido em dobro",
      resource:
        "Webhook deduplica por evento + id e responde `duplicado:true` sem gravar de novo",
    },
    {
      problem: "Entrada de quem não deveria",
      resource: "Header secreto: sem ele, 403; corpo inválido, 400",
    },
    {
      problem: "Estoque incompleto",
      resource:
        "Paginação por página (100) e por link da próxima (60), com limite contra loop infinito",
    },
    {
      problem: "429 da transportadora",
      resource:
        "Retry com backoff (1, 2, 4 s + variação), respeitando `Retry-After`, até 4 tentativas",
    },
    {
      problem: "ERP fora do ar",
      resource: "A falha vira linha do relatório; o resto do fluxo segue",
    },
    {
      problem: "Falha silenciosa",
      resource:
        "Workflow de erro global grava workflow, nó e mensagem em tabela",
    },
  ],
  video: {
    src: "/projetos/n8n-consumindo-apis/demo.mp4",
    poster: "/projetos/n8n-consumindo-apis/poster.jpg",
    caption:
      "Vídeo de 48 segundos, sem áudio, com legendas na tela: o fluxo executando, o webhook com autenticação e sem duplicidade, e uma falha de API virando registro em tabela.",
  },
  testing: {
    text: "Executei o fluxo completo e disparei o webhook com 9 cenários: sem header, header errado, payload inválido, evento como objeto, id como objeto, evento vazio, evento novo, evento repetido e id numérico. Quebrei uma URL de propósito para confirmar que a falha vira relatório sem derrubar o restante, e provoquei um erro real em produção para confirmar que o workflow de erro registra a linha.",
    webhookTitle: "Comportamento verificado do webhook",
    webhook: [
      { input: "sem header ou header errado", output: "403" },
      {
        input:
          "`{ \"foo\": 1 }`, evento não texto, id objeto ou evento vazio",
        output: "400",
      },
      {
        input: "evento novo",
        output: "200, `duplicado: false`, linha nova na tabela",
      },
      {
        input: "mesmo evento e mesmo id",
        output: "200, `duplicado: true`, nenhuma linha nova",
      },
      { input: "outro evento com o mesmo id", output: "tratado como novo" },
      {
        input: "id numérico (`123` em vez de `\"123\"`)",
        output: "aceito",
      },
    ],
  },
  limits: {
    main: "A verificação de duplicidade consulta antes de gravar, então não é atômica. Para tráfego concorrente alto, o caminho é um índice único no banco (Supabase/Postgres). Está documentado no repositório.",
    others: [
      {
        title: "Paginação B.",
        text: "O retry refaz a requisição que falhou, não a sequência inteira. Com 3 páginas isso não importa; com centenas, valeria checkpoint.",
      },
      {
        title: "Backoff.",
        text: "Limitado a 4 tentativas e 30 s por espera.",
      },
      {
        title: "APIs públicas.",
        text: "JSONPlaceholder, PokeAPI e httpbin são serviços de terceiros. A queda deles aparece como falha no relatório, não como erro do workflow.",
      },
    ],
  },
  plain: {
    title: "Um assistente digital que não deixa nenhum pedido se perder",
    text: "Criei uma automação que conversa sozinha com outros sistemas, recebe pedidos com segurança e avisa na hora quando algo dá errado. Na prática: menos conferência manual, nenhum pedido registrado em dobro e problemas visíveis antes de virarem prejuízo.",
    imageAlt:
      "Quatro cartões explicam a automação em linguagem simples: busca a lista inteira, sabe esperar a vez, recebe sem duplicar e avisa quando algo falha.",
  },
  stack: [
    "n8n 2.x (Docker)",
    "Data Tables",
    "Header Auth",
    "Code (JavaScript)",
    "HTTP Request com paginação",
  ],
};
