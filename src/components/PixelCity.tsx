import { useDeferredValue, useEffect, useRef } from 'react'
import styled from '@emotion/styled'
import { creatures } from '../data/creatures'
import { reduceMotion } from '../reduceMotion'
import { useTheme } from '../themeContext'

const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5]
const sceneWidth = 320

const Canvas = styled.canvas`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  image-rendering: pixelated;
`

type Rgb = number[]

function toHsl(hex: string) {
  const red = parseInt(hex.slice(1, 3), 16) / 255
  const green = parseInt(hex.slice(3, 5), 16) / 255
  const blue = parseInt(hex.slice(5, 7), 16) / 255
  const max = Math.max(red, green, blue)
  const min = Math.min(red, green, blue)
  const light = (max + min) / 2
  if (max === min) {
    return [260, 0]
  }
  const diff = max - min
  const saturation = light > 0.5 ? diff / (2 - max - min) : diff / (max + min)
  const hue = max === red ? (green - blue) / diff + (green < blue ? 6 : 0) : max === green ? (blue - red) / diff + 2 : (red - green) / diff + 4
  return [hue * 60, saturation * 100]
}

function hsl(hue: number, saturation: number, light: number): Rgb {
  const s = saturation / 100
  const l = light / 100
  const k = (n: number) => (n + hue / 30) % 12
  const a = s * Math.min(l, 1 - l)
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)))
  return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)]
}

function css([red, green, blue]: Rgb, alpha = 1) {
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`
}

function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let value = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

type Tower = { x: number; width: number; top: number; leds: { x: number; y: number; phase: number; color: number }[] }
type Cable = { points: { x: number; y: number }[]; packets: { at: number; speed: number; back: boolean }[] }

const walkers = ['slime', 'gato', 'robo'] as const

export function PixelCity() {
  const ref = useRef<HTMLCanvasElement>(null)
  const { accent: currentAccent, time } = useTheme()
  const accent = useDeferredValue(currentAccent)

  useEffect(() => {
    const canvas = ref.current!
    const context = canvas.getContext('2d')!
    const [hue, rawSaturation] = toHsl(accent)
    const sat = Math.max(rawSaturation, 35)
    const day = time === 'day'
    const sky = day
      ? [hsl(205, 80, 62), hsl(200, 80, 72), hsl(195, 75, 82), hsl(190, 70, 90), hsl(40, 90, 92)]
      : [[8, 9, 12], hsl(hue, sat * 0.6, 10), hsl(hue, sat * 0.8, 18), hsl(hue, sat, 30), hsl(hue + 30, sat, 42)]
    const farColor = day ? hsl(hue, 25, 70) : hsl(hue, sat * 0.45, 16)
    const towerColor = day ? hsl(hue, 18, 34) : hsl(hue, 25, 9)
    const rackLine = day ? hsl(hue, 18, 44) : hsl(hue, 25, 15)
    const windowColor = hsl(hue + 40, 90, 75)
    const ledColors = [hsl(hue, sat, 65), hsl(140, 80, 60), hsl(40, 95, 62)]
    const packetColor = day ? hsl(hue, sat, 45) : hsl(hue, sat, 75)
    const creatureColors: Record<string, Rgb> = { o: [13, 8, 24], a: hsl(hue, sat, 28), b: hsl(hue, sat, 58), c: hsl(hue, sat, 80), p: [244, 114, 182], w: [245, 243, 255], g: [74, 222, 128], y: [34, 211, 238] }
    const pointer = { x: 0, smooth: 0 }
    let width = sceneWidth
    let height = 160
    let ground = 140
    let background = document.createElement('canvas')
    let farLayer = document.createElement('canvas')
    let towerLayer = document.createElement('canvas')
    let towers: Tower[] = []
    let cables: Cable[] = []
    let stars: { x: number; y: number; phase: number }[] = []
    let frame = 0
    let count = 0

    function build() {
      const random = seeded(7)
      width = sceneWidth
      height = Math.max(100, Math.round((sceneWidth * canvas.clientHeight) / Math.max(canvas.clientWidth, 1)))
      ground = height - 14
      canvas.width = width
      canvas.height = height

      background = document.createElement('canvas')
      background.width = width
      background.height = height
      const backgroundContext = background.getContext('2d')!
      const image = backgroundContext.createImageData(width, height)
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const threshold = bayer[(y % 4) * 4 + (x % 4)] / 16 - 0.5
          const level = Math.max(0, Math.min(4, Math.floor(Math.pow(y / ground, 1.5) * 4.4 + threshold)))
          const color = sky[level]
          const index = (y * width + x) * 4
          image.data[index] = color[0]
          image.data[index + 1] = color[1]
          image.data[index + 2] = color[2]
          image.data[index + 3] = 255
        }
      }
      backgroundContext.putImageData(image, 0, 0)
      const orbX = Math.round(width * 0.16)
      const orbY = Math.round(height * 0.2)
      backgroundContext.fillStyle = css(day ? [255, 236, 150] : [236, 236, 241])
      for (let y = -9; y <= 9; y++) {
        for (let x = -9; x <= 9; x++) {
          const inside = x * x + y * y <= 81
          const bite = !day && (x - 4) * (x - 4) + (y - 2) * (y - 2) <= 64
          if (inside && !bite) {
            backgroundContext.fillRect(orbX + x, orbY + y, 1, 1)
          }
        }
      }

      stars = Array.from({ length: day ? 0 : 60 }, () => ({ x: Math.floor(random() * width), y: Math.floor(random() * ground * 0.55), phase: random() * 6 }))

      farLayer = document.createElement('canvas')
      farLayer.width = width + 60
      farLayer.height = height
      const farContext = farLayer.getContext('2d')!
      let x = 0
      while (x < farLayer.width) {
        const buildingWidth = 8 + Math.floor(random() * 14)
        const top = ground - 20 - Math.floor(random() * height * 0.35)
        farContext.fillStyle = css(farColor)
        farContext.fillRect(x, top, buildingWidth, ground - top)
        if (!day) {
          farContext.fillStyle = css(windowColor, 0.55)
          for (let wy = top + 3; wy < ground - 3; wy += 4) {
            for (let wx = x + 2; wx < x + buildingWidth - 2; wx += 3) {
              if (random() < 0.18) {
                farContext.fillRect(wx, wy, 1, 1)
              }
            }
          }
        }
        x += buildingWidth + 1
      }

      towerLayer = document.createElement('canvas')
      towerLayer.width = width + 120
      towerLayer.height = height
      const towerContext = towerLayer.getContext('2d')!
      towers = []
      x = 4
      while (x < towerLayer.width - 20) {
        const towerWidth = 18 + Math.floor(random() * 16)
        const top = ground - 30 - Math.floor(random() * height * 0.42)
        const leds: Tower['leds'] = []
        towerContext.fillStyle = css(towerColor)
        towerContext.fillRect(x, top, towerWidth, ground - top)
        towerContext.fillRect(x + Math.floor(towerWidth / 2), top - 6, 1, 6)
        towerContext.fillStyle = css(rackLine)
        for (let ry = top + 4; ry < ground - 2; ry += 5) {
          towerContext.fillRect(x + 2, ry, towerWidth - 4, 1)
          if (random() < 0.7) {
            leds.push({ x: x + 3 + Math.floor(random() * (towerWidth - 8)), y: ry + 2, phase: random() * 6, color: Math.floor(random() * 3) })
          }
        }
        towers.push({ x, width: towerWidth, top, leds })
        x += towerWidth + 10 + Math.floor(random() * 14)
      }

      cables = []
      for (let index = 0; index < towers.length - 1; index++) {
        const from = towers[index]
        const to = towers[index + 1]
        const startX = from.x + from.width - 2
        const startY = from.top + 4
        const endX = to.x + 2
        const endY = to.top + 4
        const sag = 8 + Math.abs(endX - startX) * 0.25
        const points = []
        for (let step = 0; step <= 30; step++) {
          const t = step / 30
          points.push({ x: startX + (endX - startX) * t, y: startY + (endY - startY) * t + Math.sin(Math.PI * t) * sag })
        }
        cables.push({ points, packets: [{ at: random(), speed: 0.15 + random() * 0.25, back: random() < 0.4 }] })
      }
    }

    function handleMove(event: PointerEvent) {
      pointer.x = event.clientX / window.innerWidth - 0.5
    }

    function drawCreature(name: (typeof walkers)[number], left: number, flip: boolean, hop: number) {
      const rows = creatures[name]
      const top = ground - rows.length - hop
      rows.forEach((row, rowIndex) => {
        for (let column = 0; column < row.length; column++) {
          const key = flip ? row[row.length - 1 - column] : row[column]
          const color = creatureColors[key]
          if (color) {
            context.fillStyle = css(color)
            context.fillRect(Math.round(left + column), top + rowIndex, 1, 1)
          }
        }
      })
    }

    function draw(now: number) {
      const t = now / 1000
      pointer.smooth += (pointer.x - pointer.smooth) * 0.05
      context.drawImage(background, 0, 0)

      stars.forEach((star) => {
        context.fillStyle = `rgba(255, 255, 255, ${0.3 + 0.7 * Math.abs(Math.sin(t * 1.3 + star.phase))})`
        context.fillRect(star.x, star.y, 1, 1)
      })

      if (day) {
        context.fillStyle = 'rgba(255, 255, 255, 0.9)'
        for (let cloud = 0; cloud < 3; cloud++) {
          const cloudX = Math.round(((t * (4 + cloud * 2) + cloud * 120) % (width + 60)) - 40)
          const cloudY = 14 + cloud * 12
          context.fillRect(cloudX, cloudY, 26, 4)
          context.fillRect(cloudX + 5, cloudY - 3, 14, 3)
        }
      }

      const farOffset = Math.round(-30 - pointer.smooth * 12)
      context.drawImage(farLayer, farOffset, 0)

      const towerOffset = Math.round(-60 - pointer.smooth * 28)
      context.drawImage(towerLayer, towerOffset, 0)

      towers.forEach((tower) => {
        context.fillStyle = Math.sin(t * 3 + tower.x) > 0 ? 'rgba(255, 70, 70, 1)' : 'rgba(120, 30, 30, 1)'
        context.fillRect(tower.x + Math.floor(tower.width / 2) + towerOffset, tower.top - 7, 1, 1)
        tower.leds.forEach((led) => {
          const on = Math.sin(t * (2 + led.color) + led.phase) > -0.2
          context.fillStyle = css(ledColors[led.color], on ? 1 : 0.25)
          context.fillRect(led.x + towerOffset, led.y, 2, 1)
        })
      })

      cables.forEach((cable) => {
        context.fillStyle = css(day ? [40, 44, 54] : [70, 74, 90], 0.9)
        cable.points.forEach((point) => context.fillRect(Math.round(point.x + towerOffset), Math.round(point.y), 1, 1))
        cable.packets.forEach((packet) => {
          packet.at = (packet.at + packet.speed * 0.016) % 1
          const progress = packet.back ? 1 - packet.at : packet.at
          const point = cable.points[Math.floor(progress * (cable.points.length - 1))]
          context.fillStyle = css(packetColor)
          context.fillRect(Math.round(point.x + towerOffset) - 1, Math.round(point.y) - 1, 3, 2)
        })
      })

      context.fillStyle = css(day ? [70, 74, 86] : [12, 13, 17])
      context.fillRect(0, ground, width, height - ground)
      context.fillStyle = css(day ? [235, 220, 120] : hsl(hue, sat, 40), 0.8)
      for (let dash = -((t * 20) % 16); dash < width; dash += 16) {
        context.fillRect(Math.round(dash), ground + 6, 8, 1)
      }

      walkers.forEach((name, index) => {
        const span = width + 40
        const speed = 10 + index * 4
        const position = (t * speed + index * 110) % (span * 2)
        const forward = position < span
        const left = forward ? position - 20 : span * 2 - position - 20
        drawCreature(name, left, !forward, Math.floor(t * 6 + index) % 2)
      })
    }

    function tick(now: number) {
      count++
      if (count % 2 === 0) {
        draw(now)
      }
      frame = requestAnimationFrame(tick)
    }

    function handleResize() {
      build()
      draw(performance.now())
    }

    build()
    window.addEventListener('resize', handleResize)
    window.addEventListener('pointermove', handleMove)
    if (reduceMotion) {
      draw(0)
    } else {
      frame = requestAnimationFrame(tick)
    }

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', handleMove)
    }
  }, [accent, time])

  return <Canvas ref={ref} aria-hidden="true" />
}
