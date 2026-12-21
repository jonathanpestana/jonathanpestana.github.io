// [Portuguese, English]. Production work and personal demos stay separate.
export const stories = [
  {
    id: "infinitepay",
    name: "InfinitePay",
    org: "CloudWalk",
    tag: "Flutter · Dart · Android · iOS",
    title: [
      "Conta digital, Pix e vendas no cartão",
      "A digital account for Pix and card payments",
    ],
    intro: [
      "A InfinitePay reúne pagamentos e gestão de vendas em uma conta digital para empreendedores no Brasil. Trabalhei na abertura de contas para pessoas físicas e empresas.",
      "InfinitePay brings payments and sales tracking together in a digital account for Brazilian businesses. I worked on sign-up for individuals (CPF) and companies (CNPJ).",
    ],
    sections: [
      [
        "Cadastro por CPF",
        "Individual sign-up",
        "Fui o único desenvolvedor mobile do novo fluxo. Trabalhei com backend, design e QA para levar o cadastro ao Android e ao iOS.",
        "I was the sole mobile developer for the new flow. I worked with backend engineers, design and QA to bring it to Android and iOS.",
      ],
      [
        "O que mudou",
        "What changed",
        "Nos testes comparativos, o tempo de cadastro caiu e a taxa de conclusão aumentou. Com esses resultados, a equipe aprovou e lançou o novo fluxo.",
        "Comparative tests showed a shorter sign-up time and a higher completion rate. The team approved the new flow and released it to customers.",
      ],
      [
        "Cadastro por CNPJ",
        "Business sign-up",
        "Na abertura de contas para empresas, dividi o trabalho mobile com outro desenvolvedor. Desenvolvemos o fluxo com a equipe de onboarding e o lançamos após resultados positivos nos testes.",
        "For business accounts, I shared the mobile work with another developer. We worked with the onboarding team and released the new flow after positive test results.",
      ],
      [
        "Depois do lançamento",
        "After release",
        "Também investiguei falhas em produção e escrevi testes unitários e de ponta a ponta para detectar regressões no cadastro.",
        "I also investigated production issues and wrote unit and end-to-end tests to catch regressions in sign-up.",
      ],
    ],
  },
  {
    id: "jim",
    name: "Jim",
    org: "CloudWalk",
    tag: "Flutter · Dart · Android · iOS",
    title: [
      "Pagamentos por aproximação e por link",
      "Tap to Pay and payment links",
    ],
    intro: [
      "O Jim transforma o celular em maquininha e permite cobrar a distância por link. Participei da criação e do lançamento do app nos Estados Unidos.",
      "Jim turns a phone into a card reader and lets sellers collect payments remotely with a link. I helped build and launch the app in the US.",
    ],
    sections: [
      [
        "Minha contribuição",
        "My contribution",
        "Desenvolvi funcionalidades em Flutter e Dart para Android e iOS. Trabalhei com dados cadastrais, uma parte do aplicativo que o cliente usa quando precisa conferir ou corrigir suas informações.",
        "I developed features in Flutter and Dart for Android and iOS. I worked on account details, where customers go to check or correct their information.",
      ],
      [
        "Além do primeiro acesso",
        "Beyond sign-up",
        "O trabalho incluía permitir que o cliente consultasse, verificasse e atualizasse dados já cadastrados. Também desenvolvi essas funcionalidades na InfinitePay.",
        "I built features for viewing, verifying and updating existing account information. I worked on these capabilities in InfinitePay as well.",
      ],
      [
        "O que foi entregue",
        "Delivery",
        "Fiz parte da equipe que colocou o Jim no ar nos Estados Unidos. Minha atuação foi no aplicativo mobile, da implementação das funcionalidades ao lançamento.",
        "I was part of the team that brought Jim to market in the US. My contribution focused on the mobile app, from feature development through launch.",
      ],
    ],
  },
  {
    id: "eleva-finance",
    name: "Eleva Finance",
    org: "Idle Mode Labs",
    tag: "Android",
    demo: "eleva",
    title: [
      "Para onde foi o dinheiro deste mês?",
      "Where did this month’s money go?",
    ],
    intro: [
      "Estou desenvolvendo o Eleva Finance para ajudar quem quer entender quais categorias pesam mais no orçamento.",
      "I’m building Eleva Finance to help people see which categories account for most of their spending.",
    ],
    sections: [
      [
        "Primeiro, a comparação",
        "Start with a comparison",
        "A prévia abre em agosto. Selecione julho e volte para agosto. O total e as três categorias mudam juntos, sem sair do gráfico.",
        "The demo opens in August. Select July and then August. The total and all three categories update together without leaving the chart.",
      ],
      [
        "Depois, o detalhe",
        "Then drill down",
        "Abra Moradia. O valor da categoria passa a ser o foco da tela, com a participação no gasto mensal e a divisão entre aluguel, energia e internet.",
        "Open Housing. The view focuses on the category total, its share of monthly spending and the breakdown across rent, electricity and internet.",
      ],
      [
        "Como a prévia funciona",
        "Inside the demo",
        "No JP OS, os valores de exemplo ficam no navegador. O total é calculado a partir das categorias e a seleção do mês é preservada ao voltar para o resumo. Esta prévia usa dados fictícios.",
        "In JP OS, sample values stay in the browser. The total is calculated from the categories, and the selected month is preserved when returning to the summary. All figures are fictional.",
      ],
    ],
  },
  {
    id: "node-zero",
    name: "NODE//ZERO",
    org: "Idle Mode Labs",
    tag: ["Jogo incremental", "Incremental game"],
    demo: "node",
    title: [
      "Da primeira máquina ao rack completo",
      "From one machine to a full rack",
    ],
    intro: [
      "Um jogo em desenvolvimento sobre a decisão de gastar créditos agora ou esperar para aumentar a produção.",
      "A game in development about deciding when to spend credits to increase production.",
    ],
    sections: [
      [
        "Comece com uma máquina",
        "Start with one machine",
        "Cada toque gera um crédito, enquanto as máquinas produzem continuamente. A primeira melhoria custa cinco NODE.",
        "Each tap earns one credit while machines keep producing in the background. The first upgrade costs five NODE.",
      ],
      [
        "O relógio do jogo",
        "Game timing",
        "A prévia calcula a produção pelo tempo decorrido e pelo número de máquinas. Assim, a velocidade da produção independe da frequência com que o contador é redesenhado.",
        "The demo calculates production from elapsed time and machine count. Production speed is independent of how often the counter is redrawn.",
      ],
      [
        "Limites da prévia",
        "Demo limits",
        "O rack comporta cinco máquinas. Os créditos são fictícios e o progresso é reiniciado ao recarregar a página.",
        "The rack holds five machines. Credits are fictional and progress resets when the page reloads.",
      ],
    ],
  },
  {
    id: "orbit",
    name: "ORBIT",
    org: "Idle Mode Labs",
    tag: "Android",
    demo: "orbit",
    title: ["Quatro hábitos, um dia", "Four habits, one day"],
    intro: [
      "Estou desenvolvendo o ORBIT para responder a uma pergunta simples. O que ainda falta fazer hoje?",
      "I’m building ORBIT to answer a simple question. What do I still need to do today?",
    ],
    sections: [
      [
        "Uma ação por hábito",
        "One action per habit",
        "Na demonstração, toque em uma tarefa para marcá-la como concluída. Toque de novo para desfazer a ação.",
        "In the demo, tap a task to mark it complete. Tap again to undo.",
      ],
      [
        "Progresso sempre visível",
        "Visible progress",
        "O anel e o contador usam a mesma seleção de tarefas. A cada mudança, o percentual e a contagem por escrito são atualizados juntos.",
        "The ring and the text counter use the same set of completed tasks. The percentage and written count update together.",
      ],
      [
        "Escopo",
        "Scope",
        "Os quatro hábitos são exemplos. Você pode sair do ORBIT e voltar durante a visita. Recarregar a página reinicia o dia.",
        "The four habits are examples. Leave ORBIT and return during the same visit to keep your progress. Reloading the page resets the day.",
      ],
    ],
  },
  {
    id: "jp-os",
    name: "JP OS",
    org: "Jonathan Pestana",
    tag: "Blender · TypeScript · Three.js · WebGL",
    demo: "home",
    title: ["Da malha 3D ao navegador", "From a 3D mesh to the browser"],
    intro: [
      "A ideia era colocar meus projetos nas mãos de quem visita o portfólio. O mesmo telefone que apresenta a página abre um espaço para experimentar os aplicativos.",
      "The idea was to put my projects in visitors’ hands. The phone that introduces the portfolio opens into a space where people can try the apps.",
    ],
    sections: [
      [
        "Modelo e materiais",
        "Model and materials",
        "O aparelho JP01 foi modelado no Blender. O navegador carrega a geometria em GLB e aplica os reflexos nas bordas, no vidro e nos botões com shaders.",
        "The JP01 was modeled in Blender. The browser loads its geometry as a GLB and uses shaders to render reflections on the edges, glass and buttons.",
      ],
      [
        "A onda",
        "The wave",
        "A posição da rolagem controla a câmera, a grade técnica e os filamentos. A onda atravessa o desenho e revela o gráfico do Eleva. Inverter a rolagem refaz a sequência ao contrário.",
        "Scroll position controls the camera, technical grid and light filaments. The wave crosses the drawing to reveal Eleva’s chart. Scrolling back reverses the sequence.",
      ],
      [
        "Acesso sem 3D",
        "Access without 3D",
        "Em dispositivos sem WebGL 2, três imagens substituem a animação. Com movimento reduzido, a passagem entre cenas é direta. Os aplicativos são controles HTML e continuam disponíveis por teclado.",
        "On devices without WebGL 2, three images replace the animation. Reduced motion switches directly between scenes. The apps use HTML controls and remain keyboard accessible.",
      ],
    ],
  },
];
