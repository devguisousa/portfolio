import type { CSSProperties } from 'react'
import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import type { Scene } from '../data/scenes'
import { blades, nature, spriteColors } from '../data/sprites'
import type { NatureType } from '../data/sprites'
import { PixelArt } from './PixelArt'

const day = "html[data-time='day'] &"

const Road = styled.div`
  position: absolute;
  z-index: 0;
  background-color: #8a6d4b;
  background-image: radial-gradient(#9c7e59 1.5px, transparent 2px);
  background-size: 12px 12px;
  box-shadow: inset 0 0 0 3px #745a3d;

  &[data-style='asphalt'] {
    background-color: #1c1f28;
    background-image: none;
    box-shadow: inset 0 0 0 3px color-mix(in srgb, var(--accent) 65%, #1c1f28), 0 0 0 6px #4b5263;
    transition: background-color 0.8s;
  }

  &[data-style='asphalt'][data-link='true'] {
    background-color: #3a4052;
    box-shadow: inset 0 0 0 3px #4d556b;
  }

  &[data-style='asphalt'][data-axis='x']:not([data-link='true']) {
    background-image: linear-gradient(90deg, var(--accent) 24px, transparent 24px);
    background-size: 48px 4px;
    background-position: 0 50%;
    background-repeat: repeat-x;
  }

  &[data-style='asphalt'][data-axis='y']:not([data-link='true']) {
    background-image: linear-gradient(var(--accent) 24px, transparent 24px);
    background-size: 4px 48px;
    background-position: 50% 0;
    background-repeat: repeat-y;
  }

  ${day}[data-style='asphalt'] {
    background-color: #5b6273;
    box-shadow: inset 0 0 0 3px color-mix(in srgb, var(--accent) 50%, #5b6273), 0 0 0 6px #f2f4f8;
  }

  ${day}[data-style='asphalt'][data-link='true'] {
    background-color: #b4bac6;
    box-shadow: inset 0 0 0 3px #9aa1ae;
  }
`

const Crosswalk = styled.div`
  position: absolute;
  z-index: 0;
  background: repeating-linear-gradient(90deg, #f1f2f4 0 8px, transparent 8px 16px);

  &[data-across='true'] {
    background: repeating-linear-gradient(180deg, #f1f2f4 0 8px, transparent 8px 16px);
  }
`

const Plaza = styled.div`
  position: absolute;
  z-index: 0;
  border: 4px solid var(--accent);
  background-color: #121620;
  background-image: linear-gradient(color-mix(in srgb, var(--accent) 25%, transparent) 1px, transparent 1px),
    linear-gradient(90deg, color-mix(in srgb, var(--accent) 25%, transparent) 1px, transparent 1px);
  background-size: 40px 40px;
  transition: background-color 0.8s;

  ${day} {
    background-color: #f4f6fa;
    background-image: linear-gradient(color-mix(in srgb, var(--accent) 30%, transparent) 1px, transparent 1px),
      linear-gradient(90deg, color-mix(in srgb, var(--accent) 30%, transparent) 1px, transparent 1px);
  }
`

const shimmer = keyframes`
  50% {
    opacity: 0.15;
    translate: 8px 0;
  }
`

const Pond = styled.div`
  position: absolute;
  z-index: 1;
  background: #2f7fd1;
  box-shadow: inset 0 -10px 0 #2768ad;
  clip-path: polygon(16px 0, calc(100% - 16px) 0, calc(100% - 16px) 8px, calc(100% - 8px) 8px, calc(100% - 8px) 16px, 100% 16px, 100% calc(100% - 16px), calc(100% - 8px) calc(100% - 16px), calc(100% - 8px) calc(100% - 8px), calc(100% - 16px) calc(100% - 8px), calc(100% - 16px) 100%, 16px 100%, 16px calc(100% - 8px), 8px calc(100% - 8px), 8px calc(100% - 16px), 0 calc(100% - 16px), 0 16px, 8px 16px, 8px 8px, 16px 8px);

  span {
    position: absolute;
    height: 4px;
    background: #9fd3ff;
    animation: ${shimmer} 2.4s steps(3) infinite;
  }
`

const ripples = [
  { left: 40, top: 30, width: 48, delay: 0 },
  { left: 150, top: 56, width: 64, delay: 0.7 },
  { left: 70, top: 92, width: 32, delay: 1.3 },
  { left: 210, top: 100, width: 40, delay: 0.4 },
  { left: 200, top: 24, width: 24, delay: 1.8 },
]

const sway = keyframes`
  50% {
    transform: skewX(-3deg);
  }
`

const flicker = keyframes`
  0%,
  88%,
  92%,
  100% {
    filter: brightness(1);
  }
  90% {
    filter: brightness(1.6);
  }
`

const Scenery = styled.div`
  position: absolute;
  translate: -50% -100%;
  pointer-events: none;

  &[data-type='tree'] svg,
  &[data-type='bush'] svg {
    transform-origin: 50% 100%;
    animation: ${sway} 3.2s steps(2) infinite;
    animation-delay: var(--delay);
  }

  &[data-type='billboard'] svg {
    animation: ${flicker} 3s infinite;
    animation-delay: var(--delay);
  }
`

const Glow = styled.span`
  position: absolute;
  left: 50%;
  translate: -50% -50%;
  border-radius: 50%;
  transition: opacity 1s;

  ${day} {
    opacity: 0;
  }
`

const rise = keyframes`
  from {
    opacity: 0.8;
    translate: 0 0;
  }
  to {
    opacity: 0;
    translate: 6px -36px;
    scale: 1.8;
  }
`

const Smoke = styled.span`
  position: absolute;
  left: 58px;
  top: -6px;

  i {
    position: absolute;
    width: 8px;
    height: 8px;
    background: #c9ccd3;
    opacity: 0;
    animation: ${rise} 2.4s steps(6) infinite;
  }
`

const spin = keyframes`
  to {
    rotate: 90deg;
  }
`

const Blades = styled.span`
  position: absolute;
  left: 40px;
  top: 24px;
  translate: -50% -50%;

  svg {
    display: block;
    animation: ${spin} 0.9s steps(2) infinite;
  }
`

const blink = keyframes`
  50% {
    opacity: 0.15;
  }
`

const Beacon = styled.span`
  position: absolute;
  left: 50%;
  top: -6px;
  width: 6px;
  height: 6px;
  margin-left: -3px;
  background: #ff3d5a;
  box-shadow: 0 0 8px 2px rgba(255, 61, 90, 0.7);
  animation: ${blink} 1.4s steps(2) infinite;
  animation-delay: var(--delay);
`

const splash = keyframes`
  50% {
    translate: 0 -10px;
  }
`

const Spray = styled.span`
  position: absolute;
  left: 50%;
  top: -4px;

  i {
    position: absolute;
    width: 5px;
    height: 5px;
    background: var(--glass);
    animation: ${splash} 0.8s steps(3) infinite;
  }
`

const pixelSizes: Partial<Record<NatureType, number>> = {
  tree: 6,
  fountain: 6,
  crystal: 6,
  cottage: 5,
  barn: 5,
  windmill: 5,
  well: 5,
  tent: 5,
  haystack: 5,
  skyscraper: 5,
  office: 5,
  dome: 5,
  spire: 5,
  billboard: 5,
}

const glows: Partial<Record<NatureType, { size: number; top: number; color: string }>> = {
  lamp: { size: 180, top: 8, color: 'var(--accent)' },
  lantern: { size: 150, top: 8, color: '#ffb347' },
  campfire: { size: 240, top: 14, color: '#ff9a3c' },
  billboard: { size: 220, top: 16, color: 'var(--accent)' },
  crystal: { size: 130, top: 24, color: 'var(--glass)' },
}

const beacons: NatureType[] = ['skyscraper', 'spire']

function Effects({ type }: { type: NatureType }) {
  if (type === 'cottage') {
    return (
      <Smoke>
        {[0, 0.8, 1.6].map((delay) => (
          <i key={delay} style={{ animationDelay: `${delay}s` }} />
        ))}
      </Smoke>
    )
  }
  if (type === 'windmill') {
    return (
      <Blades>
        <PixelArt rows={blades} colors={spriteColors} pixel={5} />
      </Blades>
    )
  }
  if (type === 'fountain') {
    return (
      <Spray>
        {[-18, -6, 6].map((left, index) => (
          <i key={left} style={{ left, animationDelay: `${index * 0.25}s` }} />
        ))}
      </Spray>
    )
  }
  if (beacons.includes(type)) {
    return <Beacon />
  }
  return null
}

type GroundProps = {
  scene: Scene
}

export function Ground({ scene }: GroundProps) {
  const { roads, crosswalks, pond, plaza, scenery, roadStyle } = scene

  return (
    <>
      {roads.map((road, index) => (
        <Road
          key={index}
          data-style={roadStyle}
          data-axis={road.width > road.height ? 'x' : 'y'}
          data-link={Math.min(road.width, road.height) < 50}
          style={{ left: road.x, top: road.y, width: road.width, height: road.height }}
        />
      ))}
      {crosswalks.map((crosswalk, index) => (
        <Crosswalk
          key={index}
          data-across={crosswalk.height > crosswalk.width}
          style={{ left: crosswalk.x, top: crosswalk.y, width: crosswalk.width, height: crosswalk.height }}
        />
      ))}
      {plaza && <Plaza style={{ left: plaza.x, top: plaza.y, width: plaza.width, height: plaza.height }} />}
      {pond && (
        <Pond style={{ left: pond.x, top: pond.y, width: pond.width, height: pond.height }}>
          {ripples.map((ripple) => (
            <span key={ripple.left} style={{ left: ripple.left, top: ripple.top, width: ripple.width, animationDelay: `${ripple.delay}s` }} />
          ))}
        </Pond>
      )}
      {scenery.map((item, index) => {
        const glow = glows[item.type]
        return (
          <Scenery
            key={index}
            data-type={item.type}
            style={{ left: item.x, top: item.y, zIndex: item.y, '--delay': `${-(index % 7) * 0.45}s` } as CSSProperties}
          >
            {glow && (
              <Glow
                style={{
                  top: glow.top,
                  width: glow.size,
                  height: glow.size,
                  background: `radial-gradient(circle, color-mix(in srgb, ${glow.color} 45%, transparent), transparent 65%)`,
                }}
              />
            )}
            <PixelArt rows={nature[item.type]} colors={spriteColors} pixel={pixelSizes[item.type] ?? 4} />
            <Effects type={item.type} />
          </Scenery>
        )
      })}
    </>
  )
}
