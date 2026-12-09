import styled from '@emotion/styled'
import { useLanguage } from '../languageContext'
import { colors, fonts, mobile } from '../theme'
import { PixelCreature } from './PixelCreature'
import { Container, Section, SectionTitle, TitleRow } from './ui'

const Groups = styled.div`
  margin-top: 40px;
  border-top: 1px solid ${colors.border};
`

const Group = styled.div`
  display: grid;
  grid-template-columns: 240px 1fr;
  align-items: center;
  gap: 24px;
  padding: 22px 0;
  border-bottom: 1px solid ${colors.border};

  h3 {
    font-family: ${fonts.title};
    font-size: 1.0625rem;
    font-weight: 500;
    color: ${colors.muted};
  }

  ${mobile} {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`

const Items = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;

  li {
    padding: 7px 16px;
    border: 1px solid ${colors.border};
    border-radius: 999px;
    background: ${colors.surface};
    font-weight: 600;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  li:hover {
    border-color: ${colors.violetLight};
    box-shadow: 0 0 20px -4px ${colors.violet};
  }
`

export function Stack() {
  const { text } = useLanguage()

  return (
    <Section id="tecnologias">
      <Container>
        <TitleRow>
          <SectionTitle>{text.stack.title}</SectionTitle>
          <PixelCreature name="morcego" pixel={3} delay={1.4} />
        </TitleRow>
        <Groups>
          {text.stack.groups.map((group) => (
            <Group key={group.name}>
              <h3>{group.name}</h3>
              <Items>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </Items>
            </Group>
          ))}
        </Groups>
      </Container>
    </Section>
  )
}
