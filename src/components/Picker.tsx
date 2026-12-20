import { useEffect, useState } from 'react'
import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { motion } from 'motion/react'
import { Play } from 'lucide-react'
import { allCreatures } from '../data/places'
import { pedestal, spriteColors } from '../data/sprites'
import { useLanguage } from '../languageContext'
import { colors, fonts, mobile, pixelBox } from '../theme'
import { PixelArt } from './PixelArt'
import { PixelCreature } from './PixelCreature'
import type { CreatureName } from './PixelCreature'
import { PixelCity } from './PixelCity'
import { Scramble } from './Scramble'

const columns = 4

function getStats(name: string) {
  const code = name.split('').reduce((total, letter) => total + letter.charCodeAt(0) * 7, 0)
  return [(code % 5) + 1, ((code >> 2) % 5) + 1, ((code >> 4) % 5) + 1]
}

const blink = keyframes`
  50% {
    opacity: 0.3;
  }
`

const glow = keyframes`
  50% {
    opacity: 0.55;
    scale: 1.08;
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
  max-width: 1040px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 28px;

  ${mobile} {
    grid-template-columns: 1fr;
  }
`

const Header = styled.div`
  grid-column: 1 / -1;
  display: grid;
  gap: 8px;
  text-align: center;

  h1 {
    font-family: ${fonts.title};
    font-size: clamp(1.75rem, 4.5vw, 3rem);
    font-weight: 400;
    text-transform: uppercase;
    text-shadow: 4px 4px 0 rgba(0, 0, 0, 0.6);
  }

  p {
    color: ${colors.muted};
    font-family: ${fonts.title};
    font-size: 0.75rem;
    text-transform: uppercase;

    @media (hover: none) {
      display: none;
    }
  }
`

const Preview = styled.section`
  ${pixelBox}
  display: grid;
  justify-items: center;
  gap: 18px;
  padding: 28px 24px;
  background: rgba(17, 18, 23, 0.85);
`

const Stage = styled.div`
  position: relative;
  height: 220px;
  display: grid;
  place-items: end center;

  &::before {
    content: '';
    position: absolute;
    left: 50%;
    bottom: 20px;
    width: 220px;
    height: 220px;
    margin-left: -110px;
    background: radial-gradient(circle, color-mix(in srgb, var(--accent) 45%, transparent), transparent 65%);
    animation: ${glow} 2s steps(4) infinite;
  }
`

const Hero = styled(motion.div)`
  position: relative;
  margin-bottom: -6px;
`

const Name = styled.h2`
  font-family: ${fonts.title};
  font-size: 2rem;
  font-weight: 400;
  text-transform: uppercase;
`

const Stats = styled.dl`
  width: 100%;
  max-width: 320px;
  display: grid;
  gap: 10px;

  div {
    display: grid;
    grid-template-columns: 110px 1fr;
    align-items: center;
    gap: 12px;
  }

  dt {
    font-family: ${fonts.title};
    font-size: 0.75rem;
    text-transform: uppercase;
    color: ${colors.muted};
  }

  dd {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 4px;
  }

  span {
    height: 12px;
    background: rgba(255, 255, 255, 0.1);
    transition: background 0.2s;
  }

  span[data-on='true'] {
    background: ${colors.accent};
  }
`

const PlayButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 14px 28px;
  border: 4px solid ${colors.accent};
  background: ${colors.accent};
  color: ${colors.onAccent};
  font-family: ${fonts.title};
  font-size: 1.25rem;
  text-transform: uppercase;
  box-shadow: 6px 6px 0 rgba(0, 0, 0, 0.6);
  transition: translate 0.15s, box-shadow 0.15s;

  &:hover,
  &:focus-visible {
    translate: 3px 3px;
    box-shadow: 3px 3px 0 rgba(0, 0, 0, 0.6);
  }
`

const Roster = styled.section`
  display: grid;
  grid-template-columns: repeat(${columns}, minmax(0, 1fr));
  align-content: center;
  gap: 12px;

  ${mobile} {
    gap: 8px;
  }
`

const Tile = styled(motion.button)`
  position: relative;
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 8px;
  border: 3px solid ${colors.border};
  background: rgba(17, 18, 23, 0.85);

  small {
    font-family: ${fonts.title};
    font-size: 0.625rem;
    text-transform: uppercase;
    color: ${colors.muted};

    ${mobile} {
      font-size: 0.5rem;
    }
  }

  &:hover {
    border-color: ${colors.text};
  }

  &[aria-pressed='true'] {
    border-color: ${colors.accent};
    background: color-mix(in srgb, var(--accent) 20%, rgba(17, 18, 23, 0.9));
    box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.6), 0 0 24px color-mix(in srgb, var(--accent) 60%, transparent);
  }

  &[aria-pressed='true'] small {
    color: ${colors.text};
  }

  &[aria-pressed='true']::after {
    content: 'P1';
    position: absolute;
    top: -12px;
    left: 50%;
    translate: -50% 0;
    padding: 0 6px;
    background: ${colors.accent};
    color: ${colors.onAccent};
    font-family: ${fonts.title};
    font-size: 0.625rem;
    animation: ${blink} 0.8s steps(1) infinite;
  }
`

type PickerProps = {
  onPick: (name: CreatureName) => void
}

export function Picker({ onPick }: PickerProps) {
  const { text } = useLanguage()
  const [index, setIndex] = useState(0)
  const selected = allCreatures[index]
  const stats = getStats(selected)

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      const moves: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: columns, ArrowUp: -columns }
      if (event.key in moves) {
        event.preventDefault()
        setIndex((current) => Math.min(allCreatures.length - 1, Math.max(0, current + moves[event.key])))
      }
      if (event.key === 'Enter' && !(event.target instanceof HTMLButtonElement)) {
        onPick(allCreatures[index])
      }
    }

    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [index, onPick])

  return (
    <Screen>
      <PixelCity />
      <Layout>
        <Header>
          <h1>
            <Scramble text={text.game.chooseTitle} />
          </h1>
          <p>{text.game.pickHint}</p>
        </Header>
        <Preview aria-live="polite">
          <Stage>
            <Hero key={selected} initial={{ scale: 0.4, y: 40, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 320, damping: 16 }}>
              <PixelCreature name={selected} pixel={11} />
            </Hero>
            <PixelArt rows={pedestal} colors={spriteColors} pixel={10} />
          </Stage>
          <Name>
            <Scramble text={text.game.creatureNames[selected]} />
          </Name>
          <Stats>
            {text.game.stats.map((label, statIndex) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  {[1, 2, 3, 4, 5].map((step) => (
                    <span key={step} data-on={step <= stats[statIndex]} />
                  ))}
                </dd>
              </div>
            ))}
          </Stats>
          <PlayButton type="button" onClick={() => onPick(selected)}>
            <Play size={20} fill="currentColor" />
            {text.game.play}
          </PlayButton>
        </Preview>
        <Roster>
          {allCreatures.map((name, tileIndex) => (
            <Tile
              key={name}
              type="button"
              aria-pressed={tileIndex === index}
              aria-label={text.game.creatureNames[name]}
              onClick={() => setIndex(tileIndex)}
              onDoubleClick={() => onPick(name)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + tileIndex * 0.04, duration: 0.25 }}
            >
              <PixelCreature name={name} pixel={4} delay={tileIndex * 0.2} />
              <small>{text.game.creatureNames[name]}</small>
            </Tile>
          ))}
        </Roster>
      </Layout>
    </Screen>
  )
}
