import { Dumbbell, House, Mail, Package, Ticket, Wallet, Wrench } from 'lucide-react'
import type { CreatureName } from '../components/PixelCreature'
import type { Place } from './places'
import type { NatureType } from './sprites'

export type SceneId = 'village' | 'city'

export type Rect = { x: number; y: number; width: number; height: number }

export type SceneNpc = { name: CreatureName; x: number; y: number; range: number; speed: number }

export type Car = {
  kind: 'hover' | 'drone' | 'train'
  y: number
  from: number
  to: number
  duration: number
  delay: number
  color: 'accent' | 'white' | 'grey'
}

export type Scene = {
  id: SceneId
  world: { width: number; height: number; margin: number }
  start: { x: number; y: number }
  places: Place[]
  roads: Rect[]
  crosswalks: Rect[]
  rails: Rect[]
  pond: Rect | null
  plaza: Rect | null
  scenery: { type: NatureType; x: number; y: number }[]
  npcs: SceneNpc[]
  cars: Car[]
  roadStyle: 'dirt' | 'asphalt'
  ground: 'grass' | 'concrete'
}

type Scenery = Scene['scenery']

const worldSize = { width: 2400, height: 1500, margin: 240 }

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

function roadLinks(places: Place[], splitY: number, topRoad: number, bottomRoad: number) {
  return places.map((place) => {
    const roadTop = place.y < splitY ? topRoad : bottomRoad
    return { x: place.x - 20, y: place.y, width: 40, height: roadTop - place.y }
  })
}

const villagePlaces: Place[] = [
  { id: 'about', x: 450, y: 450, icon: House, building: 'house', hue: 0 },
  { id: 'stack', x: 1200, y: 435, icon: Wrench, building: 'workshop', hue: 300 },
  { id: 'contact', x: 1950, y: 450, icon: Mail, building: 'post', hue: 40 },
  { id: 'fluxo', x: 390, y: 1155, icon: Wallet, building: 'shop', hue: 0 },
  { id: 'estoque', x: 930, y: 1185, icon: Package, building: 'shop', hue: 70 },
  { id: 'academia', x: 1470, y: 1185, icon: Dumbbell, building: 'shop', hue: 150 },
  { id: 'filaZero', x: 2010, y: 1155, icon: Ticket, building: 'shop', hue: 230 },
]

const village: Scene = {
  id: 'village',
  world: worldSize,
  start: { x: 1200, y: 900 },
  places: villagePlaces,
  roads: [
    { x: 150, y: 624, width: 2100, height: 48 },
    { x: 150, y: 1344, width: 2100, height: 48 },
    { x: 150, y: 624, width: 48, height: 768 },
    { x: 2202, y: 624, width: 48, height: 768 },
    { x: 1176, y: 624, width: 48, height: 768 },
    ...roadLinks(villagePlaces, 900, 624, 1344),
  ],
  crosswalks: [],
  rails: [],
  pond: { x: 1560, y: 780, width: 380, height: 210 },
  plaza: null,
  scenery: [
    ...scatter('tree', 26, { x: 60, y: 110, width: 2280, height: 120 }, 11),
    ...scatter('tree', 22, { x: 60, y: 1420, width: 2280, height: 60 }, 23),
    ...scatter('tree', 8, { x: 50, y: 690, width: 70, height: 650 }, 37),
    ...scatter('tree', 8, { x: 2260, y: 690, width: 80, height: 650 }, 41),
    { type: 'tree', x: 250, y: 780 },
    { type: 'tree', x: 480, y: 760 },
    { type: 'tree', x: 620, y: 740 },
    { type: 'tree', x: 960, y: 730 },
    { type: 'tree', x: 260, y: 1010 },
    { type: 'tree', x: 1090, y: 880 },
    { type: 'tree', x: 1650, y: 1090 },
    { type: 'tree', x: 1800, y: 1080 },
    { type: 'bush', x: 1680, y: 1030 },
    { type: 'bush', x: 760, y: 1010 },
    { type: 'bush', x: 280, y: 920 },
    { type: 'tree', x: 1030, y: 790 },
    { type: 'tree', x: 1060, y: 1020 },
    { type: 'tree', x: 1330, y: 770 },
    { type: 'tree', x: 1340, y: 1030 },
    { type: 'tree', x: 2140, y: 770 },
    { type: 'cottage', x: 250, y: 330 },
    { type: 'cottage', x: 800, y: 360 },
    { type: 'cottage', x: 1580, y: 350 },
    { type: 'cottage', x: 2250, y: 340 },
    { type: 'windmill', x: 330, y: 850 },
    { type: 'barn', x: 2050, y: 890 },
    { type: 'haystack', x: 1980, y: 960 },
    { type: 'haystack', x: 2130, y: 940 },
    { type: 'haystack', x: 2150, y: 1000 },
    { type: 'fence', x: 1990, y: 1030 },
    { type: 'fence', x: 2060, y: 1030 },
    { type: 'fence', x: 2130, y: 1040 },
    { type: 'well', x: 590, y: 1050 },
    { type: 'tent', x: 670, y: 890 },
    { type: 'tent', x: 870, y: 890 },
    { type: 'campfire', x: 770, y: 920 },
    { type: 'haystack', x: 560, y: 930 },
    { type: 'signpost', x: 1130, y: 612 },
    { type: 'signpost', x: 1250, y: 1334 },
    { type: 'signpost', x: 1130, y: 1000 },
    ...[200, 420, 700, 920, 1400, 1640, 1860, 2100].map((x) => ({ type: 'bush' as const, x, y: 606 })),
    ...[600, 1000, 1600, 1800].map((x) => ({ type: 'bush' as const, x, y: 1336 })),
    ...villagePlaces.flatMap((place) => [
      { type: 'flower' as const, x: place.x - 90, y: place.y + 10 },
      { type: 'flower' as const, x: place.x - 70, y: place.y + 22 },
      { type: 'flower' as const, x: place.x + 80, y: place.y + 14 },
    ]),
    { type: 'flower', x: 1520, y: 890 },
    { type: 'flower', x: 1960, y: 900 },
    { type: 'flower', x: 1740, y: 1030 },
    { type: 'rock', x: 1540, y: 1000 },
    { type: 'rock', x: 1960, y: 790 },
    { type: 'rock', x: 1700, y: 770 },
    ...scatter('grass', 16, { x: 230, y: 700, width: 900, height: 360 }, 5),
    ...scatter('grass', 7, { x: 1240, y: 700, width: 300, height: 360 }, 7),
    ...scatter('grass', 6, { x: 1960, y: 700, width: 220, height: 360 }, 9),
    ...scatter('flower', 12, { x: 230, y: 700, width: 900, height: 360 }, 13),
    ...scatter('rock', 5, { x: 230, y: 700, width: 900, height: 360 }, 17),
    ...scatter('grass', 8, { x: 230, y: 1380, width: 2000, height: 40 }, 19),
  ],
  npcs: [
    { name: 'fantasma', x: 760, y: 780, range: 90, speed: 0.6 },
    { name: 'morcego', x: 1750, y: 740, range: 70, speed: 0.9 },
    { name: 'slime', x: 420, y: 740, range: 70, speed: 0.5 },
    { name: 'cogumelo', x: 1300, y: 1290, range: 30, speed: 0.4 },
    { name: 'olho', x: 1100, y: 1450, range: 100, speed: 0.5 },
    { name: 'besouro', x: 700, y: 420, range: 40, speed: 0.7 },
    { name: 'gato', x: 960, y: 1010, range: 60, speed: 0.5 },
    { name: 'robo', x: 1560, y: 1290, range: 50, speed: 0.45 },
    { name: 'aranha', x: 2100, y: 1260, range: 40, speed: 0.6 },
    { name: 'lagarta', x: 330, y: 1000, range: 70, speed: 0.4 },
  ],
  cars: [],
  roadStyle: 'dirt',
  ground: 'grass',
}

const cityPlaces: Place[] = [
  { id: 'about', x: 360, y: 440, icon: House, building: 'apartment', hue: 0 },
  { id: 'stack', x: 1200, y: 440, icon: Wrench, building: 'tech', hue: 300 },
  { id: 'contact', x: 2040, y: 440, icon: Mail, building: 'postOffice', hue: 40 },
  { id: 'fluxo', x: 300, y: 1290, icon: Wallet, building: 'storefront', hue: 0 },
  { id: 'estoque', x: 900, y: 1290, icon: Package, building: 'storefront', hue: 70 },
  { id: 'academia', x: 1500, y: 1290, icon: Dumbbell, building: 'storefront', hue: 150 },
  { id: 'filaZero', x: 2100, y: 1290, icon: Ticket, building: 'storefront', hue: 230 },
]

const avenueXs = [60, 740, 1596, 2276]
const lampXs = [250, 480, 1000, 1400, 1850, 2100]
const skylineTypes = ['skyscraper', 'spire', 'office', 'dome', 'skyscraper', 'office'] as const
const blockTypes = ['office', 'skyscraper', 'dome', 'spire', 'skyscraper', 'office', 'dome', 'skyscraper', 'office'] as const

const skyline: Scenery = [170, 250, 330].flatMap((y, row) =>
  Array.from({ length: 17 }, (_, index) => ({
    type: skylineTypes[(index + row * 2) % skylineTypes.length],
    x: 90 + row * 45 + index * 135,
    y,
  })),
)

const blocks: Scenery = [210, 410, 610, 1750, 1950, 2150].flatMap((x, column) =>
  [820, 980, 1140].map((y, row) => ({ type: blockTypes[(column * 3 + row) % blockTypes.length], x, y })),
)

const city: Scene = {
  id: 'city',
  world: worldSize,
  start: { x: 1200, y: 900 },
  places: cityPlaces,
  roads: [
    { x: 60, y: 530, width: 2280, height: 64 },
    { x: 60, y: 1380, width: 2280, height: 64 },
    ...avenueXs.map((x) => ({ x, y: 530, width: 64, height: 914 })),
    ...roadLinks(cityPlaces, 750, 530, 1380),
  ],
  crosswalks: avenueXs.flatMap((x) => [
    { x, y: 594, width: 64, height: 24 },
    { x, y: 1356, width: 64, height: 24 },
  ]),
  rails: [{ x: 0, y: 626, width: 2400, height: 16 }],
  pond: null,
  plaza: { x: 804, y: 660, width: 792, height: 640 },
  scenery: [
    ...skyline,
    ...blocks,
    ...lampXs.flatMap((x) => [
      { type: 'lamp' as const, x, y: 528 },
      { type: 'lamp' as const, x, y: 1478 },
    ]),
    ...[730, 814, 1586, 1670].flatMap((x) => [720, 960, 1200].map((y) => ({ type: 'lamp' as const, x, y }))),
    ...Array.from({ length: 10 }, (_, index) => ({ type: 'pylon' as const, x: 120 + index * 240, y: 662 })),
    { type: 'fountain', x: 1200, y: 1000 },
    { type: 'bench', x: 1080, y: 1100 },
    { type: 'bench', x: 1320, y: 1100 },
    { type: 'bench', x: 1080, y: 880 },
    { type: 'bench', x: 1320, y: 880 },
    { type: 'lamp', x: 1000, y: 960 },
    { type: 'lamp', x: 1400, y: 960 },
    { type: 'crystal', x: 880, y: 780 },
    { type: 'crystal', x: 1520, y: 780 },
    { type: 'crystal', x: 880, y: 1250 },
    { type: 'crystal', x: 1520, y: 1250 },
    { type: 'crystal', x: 1000, y: 740 },
    { type: 'crystal', x: 1400, y: 740 },
    { type: 'crystal', x: 960, y: 1180 },
    { type: 'crystal', x: 1440, y: 1180 },
    { type: 'billboard', x: 930, y: 1290 },
    { type: 'billboard', x: 1470, y: 1290 },
    { type: 'billboard', x: 800, y: 515 },
    { type: 'billboard', x: 1620, y: 515 },
    { type: 'crystal', x: 310, y: 900 },
    { type: 'crystal', x: 510, y: 900 },
    { type: 'crystal', x: 310, y: 1060 },
    { type: 'crystal', x: 510, y: 1060 },
    { type: 'crystal', x: 1850, y: 900 },
    { type: 'crystal', x: 2050, y: 900 },
    { type: 'crystal', x: 1850, y: 1060 },
    { type: 'crystal', x: 2050, y: 1060 },
    { type: 'crystal', x: 160, y: 700 },
    { type: 'crystal', x: 2240, y: 700 },
    { type: 'crystal', x: 160, y: 1300 },
    { type: 'crystal', x: 2240, y: 1300 },
  ],
  npcs: [
    { name: 'fantasma', x: 560, y: 515, range: 90, speed: 0.6 },
    { name: 'morcego', x: 1075, y: 515, range: 70, speed: 0.9 },
    { name: 'slime', x: 1750, y: 515, range: 70, speed: 0.5 },
    { name: 'cogumelo', x: 1160, y: 1365, range: 30, speed: 0.4 },
    { name: 'olho', x: 700, y: 1365, range: 100, speed: 0.5 },
    { name: 'besouro', x: 2000, y: 1365, range: 40, speed: 0.7 },
    { name: 'gato', x: 400, y: 1365, range: 60, speed: 0.5 },
    { name: 'robo', x: 1500, y: 515, range: 50, speed: 0.45 },
    { name: 'aranha', x: 1550, y: 1365, range: 40, speed: 0.6 },
    { name: 'lagarta', x: 1000, y: 1150, range: 50, speed: 0.4 },
  ],
  cars: [
    { kind: 'hover', y: 546, from: -300, to: 2700, duration: 22, delay: 0, color: 'accent' },
    { kind: 'hover', y: 546, from: -300, to: 2700, duration: 22, delay: -11, color: 'white' },
    { kind: 'hover', y: 578, from: 2700, to: -300, duration: 28, delay: -6, color: 'grey' },
    { kind: 'hover', y: 578, from: 2700, to: -300, duration: 28, delay: -20, color: 'accent' },
    { kind: 'hover', y: 1396, from: 2700, to: -300, duration: 24, delay: -3, color: 'white' },
    { kind: 'hover', y: 1396, from: 2700, to: -300, duration: 24, delay: -15, color: 'grey' },
    { kind: 'hover', y: 1428, from: -300, to: 2700, duration: 30, delay: -9, color: 'accent' },
    { kind: 'hover', y: 1428, from: -300, to: 2700, duration: 30, delay: -24, color: 'white' },
    { kind: 'train', y: 634, from: -400, to: 2800, duration: 18, delay: 0, color: 'accent' },
    { kind: 'train', y: 634, from: -400, to: 2800, duration: 18, delay: -9, color: 'accent' },
    { kind: 'drone', y: 120, from: -200, to: 2600, duration: 34, delay: 0, color: 'white' },
    { kind: 'drone', y: 230, from: 2600, to: -200, duration: 40, delay: -12, color: 'white' },
    { kind: 'drone', y: 360, from: -200, to: 2600, duration: 46, delay: -25, color: 'white' },
    { kind: 'drone', y: 700, from: 2600, to: -200, duration: 52, delay: -8, color: 'white' },
    { kind: 'drone', y: 1100, from: -200, to: 2600, duration: 44, delay: -30, color: 'white' },
    { kind: 'drone', y: 1460, from: 2600, to: -200, duration: 38, delay: -16, color: 'white' },
  ],
  roadStyle: 'asphalt',
  ground: 'concrete',
}

export const scenes: Record<SceneId, Scene> = { village, city }
