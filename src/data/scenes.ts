import { Dumbbell, House, Mail, Package, Ticket, Wallet, Wrench } from 'lucide-react'
import type { CreatureName } from '../components/PixelCreature'
import type { Place } from './places'
import type { NatureType } from './sprites'

export type SceneId = 'village' | 'city'

export type Rect = { x: number; y: number; width: number; height: number }

export type SceneNpc = { name: CreatureName; x: number; y: number; range: number; speed: number; vertical?: boolean }

export type Vehicle = {
  kind: 'car' | 'drone'
  path: string
  duration: number
  start: number
  color: 'accent' | 'white' | 'grey'
}

export type Scene = {
  id: SceneId
  world: { width: number; height: number; margin: number }
  start: { x: number; y: number }
  places: Place[]
  roads: Rect[]
  crosswalks: Rect[]
  pond: Rect | null
  plaza: Rect | null
  scenery: { type: NatureType; x: number; y: number }[]
  npcs: SceneNpc[]
  vehicles: Vehicle[]
  roadStyle: 'dirt' | 'asphalt'
  ground: 'grass' | 'concrete'
}

type Scenery = Scene['scenery']

const worldSize = { width: 1400, height: 900, margin: 160 }

function scatter(type: NatureType, count: number, area: Rect, seed: number): Scenery {
  let value = seed
  const next = () => {
    value = (value * 9301 + 49297) % 233280
    return value / 233280
  }
  return Array.from({ length: count }, () => ({
    type,
    x: Math.round(area.x + next() * area.width),
    y: Math.round(area.y + next() * area.height),
  }))
}

function roadLinks(places: Place[], topRoad: number, bottomRoad: number) {
  return places.map((place) => {
    const roadTop = place.y < 500 ? topRoad : bottomRoad
    return { x: place.x - 20, y: place.y, width: 40, height: roadTop - place.y }
  })
}

function placeRow(top: number, bottom: number, buildings: Place['building'][]): Place[] {
  return [
    { id: 'about', x: 240, y: top, icon: House, building: buildings[0], hue: 0 },
    { id: 'stack', x: 700, y: top, icon: Wrench, building: buildings[1], hue: 300 },
    { id: 'contact', x: 1160, y: top, icon: Mail, building: buildings[2], hue: 40 },
    { id: 'fluxo', x: 210, y: bottom, icon: Wallet, building: buildings[3], hue: 0 },
    { id: 'estoque', x: 530, y: bottom, icon: Package, building: buildings[3], hue: 70 },
    { id: 'academia', x: 870, y: bottom, icon: Dumbbell, building: buildings[3], hue: 150 },
    { id: 'filaZero', x: 1190, y: bottom, icon: Ticket, building: buildings[3], hue: 230 },
  ]
}

function loop(left: number, top: number, right: number, bottom: number, clockwise: boolean) {
  return clockwise ? `M ${left} ${top} H ${right} V ${bottom} H ${left} Z` : `M ${left} ${top} V ${bottom} H ${right} V ${top} Z`
}

function orbit(x: number, y: number, radiusX: number, radiusY: number) {
  return `M ${x - radiusX} ${y} A ${radiusX} ${radiusY} 0 1 0 ${x + radiusX} ${y} A ${radiusX} ${radiusY} 0 1 0 ${x - radiusX} ${y} Z`
}

const villagePlaces = placeRow(250, 760, ['house', 'workshop', 'post', 'shop'])

const village: Scene = {
  id: 'village',
  world: worldSize,
  start: { x: 700, y: 470 },
  places: villagePlaces,
  roads: [
    { x: 80, y: 340, width: 1240, height: 40 },
    { x: 80, y: 850, width: 1240, height: 40 },
    { x: 80, y: 340, width: 40, height: 550 },
    { x: 1280, y: 340, width: 40, height: 550 },
    { x: 680, y: 340, width: 40, height: 550 },
    ...roadLinks(villagePlaces, 340, 850),
  ],
  crosswalks: [],
  pond: { x: 900, y: 420, width: 300, height: 150 },
  plaza: null,
  scenery: [
    ...scatter('tree', 16, { x: 30, y: 50, width: 1340, height: 80 }, 11),
    { type: 'tree', x: 60, y: 300 },
    { type: 'tree', x: 1350, y: 470 },
    { type: 'tree', x: 1350, y: 700 },
    { type: 'tree', x: 1245, y: 480 },
    { type: 'tree', x: 780, y: 440 },
    { type: 'tree', x: 600, y: 610 },
    { type: 'tree', x: 1240, y: 640 },
    { type: 'tree', x: 45, y: 560 },
    { type: 'tree', x: 45, y: 760 },
    { type: 'cottage', x: 470, y: 300 },
    { type: 'cottage', x: 930, y: 300 },
    { type: 'cottage', x: 1330, y: 300 },
    { type: 'windmill', x: 230, y: 560 },
    { type: 'tent', x: 400, y: 500 },
    { type: 'tent', x: 570, y: 500 },
    { type: 'campfire', x: 485, y: 530 },
    { type: 'bench', x: 485, y: 590 },
    { type: 'well', x: 380, y: 640 },
    { type: 'haystack', x: 300, y: 645 },
    { type: 'barn', x: 800, y: 530 },
    { type: 'haystack', x: 760, y: 610 },
    { type: 'haystack', x: 815, y: 625 },
    { type: 'fence', x: 1000, y: 625 },
    { type: 'fence', x: 1064, y: 625 },
    { type: 'fence', x: 1128, y: 625 },
    { type: 'signpost', x: 660, y: 420 },
    { type: 'signpost', x: 740, y: 840 },
    { type: 'mailbox', x: 1225, y: 330 },
    { type: 'crate', x: 290, y: 770 },
    { type: 'barrel', x: 320, y: 770 },
    { type: 'barrel', x: 615, y: 780 },
    { type: 'crate', x: 955, y: 780 },
    { type: 'crate', x: 1275, y: 770 },
    ...[360, 560, 840, 1040].map((x) => ({ type: 'lantern' as const, x, y: 336 })),
    ...[370, 700, 1030].map((x) => ({ type: 'lantern' as const, x, y: 846 })),
    ...villagePlaces.flatMap((place) => [
      { type: 'flower' as const, x: place.x - 80, y: place.y + 12 },
      { type: 'flower' as const, x: place.x - 64, y: place.y + 24 },
      { type: 'flower' as const, x: place.x + 74, y: place.y + 16 },
    ]),
    { type: 'rock', x: 890, y: 600 },
    { type: 'rock', x: 1220, y: 420 },
    { type: 'bush', x: 160, y: 420 },
    { type: 'bush', x: 600, y: 420 },
    { type: 'bush', x: 1100, y: 400 },
    ...scatter('grass', 14, { x: 140, y: 400, width: 520, height: 220 }, 5),
    ...scatter('grass', 8, { x: 740, y: 400, width: 520, height: 220 }, 7),
    ...scatter('flower', 8, { x: 140, y: 400, width: 520, height: 220 }, 13),
  ],
  npcs: [
    { name: 'fantasma', x: 480, y: 620, range: 70, speed: 0.6 },
    { name: 'morcego', x: 1050, y: 400, range: 90, speed: 0.9 },
    { name: 'slime', x: 330, y: 450, range: 50, speed: 0.5 },
    { name: 'cogumelo', x: 1250, y: 560, range: 20, speed: 0.4 },
    { name: 'olho', x: 450, y: 878, range: 120, speed: 0.5 },
    { name: 'besouro', x: 560, y: 170, range: 60, speed: 0.7 },
    { name: 'gato', x: 1000, y: 368, range: 70, speed: 0.5 },
    { name: 'robo', x: 300, y: 368, range: 80, speed: 0.45 },
    { name: 'aranha', x: 1050, y: 878, range: 70, speed: 0.6 },
    { name: 'lagarta', x: 1300, y: 620, range: 150, speed: 0.4, vertical: true },
  ],
  vehicles: [],
  roadStyle: 'dirt',
  ground: 'grass',
}

const cityPlaces = placeRow(230, 740, ['apartment', 'tech', 'postOffice', 'storefront'])

const outerLane = loop(75, 327, 1325, 863, true)
const innerLane = loop(101, 353, 1299, 837, false)

const city: Scene = {
  id: 'city',
  world: worldSize,
  start: { x: 700, y: 450 },
  places: cityPlaces,
  roads: [
    { x: 60, y: 312, width: 1280, height: 56 },
    { x: 60, y: 822, width: 1280, height: 56 },
    { x: 60, y: 312, width: 56, height: 566 },
    { x: 1284, y: 312, width: 56, height: 566 },
    ...roadLinks(cityPlaces, 312, 822),
  ],
  crosswalks: [
    { x: 380, y: 312, width: 40, height: 56 },
    { x: 980, y: 312, width: 40, height: 56 },
    { x: 380, y: 822, width: 40, height: 56 },
    { x: 1020, y: 822, width: 40, height: 56 },
    { x: 60, y: 560, width: 56, height: 40 },
    { x: 1284, y: 560, width: 56, height: 40 },
  ],
  pond: null,
  plaza: { x: 470, y: 400, width: 460, height: 210 },
  scenery: [
    ...[60, 180, 300, 420, 540, 660, 780, 900, 1020, 1140, 1260, 1360].map((x, index) => ({
      type: (['office', 'spire', 'dome', 'skyscraper'] as const)[index % 4],
      x,
      y: 140,
    })),
    ...[120, 470, 930, 1290].map((x, index) => ({ type: (['dome', 'office', 'office', 'dome'] as const)[index], x, y: 200 })),
    ...[400, 560, 840, 1000].map((x) => ({ type: 'lamp' as const, x, y: 306 })),
    ...[370, 700, 1030].map((x) => ({ type: 'lamp' as const, x, y: 816 })),
    { type: 'billboard', x: 470, y: 296 },
    { type: 'billboard', x: 930, y: 296 },
    { type: 'fountain', x: 700, y: 535 },
    { type: 'bench', x: 580, y: 470 },
    { type: 'bench', x: 820, y: 470 },
    { type: 'bench', x: 580, y: 590 },
    { type: 'bench', x: 820, y: 590 },
    { type: 'crystal', x: 510, y: 450 },
    { type: 'crystal', x: 890, y: 450 },
    { type: 'crystal', x: 510, y: 600 },
    { type: 'crystal', x: 890, y: 600 },
    { type: 'office', x: 250, y: 500 },
    { type: 'spire', x: 400, y: 560 },
    { type: 'dome', x: 1010, y: 510 },
    { type: 'office', x: 1160, y: 560 },
    { type: 'crystal', x: 160, y: 600 },
    { type: 'crystal', x: 1240, y: 460 },
    { type: 'hydrant', x: 140, y: 300 },
    { type: 'hydrant', x: 1260, y: 300 },
    { type: 'hydrant', x: 700, y: 620 },
    ...[290, 610, 950, 1270].map((x) => ({ type: 'bin' as const, x, y: 812 })),
    { type: 'bin', x: 640, y: 470 },
    { type: 'bin', x: 760, y: 590 },
  ],
  npcs: [
    { name: 'fantasma', x: 420, y: 292, range: 70, speed: 0.6 },
    { name: 'morcego', x: 950, y: 190, range: 100, speed: 0.9 },
    { name: 'slime', x: 1000, y: 292, range: 60, speed: 0.5 },
    { name: 'cogumelo', x: 330, y: 806, range: 30, speed: 0.4 },
    { name: 'olho', x: 370, y: 690, range: 50, speed: 0.5 },
    { name: 'besouro', x: 1060, y: 806, range: 50, speed: 0.7 },
    { name: 'gato', x: 450, y: 625, range: 40, speed: 0.5 },
    { name: 'robo', x: 700, y: 392, range: 120, speed: 0.45 },
    { name: 'aranha', x: 1110, y: 625, range: 40, speed: 0.6 },
    { name: 'lagarta', x: 140, y: 560, range: 140, speed: 0.4, vertical: true },
  ],
  vehicles: [
    ...[0, 0.27, 0.5, 0.78].map((start, index) => ({
      kind: 'car' as const,
      path: outerLane,
      duration: 42,
      start,
      color: (['accent', 'white', 'grey', 'white'] as const)[index],
    })),
    ...[0.1, 0.38, 0.62, 0.88].map((start, index) => ({
      kind: 'car' as const,
      path: innerLane,
      duration: 38,
      start,
      color: (['grey', 'accent', 'white', 'accent'] as const)[index],
    })),
    { kind: 'drone', path: orbit(700, 500, 330, 140), duration: 30, start: 0, color: 'white' },
    { kind: 'drone', path: orbit(350, 170, 220, 60), duration: 22, start: 0.4, color: 'white' },
    { kind: 'drone', path: orbit(1050, 170, 220, 60), duration: 26, start: 0.7, color: 'white' },
    { kind: 'drone', path: orbit(700, 560, 560, 240), duration: 44, start: 0.5, color: 'white' },
  ],
  roadStyle: 'asphalt',
  ground: 'concrete',
}

export const scenes: Record<SceneId, Scene> = { village, city }
