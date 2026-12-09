import styled from '@emotion/styled'
import { useLanguage } from '../languageContext'
import { colors, fonts, mobile } from '../theme'
import { PixelCreature } from './PixelCreature'
import { Container, Section, SectionTitle, TitleRow } from './ui'

const Grid = styled(Container)`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 72px;

  ${mobile} {
    grid-template-columns: 1fr;
    gap: 48px;
  }
`

const Paragraph = styled.p`
  margin-top: 20px;
  max-width: 540px;
  color: ${colors.muted};
  font-size: 1.0625rem;
`

const TimelineTitle = styled.h3`
  font-family: ${fonts.title};
  font-size: 1.125rem;
  font-weight: 500;
  color: ${colors.muted};
`

const Timeline = styled.ol`
  list-style: none;
  margin-top: 24px;
  border-left: 1px solid ${colors.border};
`

const Step = styled.li`
  position: relative;
  padding: 0 0 32px 28px;

  &::before {
    content: '';
    position: absolute;
    left: -6px;
    top: 6px;
    width: 11px;
    height: 11px;
    border-radius: 50%;
    background: ${colors.background};
    border: 2px solid ${colors.violetLight};
  }

  &:last-of-type {
    padding-bottom: 0;
  }

  &:last-of-type::before {
    background: ${colors.violetLight};
    box-shadow: 0 0 14px ${colors.violet};
  }
`

const Period = styled.p`
  color: ${colors.violetLight};
  font-size: 0.875rem;
  font-weight: 700;
`

const StepTitle = styled.h4`
  margin-top: 2px;
  font-family: ${fonts.title};
  font-size: 1.125rem;
  font-weight: 600;
`

const StepText = styled.p`
  color: ${colors.muted};
`

export function About() {
  const { text } = useLanguage()

  return (
    <Section id="sobre">
      <Grid>
        <div>
          <TitleRow>
            <SectionTitle>{text.about.title}</SectionTitle>
            <PixelCreature name="lagarta" pixel={3} delay={0.8} />
          </TitleRow>
          {text.about.paragraphs.map((paragraph) => (
            <Paragraph key={paragraph}>{paragraph}</Paragraph>
          ))}
        </div>

        <div>
          <TimelineTitle>{text.about.timelineTitle}</TimelineTitle>
          <Timeline>
            {text.about.timeline.map((step) => (
              <Step key={step.title}>
                <Period>{step.period}</Period>
                <StepTitle>{step.title}</StepTitle>
                <StepText>{step.text}</StepText>
              </Step>
            ))}
          </Timeline>
        </div>
      </Grid>
    </Section>
  )
}
