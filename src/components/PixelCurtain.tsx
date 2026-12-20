import styled from '@emotion/styled'

const cells = Array.from({ length: 96 }, (_, index) => ((index % 12) / 12) * 0.25 + Math.floor(index / 12) * 0.02)

const Grid = styled.div`
  position: fixed;
  inset: 0;
  z-index: 200;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-template-rows: repeat(8, 1fr);
  pointer-events: none;

  span {
    background: var(--accent);
    transform: scale(0);
    transition: transform 0.22s steps(3);
  }

  &[data-on='true'] {
    pointer-events: auto;
  }

  &[data-on='true'] span {
    transform: scale(1.02);
  }
`

export function PixelCurtain({ on }: { on: boolean }) {
  return (
    <Grid data-on={on} aria-hidden="true">
      {cells.map((delay, index) => (
        <span key={index} style={{ transitionDelay: `${delay}s` }} />
      ))}
    </Grid>
  )
}
