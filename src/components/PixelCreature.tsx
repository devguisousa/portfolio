import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { creatures } from '../data/creatures'
import { PixelArt } from './PixelArt'

export type CreatureName = keyof typeof creatures

const creatureColors = {
  o: '#0d0818',
  a: 'color-mix(in srgb, var(--accent) 50%, #000000)',
  b: 'var(--accent)',
  c: 'color-mix(in srgb, var(--accent) 45%, #ffffff)',
  p: '#f472b6',
  w: '#f5f3ff',
  g: '#4ade80',
  y: '#22d3ee',
}

const float = keyframes`
  0%,
  100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -6px;
  }
`

const Sprite = styled.span`
  display: block;
  width: fit-content;
  filter: drop-shadow(0 0 1px rgba(255, 255, 255, 0.75));
  animation: ${float} 3s ease-in-out infinite;
  transition: scale 0.2s;

  svg {
    display: block;
  }

  button:hover > &,
  button:focus-visible > & {
    scale: 1.2;
  }
`

type PixelCreatureProps = {
  name: CreatureName
  pixel?: number
  delay?: number
  className?: string
}

export function PixelCreature({ name, pixel = 4, delay = 0, className }: PixelCreatureProps) {
  return (
    <Sprite className={className} style={{ animationDelay: `${delay}s` }} aria-hidden="true">
      <PixelArt rows={creatures[name]} colors={creatureColors} pixel={pixel} />
    </Sprite>
  )
}
