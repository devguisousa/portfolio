import { useEffect, useState } from 'react'
import styled from '@emotion/styled'
import { motion, useScroll } from 'motion/react'
import type { PlaceId } from '../data/places'
import { useLanguage } from '../languageContext'
import { colors, mobile } from '../theme'
import { Dialog } from './Dialog'
import { EasyAbout, EasyStack } from './EasyAbout'
import { EasyContact, EasyFooter } from './EasyContact'
import { EasyHero } from './EasyHero'
import { EasyProjects } from './EasyProjects'
import { UnderlineLink } from './EasyUi'
import { Mascot } from './Mascot'
import { Spotlight } from './Spotlight'
import type { SectionId } from './Mascot'
import { Walker } from './Walker'

const Progress = styled(motion.div)`
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  z-index: 45;
  height: 3px;
  background: ${colors.accent};
  transform-origin: left;
`

const Header = styled.header`
  position: fixed;
  left: 16px;
  top: 14px;
  right: 16px;
  z-index: 38;
  display: flex;
  justify-content: center;
  pointer-events: none;
`

const Logo = styled.a`
  position: absolute;
  left: 0;
  top: 0;
  height: 44px;
  display: grid;
  place-items: center;
  padding: 0 14px;
  border: 1px solid ${colors.border};
  border-radius: 14px;
  background: var(--glass);
  backdrop-filter: blur(12px);
  font-family: 'Silkscreen', monospace;
  pointer-events: auto;
`

const Nav = styled.nav`
  display: flex;
  gap: 26px;
  padding: 11px 26px;
  border: 1px solid ${colors.border};
  border-radius: 999px;
  background: var(--glass);
  backdrop-filter: blur(12px);
  pointer-events: auto;

  a {
    color: ${colors.muted};
    transition: color 0.2s;
  }

  a:hover,
  a:focus-visible {
    color: ${colors.text};
  }

  ${mobile} {
    display: none;
  }
`

const Page = styled.main`
  position: relative;
  z-index: 1;
  max-width: 1360px;
  margin: 0 auto;
  padding: 0 32px;

  ${mobile} {
    padding: 0 14px;
  }
`

const Section = styled.section`
  position: relative;
  margin-top: 150px;
  padding-top: 70px;
  border-top: 1px solid ${colors.border};

  ${mobile} {
    margin-top: 100px;
    padding-top: 56px;
  }
`

const sectionIds: Record<string, SectionId> = {
  inicio: 'hero',
  projetos: 'projects',
  sobre: 'about',
  tecnologias: 'stack',
  contato: 'contact',
}

export function EasyPage() {
  const { text } = useLanguage()
  const { scrollYProgress } = useScroll()
  const [section, setSection] = useState<SectionId>('hero')
  const [openId, setOpenId] = useState<PlaceId | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setSection(sectionIds[entry.target.id])
          }
        })
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    Object.keys(sectionIds).forEach((id) => {
      const element = document.getElementById(id)
      if (element) {
        observer.observe(element)
      }
    })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Spotlight />
      <Progress style={{ scaleX: scrollYProgress }} />
      <Header>
        <Logo href="#inicio" aria-label="Guilherme Sousa">
          GS
        </Logo>
        <Nav>
          <UnderlineLink href="#projetos">{text.nav.projects}</UnderlineLink>
          <UnderlineLink href="#sobre">{text.nav.about}</UnderlineLink>
          <UnderlineLink href="#tecnologias">{text.nav.stack}</UnderlineLink>
          <UnderlineLink href="#contato">{text.nav.contact}</UnderlineLink>
        </Nav>
      </Header>
      <Page>
        <EasyHero />
        <Section id="projetos">
          <Walker creatures={[{ name: 'morcego', duration: 18, delay: 0 }]} />
          <EasyProjects onOpen={setOpenId} />
        </Section>
        <Section id="sobre">
          <Walker
            creatures={[
              { name: 'lagarta', duration: 30, delay: 0 },
              { name: 'besouro', duration: 22, delay: -8 },
            ]}
          />
          <EasyAbout />
        </Section>
        <Section id="tecnologias">
          <Walker creatures={[{ name: 'olho', duration: 20, delay: -4 }]} />
          <EasyStack />
        </Section>
        <Section id="contato">
          <Walker creatures={[{ name: 'caveira', duration: 24, delay: -10 }]} />
          <EasyContact />
        </Section>
        <EasyFooter />
      </Page>
      <Mascot section={section} />
      {openId && <Dialog placeId={openId} onClose={() => setOpenId(null)} />}
    </>
  )
}
