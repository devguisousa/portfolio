import { useState } from 'react'
import type { PointerEvent } from 'react'
import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { motion } from 'motion/react'
import { useLanguage } from '../languageContext'
import { colors, fonts, mobile } from '../theme'
import { Counter } from './Counter'
import { Mono, SectionHead } from './EasyUi'
import { PixelReveal } from './PixelReveal'

const blink = keyframes`
  50% {
    background: transparent;
  }
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 16px;
  margin-top: 48px;

  ${mobile} {
    grid-template-columns: 1fr;
  }
`

const Panel = styled.div`
  height: 100%;
  display: grid;
  align-content: start;
  gap: 22px;
  padding: 32px;
  border: 1px solid ${colors.border};
  border-radius: 22px;
  background: ${colors.surface};

  ${mobile} {
    padding: 24px;
  }
`

const Lit = styled(Panel)`
  position: relative;
  overflow: hidden;

  & > * {
    position: relative;
    z-index: 1;
  }
`

const Halftone = styled.span`
  position: absolute !important;
  inset: 0;
  z-index: 0 !important;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 70%, transparent) 1.6px, transparent 2.2px) 0 0 / 12px 12px;
  mask-image: radial-gradient(circle 130px at var(--x, -200px) var(--y, -200px), #000 30%, transparent 100%);
  pointer-events: none;
`

const Statement = styled.p`
  font-family: ${fonts.title};
  font-size: clamp(1.5rem, 2.6vw, 2.1rem);
  font-weight: 300;
  line-height: 1.3;
  letter-spacing: -0.01em;
`

const Muted = styled.p`
  color: ${colors.muted};
  font-size: 1.0625rem;
`

const Facts = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  li {
    padding: 6px 14px;
    border: 1px solid ${colors.border};
    border-radius: 999px;
    font-size: 0.9rem;
  }

  span {
    color: ${colors.muted};
  }
`

const Stats = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  div {
    padding: 24px;
    border: 1px solid ${colors.border};
    border-radius: 22px;
    background: ${colors.surface};
  }

  strong {
    display: block;
    font-family: ${fonts.title};
    font-size: 4rem;
    font-weight: 300;
    line-height: 1;
    letter-spacing: -0.04em;
    color: ${colors.accent};
  }
`

const Side = styled.div`
  display: grid;
  gap: 16px;
`

const Quest = styled.ol`
  display: grid;
  gap: 20px;

  li {
    position: relative;
    padding-left: 30px;
  }

  li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 6px;
    width: 12px;
    height: 12px;
    border: 2px solid ${colors.accent};
    background: ${colors.accent};
  }

  li:last-of-type::before {
    animation: ${blink} 1s steps(1) infinite;
  }

  li:not(:last-of-type)::after {
    content: '';
    position: absolute;
    left: 5px;
    top: 24px;
    bottom: -18px;
    width: 2px;
    background: ${colors.border};
  }

  strong {
    display: block;
    font-weight: 500;
  }

  p {
    color: ${colors.muted};
    font-size: 0.95rem;
  }
`

const Inventory = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
  margin-top: 48px;

  &[data-open='false'] {
    max-height: 430px;
    overflow: hidden;
    mask-image: linear-gradient(#000 45%, transparent 95%);
  }
`

const Fold = styled.div`
  position: relative;
`

const ShowAll = styled.button`
  position: absolute;
  left: 50%;
  bottom: 26px;
  translate: -50% 0;
  padding: 10px 22px;
  border: 1px solid ${colors.border};
  border-radius: 999px;
  background: var(--glass);
  backdrop-filter: blur(10px);
  transition: border-color 0.2s;

  &:hover,
  &:focus-visible {
    border-color: ${colors.accent};
  }
`

const Slots = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`

const SlotItem = styled(motion.li)`
  padding: 8px 16px;
  border: 1px solid ${colors.border};
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.02);
  transition:
    border-color 0.2s,
    background 0.2s,
    translate 0.2s;

  &:hover {
    border-color: ${colors.accent};
    background: color-mix(in srgb, ${colors.accent} 14%, transparent);
    translate: 0 -3px;
  }
`

const technologyCount = (groups: { items: string[] }[]) => groups.reduce((total, group) => total + group.items.length, 0)

function moveLight(event: PointerEvent<HTMLDivElement>) {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--x', `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty('--y', `${event.clientY - rect.top}px`)
}

export function EasyAbout() {
  const { text } = useLanguage()
  const [first, second] = text.about.paragraphs

  return (
    <>
      <SectionHead chip={text.easy.aboutChip} title={text.about.title} />
      <Grid>
        <PixelReveal>
          <Lit onPointerMove={moveLight}>
            <Halftone aria-hidden="true" />
            <Statement>{first}</Statement>
            <Muted>{second}</Muted>
            <Facts>
              {text.facts.map((fact) => (
                <li key={fact.label}>
                  <span>{fact.label}:</span> {fact.value}
                </li>
              ))}
            </Facts>
          </Lit>
        </PixelReveal>
        <Side>
          <PixelReveal>
            <Stats>
              <div>
                <strong>
                  <Counter value={4} />
                </strong>
                <Mono>{text.easy.projectsCount}</Mono>
              </div>
              <div>
                <strong>
                  <Counter value={technologyCount(text.stack.groups)} />
                </strong>
                <Mono>{text.easy.technologiesCount}</Mono>
              </div>
            </Stats>
          </PixelReveal>
          <PixelReveal>
            <Panel>
              <Mono>{text.about.timelineTitle}</Mono>
              <Quest>
                {text.about.timeline.map((item) => (
                  <li key={item.title}>
                    <Mono as="small">{item.period}</Mono>
                    <strong>{item.title}</strong>
                    <p>{item.text}</p>
                  </li>
                ))}
              </Quest>
            </Panel>
          </PixelReveal>
        </Side>
      </Grid>
    </>
  )
}

export function EasyStack() {
  const { text } = useLanguage()
  const [open, setOpen] = useState(false)

  return (
    <>
      <SectionHead chip={text.easy.stackChip} title={text.stack.title} />
      <Fold>
        <Inventory data-open={open}>
          {text.stack.groups.map((group) => (
            <PixelReveal key={group.name}>
              <Panel>
                <Mono>{group.name}</Mono>
                <Slots>
                  {group.items.map((item, index) => (
                    <SlotItem
                      key={item}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + index * 0.05 }}
                    >
                      {item}
                    </SlotItem>
                  ))}
                </Slots>
              </Panel>
            </PixelReveal>
          ))}
        </Inventory>
        {!open && (
          <ShowAll type="button" onClick={() => setOpen(true)}>
            {text.easy.showAll}
          </ShowAll>
        )}
      </Fold>
    </>
  )
}
