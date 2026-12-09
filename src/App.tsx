import styled from '@emotion/styled'
import { motion, useMotionTemplate, useMotionValue } from 'motion/react'
import type { MouseEvent } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Stack } from './components/Stack'
import { Container } from './components/ui'
import { Walkers } from './components/Walkers'
import { useLanguage } from './languageContext'
import { colors } from './theme'

const Page = styled.div`
  position: relative;
  min-height: 100vh;
`

const Spotlight = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;

  @media (hover: none) {
    display: none;
  }
`

const Footer = styled.footer`
  position: relative;
  margin-top: 140px;
  padding: 28px 0;
  border-top: 1px solid ${colors.border};
  color: ${colors.muted};
  font-size: 0.875rem;
`

export default function App() {
  const { text } = useLanguage()
  const mouseX = useMotionValue(-1000)
  const mouseY = useMotionValue(-1000)
  const spotlight = useMotionTemplate`radial-gradient(500px circle at ${mouseX}px ${mouseY}px, rgba(139, 92, 246, 0.08), transparent 80%)`

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    mouseX.set(event.clientX)
    mouseY.set(event.clientY)
  }

  return (
    <Page onMouseMove={handleMouseMove}>
      <Spotlight style={{ background: spotlight }} />
      <Header />
      <main>
        <Hero />
        <Projects />
        <About />
        <Stack />
        <Contact />
      </main>
      <Footer>
        <Walkers />
        <Container>{text.footer}</Container>
      </Footer>
    </Page>
  )
}
