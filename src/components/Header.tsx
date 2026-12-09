import { useEffect, useState } from 'react'
import styled from '@emotion/styled'
import { Languages } from 'lucide-react'
import { useLanguage } from '../languageContext'
import { colors, fonts, mobile } from '../theme'
import { Container } from './ui'

const Bar = styled.header<{ scrolled: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
  padding: 16px 0;
  background: ${(props) => (props.scrolled ? 'rgba(6, 4, 11, 0.75)' : 'transparent')};
  backdrop-filter: ${(props) => (props.scrolled ? 'blur(14px)' : 'none')};
  border-bottom: 1px solid ${(props) => (props.scrolled ? colors.border : 'transparent')};
  transition: background 0.3s, border-color 0.3s;
`

const Content = styled(Container)`
  display: flex;
  align-items: center;
  gap: 32px;

  ${mobile} {
    gap: 10px;
  }
`

const Logo = styled.a`
  font-family: ${fonts.title};
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: -0.03em;
  margin-right: auto;
`

const Nav = styled.nav`
  display: flex;
  gap: 6px;
  padding: 6px;
  border: 1px solid ${colors.border};
  border-radius: 999px;
  background: rgba(14, 10, 24, 0.6);

  ${mobile} {
    display: none;
  }
`

const NavLink = styled.a`
  padding: 6px 16px;
  border-radius: 999px;
  color: ${colors.muted};
  font-size: 0.9375rem;
  font-weight: 600;
  transition: color 0.2s, background 0.2s;

  &:hover {
    color: ${colors.text};
    background: ${colors.surfaceLight};
  }
`

const LanguageButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border: 1px solid ${colors.border};
  border-radius: 999px;
  font-size: 0.875rem;
  font-weight: 700;
  transition: border-color 0.2s;

  &:hover {
    border-color: ${colors.violetLight};
  }
`

const ContactLink = styled.a`
  padding: 9px 18px;
  border-radius: 999px;
  background: ${colors.text};
  color: ${colors.background};
  font-size: 0.9375rem;
  font-weight: 700;
  transition: background 0.2s;

  &:hover {
    background: ${colors.lilac};
  }
`

export function Header() {
  const { language, text, toggleLanguage } = useLanguage()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <Bar scrolled={scrolled}>
      <Content>
        <Logo href="#inicio">guilherme.dev</Logo>
        <Nav>
          <NavLink href="#projetos">{text.nav.projects}</NavLink>
          <NavLink href="#sobre">{text.nav.about}</NavLink>
          <NavLink href="#tecnologias">{text.nav.stack}</NavLink>
        </Nav>
        <LanguageButton onClick={toggleLanguage} aria-label={text.nav.language}>
          <Languages size={16} />
          {language === 'pt' ? 'EN' : 'PT'}
        </LanguageButton>
        <ContactLink href="#contato">{text.nav.contact}</ContactLink>
      </Content>
    </Bar>
  )
}
