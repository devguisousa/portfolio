import { useState } from 'react'
import styled from '@emotion/styled'
import { Check, Copy, Download, ExternalLink } from 'lucide-react'
import { filaZero, projects } from '../data/projects'
import type { Project } from '../data/projects'
import { links } from '../data/links'
import type { PlaceId } from '../data/places'
import { useLanguage } from '../languageContext'
import { colors, fonts } from '../theme'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcons'

const Heading = styled.h3`
  font-family: ${fonts.title};
  font-size: 1rem;
  font-weight: 400;
  color: ${colors.muted};
  text-transform: var(--title-case);
`

const Paragraph = styled.p`
  color: ${colors.text};
`

const List = styled.ul`
  display: grid;
  gap: 8px;

  li {
    position: relative;
    padding-left: 20px;
  }

  li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.6em;
    width: 8px;
    height: 8px;
    background: ${colors.accent};
  }
`

const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  li {
    padding: 2px 10px;
    border: 2px solid ${colors.border};
    font-size: 0.875rem;
  }
`

const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`

const buttonStyle = `
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  border: 2px solid ${colors.accent};
  font-family: ${fonts.title};
  font-size: 0.875rem;
  text-transform: var(--title-case);
  transition: background 0.15s, color 0.15s;

  &:hover,
  &:focus-visible {
    background: ${colors.accent};
    color: ${colors.onAccent};
  }
`

const LinkButton = styled.a`
  ${buttonStyle}
`

const ActionButton = styled.button`
  ${buttonStyle}
`

const Shot = styled.img`
  width: 100%;
  border: 2px solid ${colors.border};
`

const Facts = styled.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 10px;

  div {
    padding: 10px 12px;
    border: 2px solid ${colors.border};
  }

  dt {
    font-family: ${fonts.title};
    font-size: 0.75rem;
    color: ${colors.muted};
    text-transform: var(--title-case);
  }
`

const Timeline = styled.ol`
  display: grid;
  gap: 14px;

  li {
    padding-left: 14px;
    border-left: 4px solid ${colors.accent};
  }

  small {
    font-family: ${fonts.title};
    color: ${colors.muted};
    text-transform: var(--title-case);
  }

  strong {
    display: block;
  }

  p {
    color: ${colors.muted};
  }
`

const Groups = styled.div`
  display: grid;
  gap: 16px;
`

function About() {
  const { text } = useLanguage()

  return (
    <>
      {text.about.paragraphs.map((paragraph) => (
        <Paragraph key={paragraph}>{paragraph}</Paragraph>
      ))}
      <Facts>
        {text.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </Facts>
      <Heading>{text.about.timelineTitle}</Heading>
      <Timeline>
        {text.about.timeline.map((item) => (
          <li key={item.title}>
            <small>{item.period}</small>
            <strong>{item.title}</strong>
            <p>{item.text}</p>
          </li>
        ))}
      </Timeline>
    </>
  )
}

function Stack() {
  const { text } = useLanguage()

  return (
    <Groups>
      {text.stack.groups.map((group) => (
        <div key={group.name}>
          <Heading>{group.name}</Heading>
          <Tags>
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </Tags>
        </div>
      ))}
    </Groups>
  )
}

function Contact() {
  const { text } = useLanguage()
  const [copied, setCopied] = useState(false)

  function copyEmail() {
    navigator.clipboard.writeText(links.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <Paragraph>{text.contact.text}</Paragraph>
      <Buttons>
        <ActionButton type="button" onClick={copyEmail}>
          {copied ? <Check size={18} /> : <Copy size={18} />}
          {copied ? text.contact.copied : links.email}
        </ActionButton>
        <LinkButton href={links.whatsapp} target="_blank" rel="noreferrer">
          <WhatsappIcon size={18} />
          WhatsApp
        </LinkButton>
        <LinkButton href={links.linkedin} target="_blank" rel="noreferrer">
          <LinkedinIcon size={18} />
          LinkedIn
        </LinkButton>
        <LinkButton href={links.github} target="_blank" rel="noreferrer">
          <GithubIcon size={18} />
          GitHub
        </LinkButton>
        <LinkButton href={text.hero.resumeFile} download>
          <Download size={18} />
          {text.hero.resumeButton}
        </LinkButton>
      </Buttons>
    </>
  )
}

function ProjectContent({ project }: { project: Project }) {
  const { text } = useLanguage()
  const item = text.projects.items[project.id]

  return (
    <>
      <Shot src={project.image} alt={project.name} />
      <Paragraph>{item.summary}</Paragraph>
      <List>
        {item.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </List>
      <Tags>
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </Tags>
      <Buttons>
        {project.links.map((link) => (
          <LinkButton key={link.url} href={link.url} target="_blank" rel="noreferrer">
            <ExternalLink size={18} />
            {text.projects[link.label]}
          </LinkButton>
        ))}
      </Buttons>
    </>
  )
}

function FilaZeroContent() {
  const { text } = useLanguage()

  return (
    <>
      <Shot src={filaZero.image} alt={filaZero.name} />
      <Paragraph>{text.projects.items.filaZero.summary}</Paragraph>
      <Tags>
        {filaZero.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </Tags>
      <Buttons>
        <LinkButton href={filaZero.url} target="_blank" rel="noreferrer">
          <ExternalLink size={18} />
          {text.projects.code}
        </LinkButton>
      </Buttons>
    </>
  )
}

export function Content({ placeId }: { placeId: PlaceId }) {
  if (placeId === 'about') {
    return <About />
  }
  if (placeId === 'stack') {
    return <Stack />
  }
  if (placeId === 'contact') {
    return <Contact />
  }
  if (placeId === 'filaZero') {
    return <FilaZeroContent />
  }
  return <ProjectContent project={projects.find((project) => project.id === placeId)!} />
}
