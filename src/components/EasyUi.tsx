import type { ReactNode } from 'react'
import styled from '@emotion/styled'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { colors, fonts, mobile } from '../theme'

export const Chip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px;
  border: 1px solid ${colors.border};
  border-radius: 999px;
  background: var(--glass);
  backdrop-filter: blur(8px);
  font-size: 0.875rem;

  &::before {
    content: '';
    width: 8px;
    height: 8px;
    background: ${colors.accent};
  }
`

export const Mono = styled.p`
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${colors.muted};
`

export const UnderlineLink = styled.a`
  position: relative;
  padding: 4px 0;
  white-space: nowrap;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 2px;
    background: ${colors.accent};
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  &:hover::after,
  &:focus-visible::after {
    transform: scaleX(1);
    transform-origin: left;
  }
`

const Pill = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 16px;
  padding: 7px 7px 7px 26px;
  border-radius: 999px;
  background: var(--pill-bg);
  color: var(--pill-fg);
  font-size: 1.125rem;
  font-weight: 500;
  box-shadow: 0 12px 40px -12px color-mix(in srgb, var(--pill-bg) 45%, transparent);
  transition: box-shadow 0.3s;

  i {
    width: 46px;
    height: 46px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: var(--pill-fg);
    color: var(--pill-bg);
    transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), background 0.3s;
  }

  &:hover i,
  &:focus-visible i {
    transform: translateX(4px) rotate(-45deg);
    background: ${colors.accent};
    color: ${colors.onAccent};
  }
`

type PillLinkProps = {
  href: string
  children: ReactNode
  external?: boolean
}

export function PillLink({ href, children, external }: PillLinkProps) {
  return (
    <Pill href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
      {children}
      <i>
        <ArrowRight size={20} />
      </i>
    </Pill>
  )
}

const Head = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;

  h2 {
    margin-top: 18px;
    font-family: ${fonts.title};
    font-size: clamp(2.5rem, 6vw, 4.75rem);
    font-weight: 300;
    line-height: 1;
    letter-spacing: -0.035em;
  }

  ${mobile} {
    flex-direction: column;
    align-items: flex-start;
  }
`

type SectionHeadProps = {
  chip: string
  title: string
  aside?: ReactNode
}

export function SectionHead({ chip, title, aside }: SectionHeadProps) {
  return (
    <Head>
      <motion.div
        initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <Chip>{chip}</Chip>
        <h2>{title}</h2>
      </motion.div>
      {aside}
    </Head>
  )
}
