import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'

const widths = {
  fantasma: 12,
  morcego: 18,
  olho: 11,
  gato: 13,
  slime: 14,
  besouro: 13,
  lagarta: 18,
  aranha: 13,
  cogumelo: 12,
  robo: 12,
  caveira: 11,
}

export type CreatureName = keyof typeof widths

const float = keyframes`
  0%,
  100% {
    translate: 0 0;
  }
  50% {
    translate: 0 -6px;
  }
`

const Sprite = styled.img`
  display: block;
  image-rendering: pixelated;
  filter: drop-shadow(0 0 1px rgba(221, 214, 254, 0.8)) drop-shadow(0 0 8px rgba(139, 92, 246, 0.8));
  animation: ${float} 3s ease-in-out infinite;
  transition: scale 0.2s;

  &:hover {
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
    <Sprite
      className={className}
      src={`/img/monstros/${name}.svg`}
      alt=""
      aria-hidden="true"
      width={widths[name] * pixel}
      style={{ animationDelay: `${delay}s` }}
    />
  )
}
