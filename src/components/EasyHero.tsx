import { useRef } from 'react'
import type { PointerEvent } from 'react'
import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { motion } from 'motion/react'
import { useLanguage } from '../languageContext'
import { reduceMotion } from '../reduceMotion'
import { colors, fonts, mobile } from '../theme'
import { Download } from 'lucide-react'
import { Chip, Mono, PillLink } from './EasyUi'
import { PixelCreature } from './PixelCreature'
import { PixelCity } from './PixelCity'

const name = 'Guilherme Sousa'

const pulse = keyframes`
  50% {
    opacity: 0.3;
  }
`

const Hero = styled.section`
  padding-top: 96px;
`

const fade = keyframes`
  to {
    scale: 0;
    opacity: 0;
  }
`

const Card = styled.div`
  position: relative;
  min-height: clamp(560px, 78vh, 720px);
  display: grid;
  place-items: center;
  overflow: hidden;
  border-radius: 28px;
  background: ${colors.surface};
  isolation: isolate;

  .trail {
    position: absolute;
    z-index: 1;
    width: 10px;
    height: 10px;
    background: ${colors.accent};
    pointer-events: none;
    animation: ${fade} 0.7s steps(4) forwards;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background: radial-gradient(50% 42% at 50% 42%, var(--shade), transparent 80%);
    pointer-events: none;
  }

  ${mobile} {
    min-height: 620px;
    border-radius: 20px;
  }
`

const Content = styled.div`
  position: relative;
  z-index: 2;
  display: grid;
  justify-items: center;
  gap: 22px;
  max-width: 860px;
  padding: 48px 24px 120px;
  text-align: center;

  ${mobile} {
    gap: 18px;
    padding: 56px 20px 168px;
  }
`

const Dot = styled.span`
  width: 8px;
  height: 8px;
  background: ${colors.accent};
  animation: ${pulse} 1.4s steps(2) infinite;
`

const Available = styled(Chip)`
  &::before {
    display: none;
  }
`

const Title = styled.h1`
  font-family: ${fonts.title};
  font-size: clamp(3.25rem, 10vw, 7.5rem);
  font-weight: 300;
  line-height: 0.95;
  letter-spacing: -0.045em;

  span {
    display: inline-block;
  }

  span span {
    transition: translate 0.25s, color 0.25s;
  }

  span span:hover {
    translate: 0 -10px;
    color: ${colors.accent};
  }
`

const Role = styled.p`
  max-width: 620px;
  font-size: clamp(1.125rem, 2vw, 1.375rem);
  color: ${colors.text};

  small {
    display: block;
    margin-top: 6px;
    color: ${colors.muted};
    font-size: 1rem;
  }
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 24px;
  margin-top: 6px;

  ${mobile} {
    display: grid;
    width: min(100%, 300px);
    gap: 14px;

    a {
      justify-content: center;
    }
  }
`

const drop = keyframes`
  0%,
  60%,
  100% {
    translate: 0 0;
  }
  75% {
    translate: 0 4px;
  }
`

const Resume = styled.a`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 7px 24px 7px 7px;
  border: 2px solid ${colors.accent};
  border-radius: 999px;
  background: color-mix(in srgb, ${colors.accent} 18%, var(--glass));
  backdrop-filter: blur(10px);
  font-size: 1.125rem;
  font-weight: 500;
  box-shadow: 0 0 32px color-mix(in srgb, ${colors.accent} 45%, transparent);
  transition: background 0.3s, color 0.3s, box-shadow 0.3s;

  i {
    width: 42px;
    height: 42px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: ${colors.accent};
    color: ${colors.onAccent};
  }

  svg {
    animation: ${drop} 1.6s ease-in-out infinite;
  }

  &:hover,
  &:focus-visible {
    background: ${colors.accent};
    color: ${colors.onAccent};
    box-shadow: 0 0 48px color-mix(in srgb, ${colors.accent} 70%, transparent);
  }

  &:hover i,
  &:focus-visible i {
    background: ${colors.onAccent};
    color: ${colors.accent};
  }
`

const Coding = styled(motion.figure)`
  position: absolute;
  right: 24px;
  bottom: 24px;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 14px 8px 8px;
  border: 1px solid ${colors.border};
  border-radius: 18px;
  background: var(--glass);
  backdrop-filter: blur(12px);

  img {
    width: 72px;
    border-radius: 12px;
    image-rendering: pixelated;
  }

  ${mobile} {
    right: 50%;
    translate: 50% 0;
    bottom: 16px;
  }
`

const Peekers = styled.div`
  position: absolute;
  left: 32px;
  bottom: 0;
  z-index: 3;
  display: flex;
  align-items: flex-end;
  gap: 18px;

  div {
    translate: 0 30%;
    transition: translate 0.3s cubic-bezier(0.3, 1.6, 0.5, 1);
  }

  div:hover {
    translate: 0 -6px;
  }

  ${mobile} {
    display: none;
  }
`

export function EasyHero() {
  const { text } = useLanguage()
  const cardRef = useRef<HTMLDivElement>(null)
  const lastTrail = useRef(0)

  function leaveTrail(event: PointerEvent<HTMLDivElement>) {
    const now = performance.now()
    if (reduceMotion || now - lastTrail.current < 35) {
      return
    }
    lastTrail.current = now
    const rect = cardRef.current!.getBoundingClientRect()
    const piece = document.createElement('span')
    piece.className = 'trail'
    piece.style.left = `${Math.round((event.clientX - rect.left) / 10) * 10 - 5}px`
    piece.style.top = `${Math.round((event.clientY - rect.top) / 10) * 10 - 5}px`
    piece.addEventListener('animationend', () => piece.remove())
    cardRef.current!.appendChild(piece)
  }

  return (
    <Hero id="inicio" data-section="hero">
      <Card ref={cardRef} onPointerMove={leaveTrail}>
        <PixelCity />
        <Content>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Available>
              <Dot />
              {text.hero.badge}
            </Available>
          </motion.div>
          <Title aria-label={name}>
            {name.split(' ').map((word, wordIndex) => (
              <motion.span
                key={word}
                aria-hidden="true"
                initial={{ opacity: 0, y: 50, filter: 'blur(14px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.2 + wordIndex * 0.15, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
              >
                {word.split('').map((letter, index) => (
                  <span key={index}>{letter}</span>
                ))}
                {wordIndex === 0 ? ' ' : ''}
              </motion.span>
            ))}
          </Title>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.7 }}>
            <Role>
              {text.hero.role}
              <small>{text.easy.intro}</small>
            </Role>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.7 }}>
            <Actions>
              <PillLink href="#projetos">{text.easy.projectsButton}</PillLink>
              <Resume href={text.hero.resumeFile} download>
                <i>
                  <Download size={18} />
                </i>
                {text.hero.resumeButton}
              </Resume>
            </Actions>
          </motion.div>
        </Content>
        <Coding initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.6 }}>
          <img src="/img/dev-codando-cafe.gif" alt={text.hero.imageAlt} />
          <Mono as="figcaption">{text.easy.heroChip}</Mono>
        </Coding>
        <Peekers aria-hidden="true">
          <div>
            <PixelCreature name="fantasma" pixel={4} />
          </div>
          <div>
            <PixelCreature name="slime" pixel={4} delay={0.4} />
          </div>
          <div>
            <PixelCreature name="gato" pixel={4} delay={0.8} />
          </div>
        </Peekers>
      </Card>
    </Hero>
  )
}
