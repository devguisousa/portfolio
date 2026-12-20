import { Dumbbell, House, Mail, Package, Ticket, Wallet, Wrench } from 'lucide-react'
import type { CreatureName } from '../components/PixelCreature'
import type { Place } from './places'
import type { NatureType } from './sprites'

export type SceneId = 'village' | 'city'

export type Rect = { x: number; y: number; width: number; height: number }

export type SceneNpc = { name: CreatureName; x: number; y: number; range: number; speed: number }

export type Car = {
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
  pond: Rect | null
  plaza: Rect | null
  scenery: { type: NatureType; x: number; y: number }[]
  npcs: SceneNpc[]
  cars: Car[]
  roadStyle: 'dirt' | 'asphalt'
  ground: 'grass' | 'concrete'
}

const villagePlaces: Place[] = [
  { id: 'about', x: 300, y: 300, icon: House, building: 'house', hue: 0 },
  { id: 'stack', x: 800, y: 290, icon: Wrench, building: 'workshop', hue: 300 },
  { id: 'contact', x: 1300, y: 300, icon: Mail, building: 'post', hue: 40 },
  { id: 'fluxo', x: 260, y: 770, icon: Wallet, building: 'shop', hue: 0 },
  { id: 'estoque', x: 620, y: 790, icon: Package, building: 'shop', hue: 70 },
  { id: 'academia', x: 980, y: 790, icon: Dumbbell, building: 'shop', hue: 150 },
  { id: 'filaZero', x: 1340, y: 770, icon: Ticket, building: 'shop', hue: 230 },
]

const village: Scene = {
  id: 'village',
  world: { width: 1600, height: 1000, margin: 240 },
  start: { x: 800, y: 600 },
  places: villagePlaces,
  roads: [
    { x: 100, y: 416, width: 1400, height: 48 },
    { x: 100, y: 896, width: 1400, height: 48 },
    { x: 100, y: 416, width: 48, height: 528 },
    { x: 1452, y: 416, width: 48, height: 528 },
    { x: 776, y: 416, width: 48, height: 528 },
    ...villagePlaces.map((place) => {
      const roadTop = place.y < 600 ? 416 : 896
      return { x: place.x - 20, y: place.y, width: 40, height: roadTop - place.y }
    }),
  ],
  crosswalks: [],
  pond: { x: 960, y: 520, width: 230, height: 130 },
  plaza: null,
  scenery: [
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
  ],
  npcs: [
    { name: 'fantasma', x: 560, y: 600, range: 90, speed: 0.6 },
    { name: 'morcego', x: 1075, y: 500, range: 70, speed: 0.9 },
    { name: 'slime', x: 300, y: 620, range: 70, speed: 0.5 },
    { name: 'cogumelo', x: 1160, y: 870, range: 30, speed: 0.4 },
    { name: 'olho', x: 980, y: 985, range: 100, speed: 0.5 },
    { name: 'besouro', x: 470, y: 250, range: 40, speed: 0.7 },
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

const city: Scene = {
  id: 'city',
  world: { width: 2400, height: 1500, margin: 240 },
  start: { x: 1200, y: 900 },
  places: cityPlaces,
  roads: [
    { x: 60, y: 530, width: 2280, height: 64 },
    { x: 60, y: 1380, width: 2280, height: 64 },
    ...avenueXs.map((x) => ({ x, y: 530, width: 64, height: 914 })),
    ...cityPlaces.map((place) => {
      const roadTop = place.y < 750 ? 530 : 1380
      return { x: place.x - 20, y: place.y, width: 40, height: roadTop - place.y }
    }),
  ],
  crosswalks: avenueXs.flatMap((x) => [
    { x, y: 594, width: 64, height: 24 },
    { x, y: 1356, width: 64, height: 24 },
  ]),
  pond: null,
  plaza: { x: 804, y: 660, width: 792, height: 640 },
  scenery: [
    ...lampXs.flatMap((x) => [
      { type: 'lamp' as const, x, y: 528 },
      { type: 'lamp' as const, x, y: 1478 },
    ]),
    { type: 'fountain', x: 1200, y: 1000 },
    { type: 'bench', x: 1080, y: 1100 },
    { type: 'bench', x: 1320, y: 1100 },
    { type: 'bench', x: 1080, y: 880 },
    { type: 'bench', x: 1320, y: 880 },
    { type: 'tree', x: 880, y: 760 },
    { type: 'tree', x: 1520, y: 760 },
    { type: 'tree', x: 880, y: 1250 },
    { type: 'tree', x: 1520, y: 1250 },
    { type: 'tree', x: 1000, y: 730 },
    { type: 'tree', x: 1400, y: 730 },
    { type: 'tree', x: 60, y: 150 },
    { type: 'tree', x: 160, y: 110 },
    { type: 'tree', x: 2300, y: 150 },
    { type: 'tree', x: 2200, y: 110 },
    { type: 'tree', x: 300, y: 720 },
    { type: 'tree', x: 600, y: 720 },
    { type: 'tree', x: 300, y: 1230 },
    { type: 'tree', x: 600, y: 1230 },
    { type: 'tree', x: 1800, y: 720 },
    { type: 'tree', x: 2100, y: 720 },
    { type: 'tree', x: 1800, y: 1230 },
    { type: 'tree', x: 2100, y: 1230 },
    { type: 'hedge', x: 200, y: 490 },
    { type: 'hedge', x: 520, y: 490 },
    { type: 'hedge', x: 900, y: 490 },
    { type: 'hedge', x: 1500, y: 490 },
    { type: 'hedge', x: 1800, y: 490 },
    { type: 'hedge', x: 2200, y: 490 },
    { type: 'hedge', x: 150, y: 1340 },
    { type: 'hedge', x: 600, y: 1340 },
    { type: 'hedge', x: 1200, y: 1340 },
    { type: 'hedge', x: 1800, y: 1340 },
    { type: 'hedge', x: 2250, y: 1340 },
    { type: 'hedge', x: 450, y: 960 },
    { type: 'hedge', x: 1950, y: 960 },
    { type: 'flower', x: 1000, y: 1180 },
    { type: 'flower', x: 1400, y: 1180 },
    { type: 'grass', x: 900, y: 1000 },
    { type: 'grass', x: 1500, y: 1000 },
  ],
  npcs: [
    { name: 'fantasma', x: 560, y: 515, range: 90, speed: 0.6 },
    { name: 'morcego', x: 1075, y: 515, range: 70, speed: 0.9 },
    { name: 'slime', x: 1750, y: 515, range: 70, speed: 0.5 },
    { name: 'cogumelo', x: 1160, y: 1365, range: 30, speed: 0.4 },
    { name: 'olho', x: 700, y: 1365, range: 100, speed: 0.5 },
    { name: 'besouro', x: 2000, y: 1365, range: 40, speed: 0.7 },
  ],
  cars: [
    { y: 546, from: -300, to: 2700, duration: 22, delay: 0, color: 'accent' },
    { y: 546, from: -300, to: 2700, duration: 22, delay: -11, color: 'white' },
    { y: 578, from: 2700, to: -300, duration: 28, delay: -6, color: 'grey' },
    { y: 578, from: 2700, to: -300, duration: 28, delay: -20, color: 'accent' },
    { y: 1396, from: 2700, to: -300, duration: 24, delay: -3, color: 'white' },
    { y: 1396, from: 2700, to: -300, duration: 24, delay: -15, color: 'grey' },
    { y: 1428, from: -300, to: 2700, duration: 30, delay: -9, color: 'accent' },
    { y: 1428, from: -300, to: 2700, duration: 30, delay: -24, color: 'white' },
  ],
  roadStyle: 'asphalt',
  ground: 'concrete',
}

export const scenes: Record<SceneId, Scene> = { village, city }
