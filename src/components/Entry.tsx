import styled from '@emotion/styled'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { useLanguage } from '../languageContext'
import { colors, fonts, mobile } from '../theme'
import { CrtFrame } from './CrtFrame'
import { PixelCity } from './PixelCity'
import { PixelCreature } from './PixelCreature'
import type { CreatureName } from './PixelCreature'
import { Scramble } from './Scramble'
import type { Mode } from './Toolbar'

const Screen = styled.main`
  position: relative;
  min-height: 100dvh;
  display: grid;
  place-items: center;
  overflow: hidden;
  isolation: isolate;
  padding: 90px 24px 48px;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: radial-gradient(70% 70% at 50% 45%, rgba(8, 9, 12, 0.82), rgba(8, 9, 12, 0.35));
  }

  html[data-time='day'] &::after {
    background: radial-gradient(70% 70% at 50% 45%, rgba(238, 240, 245, 0.85), rgba(238, 240, 245, 0.2));
  }

  html[data-time='day'] & {
    --text: #14151b;
    --muted: #4a4d5c;
    color: var(--text);
  }
`

const Back = styled.div`
  position: absolute;
  inset: 0;
  z-index: -2;
`

const Layout = styled.div`
  width: 100%;
  max-width: 1080px;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: 64px;

  ${mobile} {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    gap: 36px;
  }
`

const Text = styled.div`
  display: grid;
  gap: 18px;

  ${mobile} {
    text-align: center;
    justify-items: center;
  }
`

const Badge = styled.p`
  justify-self: start;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px;
  border: 2px solid ${colors.accent};
  background: rgba(8, 9, 12, 0.6);
  font-family: ${fonts.title};
  font-size: 0.75rem;
  text-transform: uppercase;

  &::before {
    content: '';
    width: 10px;
    height: 10px;
    background: ${colors.accent};
  }

  html[data-time='day'] & {
    background: rgba(255, 255, 255, 0.8);
  }

  ${mobile} {
    justify-self: center;
  }
`

const Name = styled.h1`
  font-family: ${fonts.title};
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 400;
  line-height: 1;
  text-transform: uppercase;
  text-shadow: 5px 5px 0 rgba(0, 0, 0, 0.6);

  html[data-time='day'] & {
    text-shadow: 5px 5px 0 rgba(20, 21, 27, 0.15);
  }
`

const Role = styled.p`
  max-width: 520px;
  color: ${colors.muted};
  font-size: 1.125rem;
`

const Ask = styled.h2`
  margin-top: 12px;
  font-family: ${fonts.title};
  font-size: 0.875rem;
  font-weight: 400;
  color: ${colors.muted};
  text-transform: uppercase;
`

const Options = styled.div`
  display: grid;
  gap: 14px;
  width: 100%;
`

const OptionFrame = styled(motion.div)`
  position: relative;
  padding: 2px;
  background: conic-gradient(from var(--ang), ${colors.accent}, transparent 25%, transparent 75%, ${colors.accent});
  animation: spin-ang 4s linear infinite;

  &:hover {
    animation-duration: 1.2s;
  }
`

const Peek = styled.div`
  position: absolute;
  right: 28px;
  top: 6px;
  z-index: 0;
  transition: translate 0.35s cubic-bezier(0.3, 1.6, 0.5, 1);

  div:hover > & {
    translate: 0 -82%;
  }
`

const Option = styled.button`
  position: relative;
  z-index: 1;
  width: 100%;
  display: grid;
  grid-template-columns: 120px minmax(0, 1fr) auto;
  align-items: center;
  gap: 20px;
  padding: 16px 20px 16px 16px;
  background: #121318;
  text-align: left;

  html[data-time='day'] & {
    background: #ffffff;
  }

  strong {
    display: block;
    font-family: ${fonts.title};
    font-size: 1.25rem;
    font-weight: 400;
    text-transform: uppercase;
  }

  span {
    color: ${colors.muted};
  }

  & > svg {
    color: ${colors.accent};
    transition: translate 0.25s;
  }

  &:hover > svg,
  &:focus-visible > svg {
    translate: 6px 0;
  }

  ${mobile} {
    grid-template-columns: 84px minmax(0, 1fr) auto;
    gap: 14px;
  }
`

const MiniWorld = styled.div`
  position: relative;
  aspect-ratio: 4 / 3;
  background: #1f4a2e;
  border: 2px solid #0b0b0d;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    top: 58%;
    height: 12%;
    background: #8a6d4b;
  }

  i {
    position: absolute;
    bottom: 42%;
    width: 18%;
    height: 26%;
    background: #ece6dc;
    border-top: 6px solid ${colors.accent};
  }

  b {
    position: absolute;
    left: 46%;
    top: 74%;
    width: 8%;
    height: 10%;
    background: ${colors.accent};
  }
`

const MiniPage = styled.div`
  position: relative;
  aspect-ratio: 4 / 3;
  display: grid;
  align-content: start;
  gap: 5px;
  padding: 10%;
  background: #08090c;
  border: 2px solid #0b0b0d;

  i {
    height: 5px;
    background: rgba(255, 255, 255, 0.18);
  }

  i:first-of-type {
    width: 70%;
    height: 9px;
    background: #f4f4f6;
  }

  b {
    width: 40%;
    height: 9px;
    margin-top: 4px;
    border-radius: 9px;
    background: ${colors.accent};
  }
`

type EntryProps = {
  onPick: (mode: Mode) => void
}

const options: { mode: Mode; creature: CreatureName }[] = [
  { mode: 'pixel', creature: 'gato' },
  { mode: 'easy', creature: 'fantasma' },
]

export function Entry({ onPick }: EntryProps) {
  const { text } = useLanguage()

  return (
    <Screen>
      <Back>
        <PixelCity />
      </Back>
      <Layout>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}>
          <CrtFrame src="/img/dev-codando-cafe.gif" alt={text.hero.imageAlt} label={text.entry.live} width={300} />
        </motion.div>
        <Text>
          <Badge>{text.hero.badge}</Badge>
          <Name>
            <Scramble text="Guilherme Sousa" />
          </Name>
          <Role>{text.hero.role}</Role>
          <Ask>{text.entry.title}</Ask>
          <Options>
            {options.map((option, index) => (
              <OptionFrame
                key={option.mode}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.12, duration: 0.5 }}
              >
                <Peek>
                  <PixelCreature name={option.creature} pixel={3} />
                </Peek>
                <Option type="button" onClick={() => onPick(option.mode)}>
                  {option.mode === 'pixel' ? (
                    <MiniWorld aria-hidden="true">
                      <i style={{ left: '8%' }} />
                      <i style={{ left: '41%', borderTopColor: '#ff7eb6' }} />
                      <i style={{ left: '74%', borderTopColor: '#ffd966' }} />
                      <b />
                    </MiniWorld>
                  ) : (
                    <MiniPage aria-hidden="true">
                      <i />
                      <i />
                      <i style={{ width: '80%' }} />
                      <b />
                    </MiniPage>
                  )}
                  <div>
                    <strong>{option.mode === 'pixel' ? text.entry.pixelTitle : text.entry.easyTitle}</strong>
                    <span>{option.mode === 'pixel' ? text.entry.pixelText : text.entry.easyText}</span>
                  </div>
                  <ArrowRight size={24} />
                </Option>
              </OptionFrame>
            ))}
          </Options>
        </Text>
      </Layout>
    </Screen>
  )
}
