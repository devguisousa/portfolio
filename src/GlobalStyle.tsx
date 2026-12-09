import { Global, css } from '@emotion/react'
import { colors, fonts } from './theme'

const styles = css`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    scroll-behavior: smooth;
    scroll-padding-top: 88px;
  }

  body {
    min-height: 100vh;
    background: ${colors.background};
    color: ${colors.text};
    font-family: ${fonts.body};
    font-size: 1rem;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }

  img {
    display: block;
    max-width: 100%;
    height: auto;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button {
    font: inherit;
    color: inherit;
    cursor: pointer;
    border: none;
    background: none;
  }

  ul {
    list-style: none;
  }

  :focus-visible {
    outline: 2px solid ${colors.lilac};
    outline-offset: 3px;
    border-radius: 6px;
  }

  ::selection {
    background: ${colors.violet};
    color: white;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`

export function GlobalStyle() {
  return <Global styles={styles} />
}
