import type { CSSProperties } from 'react'
import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { bird, cloud, moon, skyColors, spriteColors, sun } from '../data/sprites'
import { PixelArt } from './PixelArt'

const night = "html[data-time='night'] &"
const day = "html[data-time='day'] &"

const DaySky = styled.span`
  position: absolute;
  inset: 0;
  display: block;
  background: linear-gradient(#5fb6ff, #bfe6ff);
  opacity: 0;
  transition: opacity 1s;

  ${day} {
    opacity: 1;
  }
`

const Orb = styled.span`
  position: absolute;
  right: 12%;
  top: 14%;
  display: block;
  translate: calc(var(--mx) * -34px) calc(var(--my) * -34px);
  opacity: 0;
  transition: opacity 1s;
`

const SunOrb = styled(Orb)`
  ${day} {
    opacity: 1;
  }
`

const MoonOrb = styled(Orb)`
  ${night} {
    opacity: 1;
  }
`

const drift = keyframes`
  from {
    translate: -200px 0;
  }
  to {
    translate: calc(100vw + 200px) 0;
  }
`

const Cloud = styled.span`
  position: absolute;
  left: 0;
  display: block;
  opacity: 0;
  transition: opacity 1s;
  animation: ${drift} linear infinite;

  ${day} {
    opacity: 0.95;
  }
`

const clouds = [
  { top: '12%', duration: 90, delay: -20 },
  { top: '26%', duration: 120, delay: -70 },
  { top: '8%', duration: 150, delay: -110 },
]

export function Sky() {
  return (
    <>
      <DaySky />
      <SunOrb>
        <PixelArt rows={sun} colors={skyColors} pixel={6} />
      </SunOrb>
      <MoonOrb>
        <PixelArt rows={moon} colors={skyColors} pixel={5} />
      </MoonOrb>
      {clouds.map((item, index) => (
        <Cloud key={index} style={{ top: item.top, animationDuration: `${item.duration}s`, animationDelay: `${item.delay}s` }}>
          <PixelArt rows={cloud} colors={skyColors} pixel={5} />
        </Cloud>
      ))}
    </>
  )
}

const Tint = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: rgba(30, 40, 110, 0.45);
  mix-blend-mode: multiply;
  transition: opacity 1s;

  ${day} {
    opacity: 0;
  }
`

const Shade = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(ellipse at center, transparent 55%, rgba(0, 0, 0, 0.55));
  transition: opacity 1s;

  ${day} {
    opacity: 0.3;
  }
`

export function Lighting() {
  return (
    <>
      <Tint />
      <Shade />
    </>
  )
}

const glow = keyframes`
  0%,
  100% {
    opacity: 0.2;
    translate: 0 0;
  }
  50% {
    opacity: 1;
    translate: 12px -14px;
  }
`

const FireflyLayer = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1500;
  pointer-events: none;
  transition: opacity 1s;

  ${day} {
    opacity: 0;
  }

  span {
    position: absolute;
    width: 4px;
    height: 4px;
    background: #e4ff8a;
    box-shadow: 0 0 8px 2px rgba(228, 255, 138, 0.7);
    animation: ${glow} 4s ease-in-out infinite;
  }
`

const fireflyCount = 10

type FirefliesProps = {
  width: number
  height: number
}

export function Fireflies({ width, height }: FirefliesProps) {
  return (
    <FireflyLayer aria-hidden="true">
      {Array.from({ length: fireflyCount }, (_, index) => (
        <span
          key={index}
          style={{
            left: (index * 397 + 120) % width,
            top: 120 + ((index * 211) % (height - 240)),
            animationDelay: `${-index * 0.7}s`,
            animationDuration: `${3 + (index % 4)}s`,
          }}
        />
      ))}
    </FireflyLayer>
  )
}

const fly = keyframes`
  0% {
    opacity: 0;
    translate: 0 0;
  }
  10%,
  90% {
    opacity: 1;
  }
  50% {
    translate: calc(var(--distance) / 2) -30px;
  }
  100% {
    opacity: 0;
    translate: var(--distance) 0;
  }
`

const flap = keyframes`
  50% {
    scale: 1 -1;
  }
`

const BirdLayer = styled.div`
  position: absolute;
  inset: 0;
  z-index: 2900;
  pointer-events: none;
  transition: opacity 1s;

  ${night} {
    opacity: 0;
  }

  & > span {
    position: absolute;
    animation: ${fly} linear infinite;
  }

  svg {
    display: block;
    animation: ${flap} 0.4s steps(1) infinite;
  }
`

const flock = [
  { top: 120, duration: 18, delay: 0 },
  { top: 140, duration: 18, delay: -0.4 },
  { top: 104, duration: 18, delay: -0.7 },
  { top: 480, duration: 24, delay: -9 },
  { top: 500, duration: 24, delay: -9.5 },
]

export function Birds({ width }: { width: number }) {
  return (
    <BirdLayer aria-hidden="true">
      {flock.map((item, index) => (
        <span
          key={index}
          style={{ left: 40, top: item.top, animationDuration: `${item.duration}s`, animationDelay: `${item.delay}s`, '--distance': `${width - 80}px` } as CSSProperties}
        >
          <PixelArt rows={bird} colors={spriteColors} pixel={3} />
        </span>
      ))}
    </BirdLayer>
  )
}

export const Halo = styled.span`
  position: absolute;
  left: 0;
  top: 0;
  width: 200px;
  height: 200px;
  translate: -50% -68%;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 45%, transparent), transparent 65%);
  pointer-events: none;
  transition: opacity 1s;

  ${day} {
    opacity: 0;
  }
`
