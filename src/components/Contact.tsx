import { useState } from 'react'
import styled from '@emotion/styled'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Copy, Download } from 'lucide-react'
import { useLanguage } from '../languageContext'
import { links } from '../data/links'
import { colors, fonts, mobile } from '../theme'
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcons'
import { PixelCreature } from './PixelCreature'
import { Container, GhostButton, PrimaryButton, Section } from './ui'

const Box = styled.div`
  position: relative;
  overflow: hidden;
  padding: 72px 64px;
  border: 1px solid rgba(167, 139, 250, 0.3);
  border-radius: 28px;
  background:
    radial-gradient(70% 120% at 100% 100%, rgba(139, 92, 246, 0.35), transparent 60%),
    linear-gradient(180deg, ${colors.surfaceLight}, ${colors.surface});

  &::after {
    content: '';
    position: absolute;
    right: -90px;
    bottom: -90px;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    border: 2px solid rgba(221, 214, 254, 0.7);
    box-shadow: 0 0 16px rgba(167, 139, 250, 0.9), 0 0 70px rgba(139, 92, 246, 0.5), inset 0 0 40px rgba(139, 92, 246, 0.5);
    pointer-events: none;
  }

  ${mobile} {
    padding: 48px 24px 180px;
  }
`

const Friends = styled.div`
  position: absolute;
  right: 0;
  bottom: 0;
  width: 280px;
  height: 280px;
  transform-origin: bottom right;
  pointer-events: none;

  ${mobile} {
    scale: 0.6;
  }
`

const Friend = styled.div`
  position: absolute;
  z-index: 1;
  pointer-events: auto;
`

const Title = styled.h2`
  font-family: ${fonts.title};
  font-size: clamp(2.25rem, 5vw, 3.5rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.05;
`

const Text = styled.p`
  margin-top: 16px;
  max-width: 480px;
  color: ${colors.muted};
  font-size: 1.125rem;
`

const EmailButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-top: 36px;
  padding: 14px 20px;
  border: 1px solid ${colors.border};
  border-radius: 14px;
  background: rgba(6, 4, 11, 0.5);
  font-family: ${fonts.title};
  font-size: clamp(1rem, 2.4vw, 1.375rem);
  font-weight: 600;
  transition: border-color 0.2s;

  &:hover {
    border-color: ${colors.violetLight};
  }

  svg {
    color: ${colors.violetLight};
  }
`

const Copied = styled(motion.span)`
  display: block;
  margin-top: 8px;
  color: ${colors.green};
  font-size: 0.875rem;
  font-weight: 600;
`

const Buttons = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 28px;
`

export function Contact() {
  const { text } = useLanguage()
  const [copied, setCopied] = useState(false)

  function copyEmail() {
    navigator.clipboard.writeText(links.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <Section id="contato">
      <Container>
        <Box>
          <Friends>
            <Friend style={{ right: 214, bottom: 45 }}>
              <PixelCreature name="slime" pixel={3} />
            </Friend>
            <Friend style={{ right: 166, bottom: 164 }}>
              <PixelCreature name="fantasma" pixel={3} delay={0.7} />
            </Friend>
            <Friend style={{ right: 44, bottom: 217 }}>
              <PixelCreature name="olho" pixel={3} delay={1.4} />
            </Friend>
          </Friends>
          <Title>{text.contact.title}</Title>
          <Text>{text.contact.text}</Text>

          <EmailButton onClick={copyEmail} aria-label={text.contact.copyEmail}>
            {links.email}
            {copied ? <Check size={20} /> : <Copy size={20} />}
          </EmailButton>
          <AnimatePresence>
            {copied && (
              <Copied role="status" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                {text.contact.copied}
              </Copied>
            )}
          </AnimatePresence>

          <Buttons>
            <PrimaryButton href={links.whatsapp} target="_blank" rel="noreferrer">
              <WhatsappIcon size={18} />
              {text.contact.whatsapp}
            </PrimaryButton>
            <GhostButton href={links.linkedin} target="_blank" rel="noreferrer">
              <LinkedinIcon size={18} />
              LinkedIn
            </GhostButton>
            <GhostButton href={links.github} target="_blank" rel="noreferrer">
              <GithubIcon size={18} />
              GitHub
            </GhostButton>
            <GhostButton href={text.hero.resumeFile} download>
              <Download size={18} />
              {text.hero.resumeButton}
            </GhostButton>
          </Buttons>
        </Box>
      </Container>
    </Section>
  )
}
