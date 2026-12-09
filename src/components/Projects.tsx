import styled from '@emotion/styled'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../languageContext'
import { filaZero, projects } from '../data/projects'
import { colors, fonts, mobile } from '../theme'
import { ProjectCard } from './ProjectCard'
import { PixelCreature } from './PixelCreature'
import { Container, Section, SectionText, SectionTitle, TitleRow } from './ui'

const List = styled.div`
  display: grid;
  gap: 120px;
  margin-top: 64px;

  ${mobile} {
    gap: 80px;
  }
`

const MoreTitle = styled.h3`
  margin-top: 96px;
  color: ${colors.muted};
  font-family: ${fonts.title};
  font-size: 1.125rem;
  font-weight: 500;
`

const SmallCard = styled.a`
  position: relative;
  display: flex;
  align-items: center;
  gap: 24px;
  margin-top: 16px;
  padding: 14px;
  border: 1px solid ${colors.border};
  border-radius: 18px;
  background: ${colors.surface};
  transition: border-color 0.2s, background 0.2s;

  > img {
    width: 200px;
    flex-shrink: 0;
    border-radius: 10px;
  }

  h4 {
    font-family: ${fonts.title};
    font-size: 1.25rem;
    font-weight: 600;
  }

  p {
    color: ${colors.muted};
  }

  > svg {
    margin-left: auto;
    flex-shrink: 0;
    color: ${colors.violetLight};
    transition: transform 0.2s;
  }

  &:hover {
    border-color: rgba(167, 139, 250, 0.45);
    background: ${colors.surfaceLight};
  }

  &:hover > svg {
    transform: translate(3px, -3px);
  }

  ${mobile} {
    flex-direction: column;
    align-items: flex-start;

    > img {
      width: 100%;
    }

    > svg {
      display: none;
    }
  }
`

const Peeking = styled.div`
  position: absolute;
  left: 160px;
  bottom: calc(100% - 6px);
`

const SmallTags = styled.p`
  margin-top: 6px;
  font-size: 0.875rem;
`

export function Projects() {
  const { text } = useLanguage()

  return (
    <Section id="projetos">
      <Container>
        <TitleRow>
          <SectionTitle>{text.projects.title}</SectionTitle>
          <PixelCreature name="besouro" pixel={3} />
        </TitleRow>
        <SectionText>{text.projects.subtitle}</SectionText>

        <List>
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} reverse={index % 2 === 1} />
          ))}
        </List>

        <MoreTitle>{text.projects.moreTitle}</MoreTitle>
        <SmallCard href={filaZero.url} target="_blank" rel="noreferrer">
          <Peeking>
            <PixelCreature name="cogumelo" pixel={3} delay={0.4} />
          </Peeking>
          <img src={filaZero.image} alt="" width={1280} height={800} loading="lazy" />
          <div>
            <h4>{filaZero.name}</h4>
            <p>{text.projects.items.filaZero.summary}</p>
            <SmallTags>{filaZero.tags.join(', ')}</SmallTags>
          </div>
          <ArrowUpRight size={22} />
        </SmallCard>
      </Container>
    </Section>
  )
}
