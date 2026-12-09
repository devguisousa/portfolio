export const content = {
  pt: {
    pageTitle: 'Guilherme Sousa | Desenvolvedor back end',
    nav: {
      projects: 'Projetos',
      about: 'Sobre',
      stack: 'Tecnologias',
      contact: 'Contato',
      language: 'Switch to English',
    },
    hero: {
      badge: 'Disponível para estágio ou júnior',
      role: 'Desenvolvedor back end com Java e Spring Boot',
      text: 'Crio APIs REST seguras e testadas, do banco de dados ao deploy. Também trabalho com TypeScript, Express e Prisma.',
      projectsButton: 'Ver projetos',
      resumeButton: 'Baixar currículo',
      resumeFile: '/curriculo-guilherme-sousa.pdf',
      imageAlt: 'Ilustração em pixel art do Guilherme programando no computador',
    },
    facts: [
      { label: 'Foco', value: 'Back end Java' },
      { label: 'Formação', value: 'ADS, Uninassau' },
      { label: 'Cidade', value: 'Caruaru, PE' },
      { label: 'Estudando', value: 'Kafka e RabbitMQ' },
    ],
    projects: {
      title: 'Projetos',
      subtitle: 'Sistemas completos, com login, regras de negócio, testes e deploy.',
      live: 'Ver no ar',
      swagger: 'Testar no Swagger',
      code: 'Ver código',
      apiCode: 'Código da API',
      frontCode: 'Código do front',
      moreTitle: 'Também fiz',
      items: {
        fluxo: {
          summary: 'Controle financeiro com contas, transações, transferências e contas a pagar e receber.',
          highlights: [
            'Login com JWT e refresh token que muda a cada uso',
            'Cada pessoa vê e altera só os próprios dados',
            'Pagamentos e recebimentos parciais',
          ],
        },
        estoque: {
          summary: 'API de estoque para pequenos negócios: produtos, fornecedores, clientes, compras e vendas.',
          highlights: [
            'Compra soma e venda desconta do estoque, que nunca fica negativo',
            'Refresh token salvo como hash SHA-256 e limite de 5 tentativas de login por minuto',
            'Testes com JUnit, Mockito e MockMvc rodando no GitHub Actions',
          ],
        },
        academia: {
          summary: 'API de gestão de academia: alunos, planos, matrículas, mensalidades, pagamentos, frequência e financeiro.',
          highlights: [
            'Cada aluno tem uma matrícula ativa por vez e o pagamento precisa ser igual ao da mensalidade',
            'Mensalidades vencidas viram atrasadas todo dia à meia-noite, por tarefa agendada',
            'Perfis ADMIN e RECEPCAO com JWT e testes unitários em cada service',
          ],
        },
        filaZero: {
          summary: 'Senha da UBS pelo celular, com fila em tempo real e painel da recepção.',
        },
      },
    },
    about: {
      title: 'Sobre mim',
      paragraphs: [
        'Estudo Análise e Desenvolvimento de Sistemas e estou me formando como desenvolvedor back end. Antes de escrever código, gosto de entender a regra de negócio: quem pode fazer o quê, o que nunca pode acontecer e como o sistema responde quando algo dá errado.',
        'Busco minha primeira vaga em back end, num time onde eu possa aprender rápido e entregar desde o começo.',
      ],
      timelineTitle: 'Trajetória',
      timeline: [
        {
          period: 'jan/2024 a ago/2025',
          title: 'Jovem Aprendiz na UPA 24H de Caruaru',
          text: 'Atendimento ao público, cadastro de pacientes, contas a pagar e faturamento.',
        },
        {
          period: 'Até dez/2027',
          title: 'Análise e Desenvolvimento de Sistemas',
          text: 'Uninassau, cursando o 2º período.',
        },
        {
          period: 'Agora',
          title: 'Estudando mensageria e infraestrutura',
          text: 'Kafka, RabbitMQ e Nginx.',
        },
      ],
    },
    stack: {
      title: 'Tecnologias',
      groups: [
        { name: 'Back end', items: ['Java', 'Spring Boot', 'Spring Security', 'JPA e Hibernate', 'Node.js', 'TypeScript', 'Express', 'Prisma'] },
        { name: 'Banco de dados', items: ['PostgreSQL', 'MongoDB', 'Redis'] },
        { name: 'Testes e documentação', items: ['JUnit', 'Mockito', 'Vitest', 'Swagger'] },
        { name: 'Ferramentas', items: ['Docker', 'GitHub Actions', 'Git', 'Linux'] },
        { name: 'Front end', items: ['React', 'HTML', 'CSS'] },
      ],
    },
    contact: {
      title: 'Vamos conversar?',
      text: 'Estou disponível para estágio ou vaga júnior em back end. Me chame por e-mail ou WhatsApp.',
      copyEmail: 'Copiar e-mail',
      copied: 'E-mail copiado',
      whatsapp: 'Chamar no WhatsApp',
    },
    footer: 'Feito por Guilherme Sousa com React, TypeScript e Emotion.',
  },
  en: {
    pageTitle: 'Guilherme Sousa | Back end developer',
    nav: {
      projects: 'Projects',
      about: 'About',
      stack: 'Skills',
      contact: 'Contact',
      language: 'Mudar para português',
    },
    hero: {
      badge: 'Open to internship or junior roles',
      role: 'Back end developer with Java and Spring Boot',
      text: 'I build secure, tested REST APIs, from the database to deployment. I also work with TypeScript, Express and Prisma.',
      projectsButton: 'See projects',
      resumeButton: 'Download resume',
      resumeFile: '/resume-guilherme-sousa.pdf',
      imageAlt: 'Pixel art illustration of Guilherme coding at his computer',
    },
    facts: [
      { label: 'Focus', value: 'Java back end' },
      { label: 'Degree', value: 'Systems Analysis, Uninassau' },
      { label: 'City', value: 'Caruaru, Brazil' },
      { label: 'Learning', value: 'Kafka and RabbitMQ' },
    ],
    projects: {
      title: 'Projects',
      subtitle: 'Complete systems with login, business rules, tests and deployment.',
      live: 'Open live',
      swagger: 'Try it on Swagger',
      code: 'View code',
      apiCode: 'API code',
      frontCode: 'Front end code',
      moreTitle: 'Also built',
      items: {
        fluxo: {
          summary: 'Personal finance app with accounts, transactions, transfers, bills and receivables.',
          highlights: [
            'JWT login with a refresh token that rotates on every use',
            'Each person only sees and edits their own data',
            'Partial payments and receipts',
          ],
        },
        estoque: {
          summary: 'Inventory API for small businesses: products, suppliers, customers, purchases and sales.',
          highlights: [
            'Purchases add and sales subtract stock, which never goes negative',
            'Refresh token stored as a SHA-256 hash and login limited to 5 tries per minute',
            'Tests with JUnit, Mockito and MockMvc running on GitHub Actions',
          ],
        },
        academia: {
          summary: 'Gym management API: members, plans, enrollments, monthly fees, payments, attendance and finances.',
          highlights: [
            'Each member has one active enrollment at a time and payments must match the monthly fee',
            'Unpaid fees become overdue every day at midnight through a scheduled task',
            'ADMIN and RECEPTION roles with JWT and unit tests for every service',
          ],
        },
        filaZero: {
          summary: 'Health clinic queue tickets on your phone, with a live queue and a reception panel.',
        },
      },
    },
    about: {
      title: 'About me',
      paragraphs: [
        'I study Systems Analysis and Development and I am becoming a back end developer. Before writing code, I like to understand the business rules: who can do what, what must never happen and how the system responds when something goes wrong.',
        'I am looking for my first back end role, on a team where I can learn fast and deliver from day one.',
      ],
      timelineTitle: 'Journey',
      timeline: [
        {
          period: 'Jan 2024 to Aug 2025',
          title: 'Young Apprentice at UPA 24H Caruaru',
          text: 'Customer service, patient registration, accounts payable and billing.',
        },
        {
          period: 'Until Dec 2027',
          title: 'Systems Analysis and Development',
          text: 'Uninassau, in the 2nd semester.',
        },
        {
          period: 'Now',
          title: 'Learning messaging and infrastructure',
          text: 'Kafka, RabbitMQ and Nginx.',
        },
      ],
    },
    stack: {
      title: 'Skills',
      groups: [
        { name: 'Back end', items: ['Java', 'Spring Boot', 'Spring Security', 'JPA and Hibernate', 'Node.js', 'TypeScript', 'Express', 'Prisma'] },
        { name: 'Databases', items: ['PostgreSQL', 'MongoDB', 'Redis'] },
        { name: 'Testing and docs', items: ['JUnit', 'Mockito', 'Vitest', 'Swagger'] },
        { name: 'Tools', items: ['Docker', 'GitHub Actions', 'Git', 'Linux'] },
        { name: 'Front end', items: ['React', 'HTML', 'CSS'] },
      ],
    },
    contact: {
      title: "Let's talk?",
      text: 'I am available for internship or junior back end roles. Reach me by email or WhatsApp.',
      copyEmail: 'Copy email',
      copied: 'Email copied',
      whatsapp: 'Message on WhatsApp',
    },
    footer: 'Built by Guilherme Sousa with React, TypeScript and Emotion.',
  },
}
