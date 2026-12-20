import { useRef } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import styled from '@emotion/styled'
import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { links } from '../data/links'
import { filaZero, projects } from '../data/projects'
import { getLabel } from '../data/places'
import type { PlaceId } from '../data/places'
import { useLanguage } from '../languageContext'
import { reduceMotion } from '../reduceMotion'
import { colors, fonts, mobile } from '../theme'
import { SectionHead, UnderlineLink } from './EasyUi'
import { PixelCreature } from './PixelCreature'
import type { CreatureName } from './PixelCreature'

type ProjectId = Exclude<PlaceId, 'about' | 'stack' | 'contact'>

type Item = {
  id: ProjectId
  image: string
  tags: string[]
  creature: CreatureName
  span: number
}

const spans = [7, 5, 5, 7]

const items: Item[] = [
  ...projects.map((project, index) => ({ id: project.id, image: project.image, tags: project.tags, creature: project.creature, span: spans[index] })),
  { id: 'filaZero', image: filaZero.image, tags: filaZero.tags, creature: filaZero.creature, span: spans[3] },
]

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 16px;
  margin-top: 48px;

  ${mobile} {
    grid-template-columns: 1fr;
  }
`

const Slot = styled(motion.div)`
  position: relative;
  isolation: isolate;
  padding-top: 40px;
  margin-top: -40px;

  ${mobile} {
    grid-column: auto !important;
  }
`

const Light = styled.div`
  position: relative;
  z-index: 1;
  padding: 1.5px;
  border-radius: 23px;
  background: conic-gradient(from var(--ang), ${colors.accent}, transparent 22%, transparent 78%, ${colors.accent});
  animation: spin-ang 6s linear infinite;

  div:hover > & {
    animation-duration: 1.6s;
  }
`

const Peek = styled.span`
  position: absolute;
  top: 44px;
  left: 40px;
  z-index: 0;
  translate: 0 -45%;
  transition: translate 0.4s cubic-bezier(0.3, 1.6, 0.5, 1);

  div:hover > & {
    translate: 0 -100%;
  }
`

const Card = styled.article`
  position: relative;
  height: 420px;
  overflow: hidden;
  border-radius: 22px;
  background: #111217;
  cursor: pointer;
  transition: transform 0.25s ease-out;
  will-change: transform;

  & > img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top;
    transition: scale 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(8, 9, 12, 0.15) 0%, rgba(8, 9, 12, 0.7) 45%, rgba(8, 9, 12, 0.97) 75%);
  }

  &:hover > img,
  &:focus-visible > img {
    scale: 1.06;
  }

  ${mobile} {
    height: 360px;
  }
`

const Glare = styled.span`
  position: absolute;
  inset: 0;
  z-index: 2;
  background: radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), rgba(255, 255, 255, 0.18), transparent 45%);
  opacity: 0;
  transition: opacity 0.3s;
  pointer-events: none;

  article:hover > & {
    opacity: 1;
  }
`

const Info = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 3;
  display: grid;
  gap: 8px;
  padding: 28px;

  h3 {
    font-family: ${fonts.title};
    font-size: clamp(2rem, 3.4vw, 2.75rem);
    font-weight: 300;
    letter-spacing: -0.03em;
    line-height: 1;
  }

  h3 {
    color: #f4f4f6;
  }

  p {
    max-width: 520px;
    color: rgba(244, 244, 246, 0.72);
  }

  small {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #f4f4f6;
    opacity: 0.75;
  }
`

const Arrow = styled.span`
  position: absolute;
  top: 18px;
  right: 18px;
  z-index: 3;
  width: 46px;
  height: 46px;
  display: grid;
  place-items: center;
  border: 1px solid ${colors.border};
  border-radius: 50%;
  background: rgba(8, 9, 12, 0.6);
  color: #f4f4f6;
  backdrop-filter: blur(8px);
  transition:
    rotate 0.35s,
    background 0.3s,
    color 0.3s;

  article:hover > & {
    rotate: 45deg;
    background: ${colors.accent};
    color: ${colors.onAccent};
  }
`

type ProjectCardProps = {
  item: Item
  onOpen: (id: PlaceId) => void
}

function ProjectCard({ item, onOpen }: ProjectCardProps) {
  const { text } = useLanguage()
  const ref = useRef<HTMLElement>(null)
  const label = getLabel(item.id, text)

  function handleMove(event: PointerEvent<HTMLElement>) {
    if (reduceMotion) {
      return
    }
    const rect = ref.current!.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    ref.current!.style.transform = `perspective(1100px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 10}deg)`
    ref.current!.style.setProperty('--gx', `${x * 100}%`)
    ref.current!.style.setProperty('--gy', `${y * 100}%`)
  }

  function handleLeave() {
    ref.current!.style.transform = ''
  }

  function handleKey(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onOpen(item.id)
    }
  }

  return (
    <>
      <Peek aria-hidden="true">
        <PixelCreature name={item.creature} pixel={4} />
      </Peek>
      <Light>
        <Card
          ref={ref}
          role="button"
          tabIndex={0}
          aria-label={`${label}: ${text.easy.details}`}
          onClick={() => onOpen(item.id)}
          onKeyDown={handleKey}
          onPointerMove={handleMove}
          onPointerLeave={handleLeave}
        >
          <img src={item.image} alt="" />
          <Glare />
          <Arrow>
            <ArrowUpRight size={20} />
          </Arrow>
          <Info>
            <h3>{label}</h3>
            <p>{text.projects.items[item.id].summary}</p>
            <small>{item.tags.join(' · ')}</small>
          </Info>
        </Card>
      </Light>
    </>
  )
}

export function EasyProjects({ onOpen }: { onOpen: (id: PlaceId) => void }) {
  const { text } = useLanguage()

  return (
    <>
      <SectionHead
        chip={text.easy.projectsChip}
        title={text.nav.projects}
        aside={
          <UnderlineLink href={links.github} target="_blank" rel="noreferrer">
            {text.easy.allProjects} →
          </UnderlineLink>
        }
      />
      <Grid>
        {items.map((item, index) => (
          <Slot
            key={item.id}
            style={{ gridColumn: `span ${item.span}` }}
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ delay: index * 0.12, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <ProjectCard item={item} onOpen={onOpen} />
          </Slot>
        ))}
      </Grid>
    </>
  )
}
