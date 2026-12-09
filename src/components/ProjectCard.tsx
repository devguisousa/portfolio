import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { motion, useMotionTemplate, useMotionValue } from 'motion/react'
import { ArrowUpRight, Check } from 'lucide-react'
import type { MouseEvent } from 'react'
import { useLanguage } from '../languageContext'
import type { Project } from '../data/projects'
import { colors, fonts, mobile } from '../theme'
import { GithubIcon } from './BrandIcons'
import { PixelCreature } from './PixelCreature'
import { GhostButton, PrimaryButton } from './ui'

const swing = keyframes`
  0%,
  100% {
    rotate: -6deg;
  }
  50% {
    rotate: 6deg;
  }
`

const Card = styled.article<{ reverse: boolean }>`
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  align-items: center;
  gap: 56px;

  & > :first-of-type {
    order: ${(props) => (props.reverse ? 2 : 0)};
  }

  ${mobile} {
    grid-template-columns: 1fr;
    gap: 28px;

    & > :first-of-type {
      order: 0;
    }
  }
`

const Frame = styled.div`
  position: relative;
  border: 1px solid ${colors.border};
  border-radius: 18px;
  background: ${colors.surface};
  padding: 10px;
  box-shadow: 0 30px 80px -30px rgba(139, 92, 246, 0.45);
  transition: border-color 0.3s;

  &:hover {
    border-color: rgba(167, 139, 250, 0.45);
  }
`

const Light = styled(motion.div)`
  position: absolute;
  inset: 0;
  border-radius: 18px;
  pointer-events: none;
  z-index: 1;
  opacity: 0;
  transition: opacity 0.3s;

  div:hover > & {
    opacity: 1;
  }
`

const Hanging = styled.div`
  position: absolute;
  z-index: 2;
  top: -70px;
  right: 56px;
  display: flex;
  flex-direction: column;
  align-items: center;
  transform-origin: top center;
  animation: ${swing} 4s ease-in-out infinite;

  &::before {
    content: '';
    width: 1px;
    height: 66px;
    background: linear-gradient(transparent, ${colors.lilac});
  }
`

const Sitting = styled.div`
  position: absolute;
  z-index: 2;
  right: 40px;
  bottom: calc(100% - 6px);
`

const BrowserDots = styled.div`
  display: flex;
  gap: 6px;
  padding: 4px 6px 10px;

  span {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: ${colors.surfaceLight};
    border: 1px solid ${colors.border};
  }
`

const Screenshot = styled.img`
  width: 100%;
  height: auto;
  border-radius: 10px;
`

const Name = styled.h3`
  font-family: ${fonts.title};
  font-size: 1.875rem;
  font-weight: 600;
  letter-spacing: -0.02em;
`

const Summary = styled.p`
  margin-top: 10px;
  color: ${colors.muted};
  font-size: 1.0625rem;
`

const Highlights = styled.ul`
  display: grid;
  gap: 10px;
  margin-top: 22px;

  li {
    display: flex;
    gap: 10px;
    align-items: flex-start;
  }

  svg {
    flex-shrink: 0;
    margin-top: 4px;
    color: ${colors.violetLight};
  }
`

const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 22px;

  li {
    padding: 4px 12px;
    border-radius: 999px;
    background: rgba(139, 92, 246, 0.12);
    color: ${colors.lilac};
    font-size: 0.8125rem;
    font-weight: 600;
  }
`

const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 28px;
`

type ProjectCardProps = {
  project: Project
  reverse: boolean
}

export function ProjectCard({ project, reverse }: ProjectCardProps) {
  const { text } = useLanguage()
  const info = text.projects.items[project.id]
  const lightX = useMotionValue(0)
  const lightY = useMotionValue(0)
  const lightBackground = useMotionTemplate`radial-gradient(320px circle at ${lightX}px ${lightY}px, rgba(167, 139, 250, 0.22), transparent 70%)`

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect()
    lightX.set(event.clientX - box.left)
    lightY.set(event.clientY - box.top)
  }

  return (
    <Card reverse={reverse}>
      <Frame onMouseMove={handleMouseMove}>
        <Light style={{ background: lightBackground }} />
        {project.creature === 'aranha' ? (
          <Hanging>
            <PixelCreature name="aranha" pixel={3} />
          </Hanging>
        ) : (
          <Sitting>
            <PixelCreature name={project.creature} pixel={3} />
          </Sitting>
        )}
        <BrowserDots>
          <span />
          <span />
          <span />
        </BrowserDots>
        <Screenshot src={project.image} alt={`${project.name}: ${info.summary}`} width={1280} height={800} loading="lazy" />
      </Frame>

      <div>
        <Name>{project.name}</Name>
        <Summary>{info.summary}</Summary>
        <Highlights>
          {info.highlights.map((highlight) => (
            <li key={highlight}>
              <Check size={18} />
              {highlight}
            </li>
          ))}
        </Highlights>
        <Tags>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </Tags>
        <Buttons>
          {project.links.map((link, index) =>
            index === 0 ? (
              <PrimaryButton key={link.url} href={link.url} target="_blank" rel="noreferrer">
                {text.projects[link.label]}
                <ArrowUpRight size={18} />
              </PrimaryButton>
            ) : (
              <GhostButton key={link.url} href={link.url} target="_blank" rel="noreferrer">
                <GithubIcon size={18} />
                {text.projects[link.label]}
              </GhostButton>
            ),
          )}
        </Buttons>
      </div>
    </Card>
  )
}
