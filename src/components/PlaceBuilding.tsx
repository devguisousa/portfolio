import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { getGuardian } from '../data/places'
import type { Place } from '../data/places'
import { buildings, marker, spriteColors } from '../data/sprites'
import { colors, fonts, gameFrame } from '../theme'
import { PixelArt } from './PixelArt'
import { PixelCreature } from './PixelCreature'

const nearPulse = keyframes`
  50% {
    translate: 0 -6px;
  }
`

const Building = styled.button`
  position: absolute;
  width: 120px;
  height: 108px;
  transition: filter 0.2s, translate 0.2s;
  filter: drop-shadow(6px 6px 0 rgba(0, 0, 0, 0.5));

  svg {
    display: block;
  }

  &:hover,
  &:focus-visible {
    translate: 0 -3px;
    filter: drop-shadow(6px 6px 0 rgba(0, 0, 0, 0.5)) brightness(1.15);
  }

  &[data-near='true'] {
    filter: drop-shadow(0 0 18px color-mix(in srgb, var(--accent) 80%, transparent)) brightness(1.15);
  }
`

const Sign = styled.span`
  position: absolute;
  left: 50%;
  translate: -50% 0;
  display: grid;
  place-items: center;
`

const Guardian = styled.span`
  position: absolute;
  left: 50%;
  bottom: calc(100% - 4px);
  translate: -50% 0;
`

const Marker = styled.span`
  position: absolute;
  left: 50%;
  bottom: calc(100% + 34px);
  translate: -50% 0;
  animation: ${nearPulse} 0.6s steps(2) infinite;
`

const Label = styled.span`
  position: absolute;
  left: 50%;
  top: calc(100% + 8px);
  translate: -50% 0;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 3px 8px;
  white-space: nowrap;
  font-family: ${fonts.title};
  font-size: 0.75rem;
  text-transform: uppercase;
  color: ${colors.text};
  pointer-events: none;
  ${gameFrame}

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    background: ${colors.accent};
  }

  &[data-near='true'] {
    background: ${colors.accent};
    color: ${colors.onAccent};
  }

  &[data-near='true']::before {
    background: ${colors.onAccent};
  }
`

type PlaceBuildingProps = {
  place: Place
  near: boolean
  label: string
  onWalk: (place: Place) => void
}

export function PlaceBuilding({ place, near, label, onWalk }: PlaceBuildingProps) {
  const guardian = getGuardian(place.id)
  const building = buildings[place.building]

  return (
    <Building
      type="button"
      data-near={near}
      data-cursor
      style={{ left: place.x - 60, top: place.y - 108, zIndex: place.y }}
      onClick={() => onWalk(place)}
      aria-label={label}
    >
      <PixelArt rows={building.rows} colors={{ ...spriteColors, r: `oklch(from var(--accent) l c calc(h + ${place.hue}))`, d: near ? 'var(--window)' : spriteColors.d }} pixel={6} />
      <Sign style={{ top: building.signTop, color: building.signColor }}>
        <place.icon size={16} strokeWidth={2.5} />
      </Sign>
      {guardian && (
        <Guardian>
          <PixelCreature name={guardian} pixel={3} />
        </Guardian>
      )}
      {near && (
        <Marker>
          <PixelArt rows={marker} colors={spriteColors} pixel={4} />
        </Marker>
      )}
      <Label data-near={near}>{label}</Label>
    </Building>
  )
}
