import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { colors, fonts } from '../theme'

const sweep = keyframes`
  0%,
  70% {
    translate: -120% 0;
  }
  100% {
    translate: 120% 0;
  }
`

const blink = keyframes`
  50% {
    opacity: 0.25;
  }
`

const flicker = keyframes`
  0%,
  96%,
  100% {
    opacity: 1;
  }
  97% {
    opacity: 0.94;
  }
`

const Frame = styled.figure`
  position: relative;
  max-width: 100%;
  display: grid;
  justify-items: center;
  filter: drop-shadow(0 0 40px color-mix(in srgb, var(--accent) 35%, transparent)) drop-shadow(10px 10px 0 rgba(0, 0, 0, 0.55));
`

const Bezel = styled.div`
  width: 100%;
  padding: 14px 14px 12px;
  background: linear-gradient(180deg, #2a2c33, #1a1b20);
  clip-path: polygon(0 8px, 8px 8px, 8px 0, calc(100% - 8px) 0, calc(100% - 8px) 8px, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 8px calc(100% - 8px), 0 calc(100% - 8px));
  box-shadow: inset 0 3px 0 rgba(255, 255, 255, 0.12), inset 0 -4px 0 rgba(0, 0, 0, 0.4);
`

const Screen = styled.div`
  position: relative;
  overflow: hidden;
  border: 3px solid #0b0b0d;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 70%, transparent);
  animation: ${flicker} 6s infinite;

  img {
    display: block;
    width: 100%;
    image-rendering: pixelated;
    filter: brightness(1.25) contrast(1.05);
  }

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background: repeating-linear-gradient(180deg, rgba(0, 0, 0, 0.12) 0 1px, transparent 1px 3px);
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 2;
    background: radial-gradient(ellipse at center, transparent 70%, rgba(0, 0, 0, 0.3));
    pointer-events: none;
  }

  span {
    position: absolute;
    inset: 0;
    z-index: 3;
    background: linear-gradient(105deg, transparent 35%, rgba(255, 255, 255, 0.16) 50%, transparent 65%);
    animation: ${sweep} 5s ease-in-out infinite;
    pointer-events: none;
  }
`

const Panel = styled.figcaption`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 10px;
  font-family: ${fonts.title};
  font-size: 0.625rem;
  text-transform: uppercase;
  color: ${colors.muted};

  b {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-weight: 400;
  }

  b::before {
    content: '';
    width: 8px;
    height: 8px;
    background: ${colors.accent};
    animation: ${blink} 1s steps(1) infinite;
  }

  i {
    display: flex;
    gap: 6px;
  }

  i::before,
  i::after {
    content: '';
    width: 10px;
    height: 10px;
    background: #3a3c44;
    box-shadow: inset -2px -2px 0 #23242a;
  }
`

const Stand = styled.div`
  width: 40%;
  height: 14px;
  background: #1a1b20;
  clip-path: polygon(15% 0, 85% 0, 100% 100%, 0 100%);
`

type CrtFrameProps = {
  src: string
  alt: string
  label: string
  width: number
}

export function CrtFrame({ src, alt, label, width }: CrtFrameProps) {
  return (
    <Frame style={{ width }}>
      <Bezel>
        <Screen>
          <img src={src} alt={alt} />
          <span />
        </Screen>
        <Panel>
          <b>{label}</b>
          <i />
        </Panel>
      </Bezel>
      <Stand />
    </Frame>
  )
}
