import { Dumbbell, House, Mail, Package, Ticket, Wallet, Wrench } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { CreatureName } from '../components/PixelCreature'
import type { Text } from './content'
import { filaZero, projects } from './projects'
import type { BuildingType, NatureType } from './sprites'

export const world = { width: 1600, height: 1000, margin: 240 }

export const start = { x: 800, y: 600 }

export type PlaceId = 'about' | 'stack' | 'contact' | 'fluxo' | 'estoque' | 'academia' | 'filaZero'

export type Place = {
  id: PlaceId
  x: number
  y: number
  icon: LucideIcon
  building: BuildingType
  hue: number
}

export const places: Place[] = [
  { id: 'about', x: 300, y: 300, icon: House, building: 'house', hue: 0 },
  { id: 'stack', x: 800, y: 290, icon: Wrench, building: 'workshop', hue: 300 },
  { id: 'contact', x: 1300, y: 300, icon: Mail, building: 'post', hue: 40 },
  { id: 'fluxo', x: 260, y: 770, icon: Wallet, building: 'shop', hue: 0 },
  { id: 'estoque', x: 620, y: 790, icon: Package, building: 'shop', hue: 70 },
  { id: 'academia', x: 980, y: 790, icon: Dumbbell, building: 'shop', hue: 150 },
  { id: 'filaZero', x: 1340, y: 770, icon: Ticket, building: 'shop', hue: 230 },
]

export const roads = [
  { x: 100, y: 416, width: 1400, height: 48 },
  { x: 100, y: 896, width: 1400, height: 48 },
  { x: 100, y: 416, width: 48, height: 528 },
  { x: 1452, y: 416, width: 48, height: 528 },
  { x: 776, y: 416, width: 48, height: 528 },
  ...places.map((place) => {
    const roadTop = place.y < 600 ? 416 : 896
    return { x: place.x - 20, y: place.y, width: 40, height: roadTop - place.y }
  }),
]

export const pond = { x: 960, y: 520, width: 230, height: 130 }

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

export const npcs: { name: CreatureName; x: number; y: number; range: number; speed: number }[] = [
  { name: 'fantasma', x: 560, y: 600, range: 90, speed: 0.6 },
  { name: 'morcego', x: 1075, y: 500, range: 70, speed: 0.9 },
  { name: 'slime', x: 300, y: 620, range: 70, speed: 0.5 },
  { name: 'cogumelo', x: 1160, y: 870, range: 30, speed: 0.4 },
  { name: 'olho', x: 980, y: 985, range: 100, speed: 0.5 },
  { name: 'besouro', x: 470, y: 250, range: 40, speed: 0.7 },
]

export const scenery: { type: NatureType; x: number; y: number }[] = [
  { type: 'tree', x: 60, y: 150 },
  { type: 'tree', x: 150, y: 100 },
  { type: 'tree', x: 560, y: 130 },
  { type: 'tree', x: 640, y: 190 },
  { type: 'tree', x: 1000, y: 140 },
  { type: 'tree', x: 1090, y: 200 },
  { type: 'tree', x: 1480, y: 130 },
  { type: 'tree', x: 1560, y: 210 },
  { type: 'tree', x: 55, y: 720 },
  { type: 'tree', x: 1550, y: 720 },
  { type: 'tree', x: 440, y: 660 },
  { type: 'tree', x: 1290, y: 620 },
  { type: 'tree', x: 1560, y: 470 },
  { type: 'tree', x: 50, y: 470 },
  { type: 'bush', x: 200, y: 395 },
  { type: 'bush', x: 420, y: 395 },
  { type: 'bush', x: 690, y: 395 },
  { type: 'bush', x: 910, y: 395 },
  { type: 'bush', x: 1190, y: 395 },
  { type: 'bush', x: 1420, y: 395 },
  { type: 'bush', x: 440, y: 880 },
  { type: 'bush', x: 1160, y: 820 },
  { type: 'flower', x: 205, y: 340 },
  { type: 'flower', x: 230, y: 352 },
  { type: 'flower', x: 385, y: 340 },
  { type: 'flower', x: 405, y: 354 },
  { type: 'flower', x: 1205, y: 345 },
  { type: 'flower', x: 1395, y: 345 },
  { type: 'flower', x: 520, y: 860 },
  { type: 'flower', x: 720, y: 868 },
  { type: 'flower', x: 880, y: 868 },
  { type: 'flower', x: 1450, y: 850 },
  { type: 'flower', x: 940, y: 670 },
  { type: 'flower', x: 1210, y: 560 },
  { type: 'grass', x: 600, y: 520 },
  { type: 'grass', x: 690, y: 690 },
  { type: 'grass', x: 900, y: 720 },
  { type: 'grass', x: 520, y: 740 },
  { type: 'grass', x: 1380, y: 560 },
  { type: 'grass', x: 1360, y: 690 },
  { type: 'grass', x: 250, y: 520 },
  { type: 'grass', x: 360, y: 700 },
  { type: 'grass', x: 600, y: 975 },
  { type: 'grass', x: 1300, y: 975 },
  { type: 'grass', x: 220, y: 975 },
  { type: 'rock', x: 1240, y: 520 },
  { type: 'rock', x: 560, y: 680 },
  { type: 'rock', x: 180, y: 640 },
  { type: 'rock', x: 1420, y: 975 },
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
