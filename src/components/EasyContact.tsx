import { useState } from 'react'
import type { MouseEvent } from 'react'
import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { links } from '../data/links'
import { filaZero, projects } from '../data/projects'
import { confetti } from '../effects'
import { useLanguage } from '../languageContext'
import { colors, fonts, mobile } from '../theme'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcons'
import { Chip, Mono, PillLink, UnderlineLink } from './EasyUi'
import { PixelReveal } from './PixelReveal'
import { Walker } from './Walker'

const images = [...projects.map((project) => project.image), filaZero.image]

const scroll = keyframes`
  to {
    translate: 0 -50%;
  }
`

const shimmer = keyframes`
  to {
    background-position: 200% 0;
  }
`

const Cta = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  min-height: 520px;
  overflow: hidden;
  border: 1px solid ${colors.border};
  border-radius: 28px;
  background:
    radial-gradient(80% 90% at 0% 100%, color-mix(in srgb, ${colors.accent} 22%, transparent), transparent 60%),
    linear-gradient(180deg, ${colors.surface}, ${colors.background});

  ${mobile} {
    grid-template-columns: 1fr;
  }
`

const CtaText = styled.div`
  position: relative;
  z-index: 2;
  display: grid;
  align-content: center;
  justify-items: start;
  gap: 22px;
  padding: 64px 56px;

  h2 {
    font-family: ${fonts.title};
    font-size: clamp(2.75rem, 6vw, 4.75rem);
    font-weight: 300;
    line-height: 1;
    letter-spacing: -0.04em;
  }

  p {
    max-width: 440px;
    color: ${colors.muted};
    font-size: 1.0625rem;
  }

  ${mobile} {
    padding: 40px 24px 80px;
  }
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
`

const Icons = styled.div`
  display: flex;
  gap: 10px;

  a {
    width: 44px;
    height: 44px;
    display: grid;
    place-items: center;
    border: 1px solid ${colors.border};
    border-radius: 12px;
    transition: border-color 0.2s, color 0.2s;
  }

  a:hover,
  a:focus-visible {
    border-color: ${colors.accent};
    color: ${colors.accent};
  }
`

const CopyButton = styled.button`
  font-size: 1rem;
`

const Wall = styled.div`
  position: relative;
  perspective: 1200px;
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, #000 25%);

  ${mobile} {
    display: none;
  }
`

const Tilt = styled.div`
  position: absolute;
  inset: -20% -30% -20% 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  transform: rotateX(28deg) rotateZ(-14deg);
`

const Column = styled.div`
  display: grid;
  gap: 16px;
  animation: ${scroll} 26s linear infinite;

  &:nth-of-type(2) {
    animation-duration: 34s;
    animation-direction: reverse;
  }

  img {
    width: 100%;
    border: 1px solid ${colors.border};
    border-radius: 14px;
  }
`

const Footer = styled.footer`
  display: grid;
  gap: 56px;
  margin-top: 120px;
`

const FooterTop = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) repeat(2, minmax(0, 0.6fr));
  gap: 32px;

  ${mobile} {
    grid-template-columns: 1fr 1fr;

    & > :first-of-type {
      grid-column: 1 / -1;
    }
  }
`

const Talk = styled.div`
  display: grid;
  justify-items: start;
  gap: 10px;

  a {
    font-family: ${fonts.title};
    font-size: clamp(1.5rem, 3vw, 2.25rem);
    font-weight: 300;
    letter-spacing: -0.02em;
  }

  p {
    max-width: 360px;
    color: ${colors.muted};
  }
`

const Column2 = styled.nav`
  display: grid;
  align-content: start;
  justify-items: start;
  gap: 10px;

  strong {
    margin-bottom: 6px;
    font-weight: 500;
  }

  a {
    color: ${colors.muted};
  }

  a:hover,
  a:focus-visible {
    color: ${colors.text};
  }
`

const BigName = styled.p`
  font-family: 'Silkscreen', monospace;
  font-size: clamp(3.5rem, 14.5vw, 13rem);
  line-height: 0.9;
  text-transform: uppercase;
  white-space: nowrap;
  overflow: hidden;
  background: linear-gradient(90deg, ${colors.text}, ${colors.accent}, ${colors.text}, ${colors.accent}, ${colors.text});
  background-size: 200% 100%;
  background-clip: text;
  color: transparent;
  animation: ${shimmer} 8s linear infinite;
  user-select: none;
`

const Bottom = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 16px;
  padding: 24px 0 110px;
  border-top: 1px solid ${colors.border};
  color: ${colors.muted};
  font-size: 0.875rem;
`

export function EasyContact() {
  const { text } = useLanguage()
  const [copied, setCopied] = useState(false)

  function copyEmail(event: MouseEvent<HTMLElement>) {
    confetti(event.currentTarget)
    navigator.clipboard.writeText(links.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <PixelReveal>
      <Cta>
        <CtaText>
          <Chip>{text.easy.contactChip}</Chip>
          <h2>{text.contact.title}</h2>
          <p>{text.contact.text}</p>
          <Actions>
            <PillLink href={links.whatsapp} external>
              {text.contact.whatsapp}
            </PillLink>
            <UnderlineLink as={CopyButton} type="button" onClick={copyEmail}>
              {copied ? text.contact.copied : text.contact.copyEmail}
            </UnderlineLink>
          </Actions>
          <Icons>
            <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
            <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubIcon />
            </a>
            <a href={links.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <WhatsappIcon />
            </a>
          </Icons>
        </CtaText>
        <Wall aria-hidden="true">
          <Tilt>
            {[0, 1].map((column) => (
              <Column key={column}>
                {[...images, ...images].map((image, index) => (
                  <img key={index} src={image} alt="" />
                ))}
              </Column>
            ))}
          </Tilt>
        </Wall>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}>
          <Walker
            creatures={[
              { name: 'robo', duration: 16, delay: 0 },
              { name: 'aranha', duration: 21, delay: -6 },
              { name: 'cogumelo', duration: 13, delay: -3 },
            ]}
          />
        </div>
      </Cta>
    </PixelReveal>
  )
}

export function EasyFooter() {
  const { text } = useLanguage()

  return (
    <Footer>
      <FooterTop>
        <Talk>
          <Mono>{text.contact.title}</Mono>
          <UnderlineLink href={`mailto:${links.email}`}>{links.email}</UnderlineLink>
          <p>{text.easy.intro}</p>
        </Talk>
        <Column2>
          <strong>{text.easy.navigate}</strong>
          <a href="#projetos">{text.nav.projects}</a>
          <a href="#sobre">{text.nav.about}</a>
          <a href="#tecnologias">{text.nav.stack}</a>
          <a href="#contato">{text.nav.contact}</a>
        </Column2>
        <Column2>
          <strong>{text.easy.social}</strong>
          <a href={links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={links.whatsapp} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href={text.hero.resumeFile} download>
            {text.hero.resumeButton}
          </a>
        </Column2>
      </FooterTop>
      <BigName aria-hidden="true">Guilherme</BigName>
      <Bottom>
        <span>{text.easy.footer}</span>
        <UnderlineLink href="#inicio">{text.easy.backToTop} ↑</UnderlineLink>
      </Bottom>
    </Footer>
  )
}
