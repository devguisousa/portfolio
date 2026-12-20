import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import type { Scene } from '../data/scenes'
import { nature, spriteColors } from '../data/sprites'
import type { NatureType } from '../data/sprites'
import { PixelArt } from './PixelArt'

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
    box-shadow: inset 0 0 0 3px color-mix(in srgb, var(--accent) 65%, #1c1f28);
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
`

const Rail = styled.div`
  position: absolute;
  z-index: 2400;
  background-color: #2a2f3d;
  background-image: repeating-linear-gradient(90deg, #3b4256 0 8px, transparent 8px 16px);
  box-shadow: 0 -3px 0 var(--accent), 0 10px 0 rgba(0, 0, 0, 0.45);
  pointer-events: none;
`

const Crosswalk = styled.div`
  position: absolute;
  z-index: 0;
  background: repeating-linear-gradient(90deg, #f1f2f4 0 8px, transparent 8px 16px);
`

const Plaza = styled.div`
  position: absolute;
  z-index: 0;
  border: 4px solid #b9bcc4;
  background-color: #1f4a2e;
  background-image: radial-gradient(#2c6339 1.5px, transparent 2px), radial-gradient(#275a34 1.5px, transparent 2px);
  background-size: 32px 32px, 32px 32px;
  background-position: 0 0, 16px 16px;
  transition: background-color 0.8s;

  &[data-tech='true'] {
    border-color: var(--accent);
    background-color: #121620;
    background-image: linear-gradient(color-mix(in srgb, var(--accent) 25%, transparent) 1px, transparent 1px),
      linear-gradient(90deg, color-mix(in srgb, var(--accent) 25%, transparent) 1px, transparent 1px);
    background-size: 48px 48px;
    background-position: 0 0;
  }

  html[data-time='day'] & {
    background-color: #4a9a50;
    background-image: radial-gradient(#5db35f 1.5px, transparent 2px), radial-gradient(#53a858 1.5px, transparent 2px);
  }

  html[data-time='day'] &[data-tech='true'] {
    background-color: #cdd6e6;
    background-image: linear-gradient(color-mix(in srgb, var(--accent) 35%, transparent) 1px, transparent 1px),
      linear-gradient(90deg, color-mix(in srgb, var(--accent) 35%, transparent) 1px, transparent 1px);
  }
`

const shimmer = keyframes`
  50% {
    opacity: 0.15;
  }
`

const Pond = styled.div`
  position: absolute;
  z-index: 1;
  background: #2f7fd1;
  clip-path: polygon(16px 0, calc(100% - 16px) 0, calc(100% - 16px) 8px, calc(100% - 8px) 8px, calc(100% - 8px) 16px, 100% 16px, 100% calc(100% - 16px), calc(100% - 8px) calc(100% - 16px), calc(100% - 8px) calc(100% - 8px), calc(100% - 16px) calc(100% - 8px), calc(100% - 16px) 100%, 16px 100%, 16px calc(100% - 8px), 8px calc(100% - 8px), 8px calc(100% - 16px), 0 calc(100% - 16px), 0 16px, 8px 16px, 8px 8px, 16px 8px);

  span {
    position: absolute;
    height: 4px;
    background: #9fd3ff;
    animation: ${shimmer} 2s steps(2) infinite;
  }
`

const Scenery = styled.div`
  position: absolute;
  translate: -50% -100%;
  pointer-events: none;
`

const Glow = styled.span`
  position: absolute;
  left: 50%;
  translate: -50% -50%;
  border-radius: 50%;
  transition: opacity 1s;

  html[data-time='day'] & {
    opacity: 0;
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
  lamp: { size: 200, top: 8, color: 'var(--accent)' },
  campfire: { size: 280, top: 14, color: '#ff9a3c' },
  billboard: { size: 260, top: 16, color: 'var(--accent)' },
  crystal: { size: 150, top: 24, color: '#2de2e6' },
}

type GroundProps = {
  scene: Scene
}

export function Ground({ scene }: GroundProps) {
  const { roads, crosswalks, rails, pond, plaza, scenery, roadStyle } = scene

  return (
    <>
      {roads.map((road, index) => (
        <Road
          key={index}
          data-style={roadStyle}
          data-axis={road.width > road.height ? 'x' : 'y'}
          data-link={Math.min(road.width, road.height) < 60}
          style={{ left: road.x, top: road.y, width: road.width, height: road.height }}
        />
      ))}
      {crosswalks.map((crosswalk, index) => (
        <Crosswalk key={index} style={{ left: crosswalk.x, top: crosswalk.y, width: crosswalk.width, height: crosswalk.height }} />
      ))}
      {rails.map((rail, index) => (
        <Rail key={index} style={{ left: rail.x, top: rail.y, width: rail.width, height: rail.height }} />
      ))}
      {plaza && <Plaza data-tech={scene.ground === 'concrete'} style={{ left: plaza.x, top: plaza.y, width: plaza.width, height: plaza.height }} />}
      {pond && (
        <Pond style={{ left: pond.x, top: pond.y, width: pond.width, height: pond.height }}>
          <span style={{ left: 40, top: 34, width: 48 }} />
          <span style={{ left: 120, top: 70, width: 64, animationDelay: '0.7s' }} />
          <span style={{ left: 60, top: 100, width: 32, animationDelay: '1.3s' }} />
        </Pond>
      )}
      {scenery.map((item, index) => (
        <Scenery key={index} style={{ left: item.x, top: item.y, zIndex: item.y }}>
          {glows[item.type] && (
            <Glow
              style={{
                top: glows[item.type]!.top,
                width: glows[item.type]!.size,
                height: glows[item.type]!.size,
                background: `radial-gradient(circle, color-mix(in srgb, ${glows[item.type]!.color} 45%, transparent), transparent 65%)`,
              }}
            />
          )}
          <PixelArt rows={nature[item.type]} colors={spriteColors} pixel={pixelSizes[item.type] ?? 4} />
        </Scenery>
      ))}
    </>
  )
}
