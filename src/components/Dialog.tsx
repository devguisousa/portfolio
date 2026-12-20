import { useEffect, useRef } from 'react'
import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { X } from 'lucide-react'
import { getLabel } from '../data/places'
import type { PlaceId } from '../data/places'
import { useLanguage } from '../languageContext'
import { colors, fonts, pixelBox } from '../theme'
import { Content } from './PlaceContent'
import { Scramble } from './Scramble'

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 50;
  display: grid;
  place-items: center;
  padding: 16px;
  background: rgba(8, 8, 9, 0.75);
`

const pixelOpen = keyframes`
  from {
    clip-path: inset(46% 46% 46% 46%);
  }
  to {
    clip-path: inset(0 0 0 0);
  }
`

const Panel = styled.div`
  animation: ${pixelOpen} 0.3s steps(6);
  ${pixelBox}
  width: 100%;
  max-width: 720px;
  max-height: calc(100dvh - 32px);
  display: flex;
  flex-direction: column;
  background: ${colors.surface};
  transition: background-color 0.8s, color 0.8s;
`

const Bar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  background: ${colors.accent};
  color: ${colors.onAccent};
  font-family: ${fonts.title};
  font-size: 1.25rem;
  text-transform: uppercase;
`

const CloseButton = styled.button`
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  color: ${colors.onAccent};

  &:hover,
  &:focus-visible {
    background: ${colors.onAccent};
    color: ${colors.accent};
  }
`

const Body = styled.div`
  display: grid;
  gap: 18px;
  padding: 20px;
  overflow-y: auto;
`

type DialogProps = {
  placeId: PlaceId
  onClose: () => void
}

export function Dialog({ placeId, onClose }: DialogProps) {
  const { text } = useLanguage()
  const closeRef = useRef<HTMLButtonElement>(null)
  const label = getLabel(placeId, text)

  useEffect(() => {
    closeRef.current?.focus()

    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <Backdrop onClick={onClose}>
      <Panel
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(event) => event.stopPropagation()}
      >
        <Bar>
          <Scramble text={label} />
          <CloseButton ref={closeRef} type="button" onClick={onClose} aria-label={text.game.close}>
            <X size={22} />
          </CloseButton>
        </Bar>
        <Body>
          <Content placeId={placeId} />
        </Body>
      </Panel>
    </Backdrop>
  )
}
