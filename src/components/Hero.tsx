import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { ArrowDown, Download } from 'lucide-react'
import type { MouseEvent } from 'react'
import { useLanguage } from '../languageContext'
import { colors, fonts, mobile } from '../theme'
import { Container, GhostButton, PrimaryButton } from './ui'

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`

const pulse = keyframes`
  0% {
    box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.6);
  }
  100% {
    box-shadow: 0 0 0 8px rgba(74, 222, 128, 0);
  }
`

const Wrapper = styled.section`
  position: relative;
  padding-top: 150px;
  overflow: hidden;

  ${mobile} {
    padding-top: 110px;
  }
`

const Stars = styled.div`
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image:
    radial-gradient(1px 1px at 12% 22%, #fff8, transparent),
    radial-gradient(1px 1px at 28% 68%, #fff6, transparent),
    radial-gradient(1.5px 1.5px at 46% 14%, #fff9, transparent),
    radial-gradient(1px 1px at 64% 82%, #fff5, transparent),
    radial-gradient(1.5px 1.5px at 78% 30%, #fffa, transparent),
    radial-gradient(1px 1px at 90% 58%, #fff6, transparent),
    radial-gradient(1px 1px at 56% 44%, #fff4, transparent),
    radial-gradient(60% 50% at 75% 35%, rgba(139, 92, 246, 0.22), transparent 70%);
`

const Grid = styled(Container)`
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  align-items: center;
  gap: 40px;

  ${mobile} {
    grid-template-columns: 1fr;
  }
`

const Badge = styled(motion.p)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px 6px 10px;
  border: 1px solid rgba(74, 222, 128, 0.3);
  border-radius: 999px;
  background: rgba(74, 222, 128, 0.08);
  color: #bbf7d0;
  font-size: 0.875rem;
  font-weight: 600;
`

const Dot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${colors.green};
  animation: ${pulse} 1.6s ease-out infinite;
`

const Name = styled(motion.h1)`
  margin-top: 24px;
  font-family: ${fonts.title};
  font-size: clamp(3.25rem, 8vw, 6rem);
  font-weight: 700;
  line-height: 0.95;
  letter-spacing: -0.045em;
  text-transform: uppercase;

  span {
    display: block;
    background: linear-gradient(90deg, ${colors.violetLight}, ${colors.violet} 60%, #c084fc);
    background-clip: text;
    color: transparent;
    filter: drop-shadow(0 0 24px rgba(139, 92, 246, 0.45));
  }
`

const Role = styled(motion.p)`
  margin-top: 24px;
  font-family: ${fonts.title};
  font-size: 1.25rem;
  font-weight: 500;
  color: ${colors.lilac};
`

const Description = styled(motion.p)`
  margin-top: 12px;
  max-width: 480px;
  color: ${colors.muted};
  font-size: 1.0625rem;
`

const Actions = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 36px;
`

const Stage = styled(motion.div)`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  max-width: 520px;
  width: 100%;
  margin: 0 auto;
`

const Ring = styled.div`
  position: absolute;
  inset: 6%;
  border-radius: 50%;
  border: 2px solid rgba(221, 214, 254, 0.85);
  box-shadow:
    0 0 18px 2px rgba(167, 139, 250, 0.9),
    0 0 90px 18px rgba(139, 92, 246, 0.45),
    inset 0 0 50px 4px rgba(139, 92, 246, 0.55);
`

const Shine = styled.div`
  position: absolute;
  inset: 4%;
  border-radius: 50%;
  background: conic-gradient(from 0deg, transparent 0deg, rgba(255, 255, 255, 0.9) 30deg, transparent 70deg);
  mask: radial-gradient(farthest-side, transparent calc(100% - 4px), black calc(100% - 3px));
  animation: ${spin} 7s linear infinite;
`

const Core = styled.div`
  position: absolute;
  inset: 22%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.35), transparent 70%);
  filter: blur(20px);
`

const Floor = styled.div`
  position: absolute;
  left: 10%;
  right: 10%;
  bottom: 4%;
  height: 12%;
  border-radius: 50%;
  background: radial-gradient(ellipse at center, rgba(167, 139, 250, 0.45), transparent 70%);
  filter: blur(8px);
`

const Dev = styled(motion.img)`
  position: absolute;
  left: 8%;
  bottom: 9%;
  width: 84%;
  image-rendering: pixelated;
  filter: drop-shadow(0 0 1px rgba(221, 214, 254, 0.7)) drop-shadow(0 0 14px rgba(139, 92, 246, 0.55));
`

const Facts = styled(motion.dl)`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin-top: 64px;
  border: 1px solid ${colors.border};
  border-radius: 20px;
  background: linear-gradient(180deg, rgba(22, 16, 36, 0.8), rgba(14, 10, 24, 0.6));
  backdrop-filter: blur(10px);

  ${mobile} {
    grid-template-columns: 1fr 1fr;
  }
`

const Fact = styled.div`
  padding: 22px 24px;
  border-left: 1px solid ${colors.border};

  &:first-of-type {
    border-left: none;
  }

  dt {
    color: ${colors.muted};
    font-size: 0.875rem;
  }

  dd {
    margin-top: 4px;
    font-family: ${fonts.title};
    font-weight: 600;
  }

  ${mobile} {
    &:nth-of-type(3) {
      border-left: none;
    }

    &:nth-of-type(n + 3) {
      border-top: 1px solid ${colors.border};
    }
  }
`

const appear = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
}

export function Hero() {
  const { text } = useLanguage()
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const stageX = useSpring(mouseX, { stiffness: 60, damping: 18 })
  const stageY = useSpring(mouseY, { stiffness: 60, damping: 18 })
  const devX = useTransform(stageX, (value) => value * 0.8)
  const devY = useTransform(stageY, (value) => value * 0.8)

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    const centerX = window.innerWidth / 2
    const centerY = window.innerHeight / 2
    mouseX.set((event.clientX - centerX) / 40)
    mouseY.set((event.clientY - centerY) / 40)
  }

  return (
    <Wrapper id="inicio" onMouseMove={handleMouseMove}>
      <Stars />
      <Grid>
        <motion.div initial="hidden" animate="visible" transition={{ staggerChildren: 0.12 }}>
          <Badge variants={appear}>
            <Dot />
            {text.hero.badge}
          </Badge>
          <Name variants={appear}>
            Guilherme
            <span>Sousa</span>
          </Name>
          <Role variants={appear}>{text.hero.role}</Role>
          <Description variants={appear}>{text.hero.text}</Description>
          <Actions variants={appear}>
            <PrimaryButton href="#projetos">
              {text.hero.projectsButton}
              <ArrowDown size={18} />
            </PrimaryButton>
            <GhostButton href={text.hero.resumeFile} download>
              <Download size={18} />
              {text.hero.resumeButton}
            </GhostButton>
          </Actions>
        </motion.div>

        <Stage
          style={{ x: stageX, y: stageY }}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          <Core />
          <Ring />
          <Shine />
          <Floor />
          <Dev
            src="/img/dev-codando.gif"
            alt={text.hero.imageAlt}
            width={447}
            height={258}
            style={{ x: devX, y: devY }}
          />
        </Stage>
      </Grid>

      <Container>
        <Facts initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.8 }}>
          {text.facts.map((fact) => (
            <Fact key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </Fact>
          ))}
        </Facts>
      </Container>
    </Wrapper>
  )
}
