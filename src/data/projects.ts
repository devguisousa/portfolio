import type { CreatureName } from '../components/PixelCreature'

export type ProjectLink = {
  label: 'live' | 'swagger' | 'code' | 'apiCode' | 'frontCode'
  url: string
}

export type Project = {
  id: 'fluxo' | 'estoque' | 'academia'
  name: string
  image: string
  creature: CreatureName
  tags: string[]
  links: ProjectLink[]
}

export const projects: Project[] = [
  {
    id: 'fluxo',
    name: 'Fluxo',
    image: '/img/fluxo.webp',
    creature: 'aranha',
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
    creature: 'robo',
    tags: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Docker', 'JUnit'],
    links: [
      { label: 'swagger', url: 'https://sistemaestoque-java-4ac8.onrender.com/swagger-ui/index.html' },
      { label: 'code', url: 'https://github.com/devguisousa/SistemaEstoque_java' },
    ],
  },
  {
    id: 'academia',
    name: 'Academia API',
    image: '/img/academia-api.webp',
    creature: 'gato',
    tags: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Docker', 'JUnit'],
    links: [{ label: 'code', url: 'https://github.com/devguisousa/Academia_api' }],
  },
]

export const filaZero = {
  name: 'Fila Zero',
  image: '/img/fila-zero.webp',
  creature: 'cogumelo' as const,
  tags: ['HTML', 'CSS', 'JavaScript'],
  url: 'https://github.com/devguisousa/fila-zero',
}
