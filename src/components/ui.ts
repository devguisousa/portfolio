import styled from '@emotion/styled'
import { colors, fonts, mobile } from '../theme'

export const Container = styled.div`
  width: 100%;
  max-width: 1160px;
  margin: 0 auto;
  padding: 0 24px;
`

export const Section = styled.section`
  padding: 120px 0 0;

  ${mobile} {
    padding-top: 88px;
  }
`

export const SectionTitle = styled.h2`
  font-family: ${fonts.title};
  font-size: clamp(2rem, 4vw, 2.75rem);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.02em;
`

export const TitleRow = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 18px;
`

export const SectionText = styled.p`
  margin-top: 12px;
  max-width: 560px;
  color: ${colors.muted};
  font-size: 1.125rem;
`

export const PrimaryButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 24px;
  border-radius: 999px;
  background: linear-gradient(135deg, ${colors.violet}, #6d28d9);
  color: white;
  font-weight: 700;
  box-shadow: 0 0 0 1px rgba(221, 214, 254, 0.25) inset, 0 10px 30px -10px ${colors.violet};
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 0 1px rgba(221, 214, 254, 0.4) inset, 0 14px 40px -8px ${colors.violet};
  }

  &:active {
    transform: translateY(0);
  }
`

export const GhostButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 13px 22px;
  border-radius: 999px;
  border: 1px solid ${colors.border};
  background: rgba(22, 16, 36, 0.6);
  color: ${colors.text};
  font-weight: 600;
  transition: border-color 0.2s, background 0.2s;

  &:hover {
    border-color: ${colors.violetLight};
    background: ${colors.surfaceLight};
  }
`
