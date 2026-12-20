import { useEffect, useState } from 'react'
import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { motion } from 'motion/react'
import { Play } from 'lucide-react'
import type { SceneId } from '../data/scenes'
import { buildings, nature, spriteColors } from '../data/sprites'
import type { BuildingType, NatureType } from '../data/sprites'
import { useLanguage } from '../languageContext'
import { colors, fonts, gameFrame, mobile } from '../theme'
import { PixelArt } from './PixelArt'
import { PixelCity } from './PixelCity'
import { PixelCreature } from './PixelCreature'
import type { CreatureName } from './PixelCreature'
import { Scramble } from './Scramble'

const sceneIds: SceneId[] = ['village', 'city']

const previews: Record<SceneId, { buildings: BuildingType[]; back: NatureType[] }> = {
  village: { buildings: ['house', 'workshop', 'shop'], back: ['tree', 'cottage', 'tree', 'windmill', 'tree'] },
  city: { buildings: ['apartment', 'tech', 'storefront'], back: ['skyscraper', 'dome', 'spire', 'office', 'skyscraper'] },
}

const blink = keyframes`
  50% {
    opacity: 0.3;
  }
`

const walk = keyframes`
  from {
    translate: -20px 0;
  }
  to {
    translate: 260px 0;
  }
`

const Screen = styled.main`
  position: relative;
  min-height: 100dvh;
  display: grid;
  place-items: center;
  overflow: hidden;
  padding: 90px 20px 40px;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(8, 9, 12, 0.55);
  }
`

const Layout = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 920px;
  display: grid;
  gap: 28px;
`

const Header = styled.div`
  display: grid;
  justify-items: center;
  gap: 8px;
  text-align: center;

  h1 {
    font-family: ${fonts.title};
    font-size: clamp(1.75rem, 4.5vw, 3rem);
    font-weight: 400;
    text-transform: uppercase;
    color: #f4f4f6;
    text-shadow: 4px 4px 0 rgba(0, 0, 0, 0.6);
  }

  p {
    padding: 0 6px;
    background: ${colors.accent};
    color: ${colors.onAccent};
    font-family: ${fonts.title};
    font-size: 0.625rem;
    animation: ${blink} 0.8s steps(1) infinite;
  }
`

const Cards = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;

  ${mobile} {
    grid-template-columns: 1fr;
  }
`

const Card = styled(motion.button)`
  display: grid;
  gap: 14px;
  padding: 14px;
  text-align: left;
  color: ${colors.text};
  ${gameFrame}
  transition: translate 0.15s;

  &:hover {
    translate: 0 -4px;
  }

  &[aria-pressed='true'] {
    box-shadow: inset 0 0 0 3px ${colors.accent}, 0 0 0 3px ${colors.accent}, 6px 6px 0 rgba(0, 0, 0, 0.5);
  }

  strong {
    display: flex;
    align-items: center;
    gap: 10px;
    font-family: ${fonts.title};
    font-size: 1.25rem;
    font-weight: 400;
    text-transform: uppercase;
  }

  &[aria-pressed='true'] strong::before {
    content: '';
    width: 10px;
    height: 10px;
    background: ${colors.accent};
    animation: ${blink} 0.8s steps(1) infinite;
  }

  small {
    color: ${colors.muted};
    font-size: 0.875rem;
  }
`

const Mini = styled.div`
  position: relative;
  height: 180px;
  overflow: hidden;
  border: 3px solid #0b0b0d;
  background-color: #4a9a50;
  background-image: radial-gradient(#5db35f 1.5px, transparent 2px);
  background-size: 16px 16px;

  &[data-scene='city'] {
    background-color: #2a2d36;
    background-image: radial-gradient(#353944 1.5px, transparent 2px);
  }

  html[data-time='day'] &[data-scene='city'] {
    background-color: #c9ced8;
    background-image: radial-gradient(#d6dae2 1.5px, transparent 2px);
  }
`

const Row = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-around;
  align-items: flex-end;
  pointer-events: none;
`

const Road = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 14px;
  height: 22px;
  background: #8a6d4b;

  [data-scene='city'] > & {
    background: #1c1f28;
    background-image: linear-gradient(90deg, var(--accent) 12px, transparent 12px);
    background-size: 24px 3px;
    background-position: 0 50%;
    background-repeat: repeat-x;
  }
`

const Walker = styled.div`
  position: absolute;
  left: 0;
  bottom: 22px;
  animation: ${walk} 7s steps(28) infinite;
`

const PlayButton = styled.button`
  justify-self: center;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 26px;
  border: 3px solid #0b0b0d;
  background: ${colors.accent};
  color: ${colors.onAccent};
  font-family: ${fonts.title};
  font-size: 1.125rem;
  text-transform: uppercase;
  box-shadow: inset 0 0 0 2px color-mix(in srgb, ${colors.onAccent} 35%, transparent), 4px 4px 0 rgba(0, 0, 0, 0.5);

  &:hover,
  &:focus-visible {
    translate: 0 -2px;
  }
`

type ScenePickerProps = {
  creature: CreatureName
  initial: SceneId
  onPick: (id: SceneId) => void
}

export function ScenePicker({ creature, initial, onPick }: ScenePickerProps) {
  const { text } = useLanguage()
  const [selected, setSelected] = useState<SceneId>(initial)

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        setSelected('village')
      }
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        setSelected('city')
      }
      if (event.key === 'Enter' && !(event.target instanceof HTMLButtonElement)) {
        onPick(selected)
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [selected, onPick])

  return (
    <Screen>
      <PixelCity />
      <Layout>
        <Header>
          <h1>
            <Scramble text={text.game.chooseScene} />
          </h1>
          <p>{text.game.sceneHint}</p>
        </Header>
        <Cards>
          {sceneIds.map((id, index) => (
            <Card
              key={id}
              type="button"
              aria-pressed={selected === id}
              onClick={() => setSelected(id)}
              onDoubleClick={() => onPick(id)}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.1, duration: 0.3 }}
            >
              <Mini data-scene={id}>
                <Row style={{ top: 10 }}>
                  {previews[id].back.map((type, backIndex) => (
                    <PixelArt key={backIndex} rows={nature[type]} colors={spriteColors} pixel={type === 'skyscraper' ? 2 : 3} />
                  ))}
                </Row>
                <Row style={{ bottom: 36 }}>
                  {previews[id].buildings.map((type, buildingIndex) => (
                    <PixelArt
                      key={type}
                      rows={buildings[type].rows}
                      colors={{ ...spriteColors, r: `oklch(from var(--accent) l c calc(h + ${buildingIndex * 120}))` }}
                      pixel={3}
                    />
                  ))}
                </Row>
                <Road />
                {selected === id && (
                  <Walker>
                    <PixelCreature name={creature} pixel={2} />
                  </Walker>
                )}
              </Mini>
              <strong>{text.game.scenes[id].name}</strong>
              <small>{text.game.scenes[id].description}</small>
            </Card>
          ))}
        </Cards>
        <PlayButton type="button" onClick={() => onPick(selected)}>
          <Play size={20} fill="currentColor" />
          {text.game.play}
        </PlayButton>
      </Layout>
    </Screen>
  )
}
