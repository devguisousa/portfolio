export type ProjectLink = {
  label: 'live' | 'swagger' | 'code' | 'apiCode' | 'frontCode'
  url: string
}

export type Project = {
  id: 'fluxo' | 'estoque' | 'academia'
  name: string
  image: string
  tags: string[]
  links: ProjectLink[]
}

export const projects: Project[] = [
  {
    id: 'fluxo',
    name: 'Fluxo',
    image: '/img/fluxo.webp',
    tags: ['TypeScript', 'Express', 'Prisma', 'PostgreSQL', 'React'],
    links: [
      { label: 'live', url: 'https://sistema-financeiro-front-nine.vercel.app' },
      { label: 'apiCode', url: 'https://github.com/devguisousa/SistemaFinanceiro_TS' },
      { label: 'frontCode', url: 'https://github.com/devguisousa/front-sistema-financeiro' },
    ],
  },
  {
    id: 'estoque',
    name: 'Sistema de Estoque',
    image: '/img/estoque.webp',
    tags: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Docker', 'JUnit'],
    links: [
      { label: 'swagger', url: 'https://sistemaestoque-java-4ac8.onrender.com/swagger-ui/index.html' },
      { label: 'code', url: 'https://github.com/devguisousa/SistemaEstoque_java' },
    ],
  },
  {
    id: 'academia',
    name: 'Brasil Prime Fitness',
    image: '/img/academia.webp',
    tags: ['Java 21', 'Spring Boot', 'Redis', 'Stripe', 'React'],
    links: [
      { label: 'apiCode', url: 'https://github.com/devguisousa/SistemaAcademia_cliente' },
      { label: 'frontCode', url: 'https://github.com/devguisousa/front-academia' },
    ],
  },
]

export const filaZero = {
  name: 'Fila Zero',
  image: '/img/fila-zero.webp',
  tags: ['HTML', 'CSS', 'JavaScript'],
  url: 'https://github.com/devguisousa/fila-zero',
}
