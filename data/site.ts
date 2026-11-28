// Everything on the page, in one place. Facts come from the CV and from each
// project's own code and docs; nothing here is invented.

export const person = {
  name: 'Rafaela Amary',
  role: 'Desenvolvedora Backend',
  focus: ['Ruby on Rails', 'PostgreSQL'],
  location: 'São José dos Campos, SP',
  email: 'rafaela.amary.dev@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rafaela-amary/',
  github: 'https://github.com/rafaamary',
}

export type Project = {
  name: string
  tagline: string
  problem: string
  shows: string[]
  stack: string[]
  status: string
}

export const featured: Project & { image: string; imageAlt: string } = {
  name: 'Dupla',
  tagline: 'Finanças a dois, sem conta conjunta.',
  problem:
    'Casais planejam o dinheiro juntos (metas, caixinhas, orçamento, contas fixas e parcelas) sem juntar tudo numa conta. Cada lançamento é compartilhado ou privado, e o privado nunca entra nos totais do outro.',
  shows: [
    'API em Ruby on Rails 8.1 + PostgreSQL e app em Expo para iOS, Android e web',
    'A regra de privacidade vale no código, não só na tela: cada soma respeita lançamentos privados, com testes que provam isso',
    '237 testes em RSpec e CI rodando segurança (Brakeman), lint e testes da API e do app a cada PR',
    'Painel administrativo próprio, com registro de auditoria de cada ação',
  ],
  stack: ['Ruby on Rails', 'PostgreSQL', 'RSpec', 'Expo', 'TypeScript', 'GitHub Actions'],
  status: 'Uso pessoal · repositório privado',
  image: '/media/dupla-resumo.png',
  imageAlt: 'Tela de Resumo do Dupla no navegador: saldo do mês, contas fixas a pagar, parcelas, orçamento em alerta e total guardado',
}

export const projects: Project[] = [
  {
    name: 'WodUp',
    tagline: 'Gestão de boxes de CrossFit.',
    problem:
      'SaaS B2B em fase de prova de conceito: app para alunos (agenda, check-in, treino do dia, recordes pessoais) e painel web para coaches e donos de box. A aposta é a mesma função que os concorrentes, com uma experiência muito mais fácil de usar.',
    shows: ['Multi-tenant: cada box é isolado dos outros', 'Papéis distintos de aluno, coach e admin', 'Escopo da POC decidido por valor, com a cobrança deixada para a v2'],
    stack: ['Ruby on Rails', 'PostgreSQL', 'RSpec', 'Expo'],
    status: 'Prova de conceito · não publicada',
  },
  {
    name: 'Traço',
    tagline: 'Um caderno para a rotina inteira.',
    problem:
      'Organizador pessoal que junta captura rápida (Inbox), capítulos, hábitos, agenda de compromissos e sessões de estudo, no lugar de vários apps.',
    shows: ['API em Rails servindo um app Expo', 'Uma linguagem visual única para celular e desktop'],
    stack: ['Ruby on Rails', 'PostgreSQL', 'Expo', 'TypeScript'],
    status: 'Uso pessoal · em desenvolvimento',
  },
  {
    name: 'My Planner 2027',
    tagline: 'Planner digital com ritual mensal.',
    problem:
      'Reúne o dia (tarefas e agenda), a constância (hábitos e metas) e a reflexão (planejar e revisar o mês).',
    shows: ['Frontend em Nuxt e API em NestJS sobre PostgreSQL', 'Migrações SQL versionadas e testes end-to-end num banco próprio', 'Design system documentado'],
    stack: ['Nuxt', 'NestJS', 'PostgreSQL', 'TypeScript', 'Docker'],
    status: 'Uso pessoal',
  },
  {
    name: 'Habit Tracker',
    tagline: 'Hábitos sem punir quem é humano.',
    problem:
      'Frequência customizável (diário, dias da semana ou N vezes por semana), sequência com uma falta permitida por semana e progresso real num calendário de calor.',
    shows: ['Monorepo com Nx', 'API em NestJS e app em Expo no mesmo repositório'],
    stack: ['NestJS', 'Expo', 'Nx', 'TypeScript'],
    status: 'Uso pessoal · em desenvolvimento',
  },
  {
    name: 'Foco',
    tagline: 'Pomodoro que mostra para onde foi o tempo.',
    problem:
      'Tarefas do dia com estimativa, ciclos de pomodoro contra uma tarefa escolhida e relatório diário de tempo estimado contra tempo real.',
    shows: ['Escopo mínimo de propósito: sem contas, sem backend', 'Dados salvos no próprio navegador'],
    stack: ['Nuxt', 'TypeScript'],
    status: 'Uso pessoal',
  },
]

export const practices = [
  {
    title: 'Pronto é testado',
    body: 'Testes automatizados e CI fazem parte da entrega. No Dupla, nenhum PR entra sem segurança, lint e testes da API e do app passando.',
  },
  {
    title: 'Regra de negócio mora no código',
    body: 'O que não pode acontecer é validado no modelo e coberto por teste, não só escondido na interface.',
  },
  {
    title: 'IA como ferramenta de engenharia',
    body: 'Uso o Claude Code no trabalho e nos projetos pessoais, com instruções de projeto, skills e revisão: a IA acelera, mas o que entra passa por teste e code review.',
  },
  {
    title: 'Decisões ficam escritas',
    body: 'Specs antes de construir, notas sobre falhas já corrigidas e instruções do projeto para quem vier depois, inclusive agentes de IA.',
  },
]

export const career = {
  company: 'Qeevo Group',
  formerly: 'anteriormente Quero Educação',
  place: 'São José dos Campos, SP',
  roles: [
    {
      title: 'Desenvolvedora Backend',
      period: 'out/2024 até hoje',
      points: [
        'Sistemas financeiros em produção: pagamentos, cobrança recorrente com descontos, conciliação de extratos, repasses, emissão de nota fiscal (NFS-e) e lançamentos contábeis',
        'APIs REST em Ruby on Rails e serviços em PHP com Laravel, com painéis em React e Vue',
        'Comunicação entre sistemas por eventos no Kafka, com schemas versionados',
        'Modelagem de dados, otimização de queries e criação de índices no PostgreSQL',
        'Testes automatizados com RSpec em funcionalidades críticas',
        'Integração com serviços de terceiros e features de ponta a ponta',
        'Code review em fluxo colaborativo com o time',
        'Desenvolvimento assistido por IA com Claude Code: instruções de projeto (CLAUDE.md e AGENTS.md) e skills mantidas nos repositórios',
      ],
    },
    {
      title: 'Líder de Suporte Técnico',
      period: 'abr/2023 a out/2024',
      points: [
        'Liderança de um time de 5 pessoas no suporte de um produto em Rails e PostgreSQL',
        'Automações que reduziram o volume de chamados, como autoatendimento para troca de e-mail e pedido de reembolso',
        'Investigação de bugs em produção com logs, SQL e código Ruby',
        'Interface entre clientes, produto e engenharia, com documentação técnica e requisitos',
      ],
    },
    {
      title: 'Estagiária em Suporte e Desenvolvimento',
      period: 'nov/2021 a abr/2023',
      points: [
        'Correção de bugs e pequenas features em Ruby on Rails',
        'Consultas SQL para investigar problemas e gerar relatórios',
      ],
    },
  ],
  education: 'Bacharelado em Ciência da Computação, Universidade Paulista (UNIP), 2021 a 2024',
}

export const skills = [
  { group: 'Backend', items: ['Ruby on Rails', 'PHP / Laravel', 'APIs REST', 'Integrações com terceiros', 'NestJS'] },
  { group: 'Dados', items: ['PostgreSQL', 'Modelagem de dados', 'Otimização de queries', 'Índices', 'SQL'] },
  { group: 'Eventos e infra', items: ['Kafka', 'Sidekiq', 'Docker', 'Helm', 'Linux'] },
  { group: 'Qualidade', items: ['RSpec', 'TDD', 'Code review', 'CI com GitHub Actions'] },
  { group: 'Frontend', items: ['TypeScript', 'React', 'Vue / Nuxt', 'Expo / React Native'] },
  { group: 'IA e fluxo', items: ['Claude Code', 'Skills e instruções de projeto', 'Git e GitHub', 'Scrum'] },
]
