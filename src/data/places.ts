import type { LucideIcon } from 'lucide-react'
import type { CreatureName } from '../components/PixelCreature'
import type { Text } from './content'
import { filaZero, projects } from './projects'
import type { BuildingType } from './sprites'

export type PlaceId = 'about' | 'stack' | 'contact' | 'fluxo' | 'estoque' | 'academia' | 'filaZero'

export type Place = {
  id: PlaceId
  x: number
  y: number
  icon: LucideIcon
  building: BuildingType
  hue: number
}

export const allCreatures: CreatureName[] = [
  'fantasma',
  'morcego',
  'olho',
  'gato',
  'slime',
  'cogumelo',
  'aranha',
  'robo',
  'besouro',
  'lagarta',
  'caveira',
]

export function getDoor(place: Place) {
  return { x: place.x, y: place.y + 70 }
}

export function getGuardian(id: PlaceId): CreatureName | null {
  if (id === 'filaZero') return filaZero.creature
  const project = projects.find((item) => item.id === id)
  return project ? project.creature : null
}

export function getLabel(id: PlaceId, text: Text) {
  if (id === 'about') return text.nav.about
  if (id === 'stack') return text.nav.stack
  if (id === 'contact') return text.nav.contact
  if (id === 'filaZero') return filaZero.name
  return projects.find((project) => project.id === id)!.name
}
