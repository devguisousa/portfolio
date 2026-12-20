import { Global, css } from '@emotion/react'
import { colors, fonts } from './theme'

const styles = css`
  @property --ang {
    syntax: '<angle>';
    inherits: false;
    initial-value: 0deg;
  }

  @keyframes spin-ang {
    to {
      --ang: 360deg;
    }
  }

  :root {
    --bg: #111214;
    --surface: #1c1d21;
    --surface-light: #292b31;
    --border: rgba(233, 233, 235, 0.18);
    --text: #e9e9eb;
    --muted: #8a8f98;
    --accent: #8b5cf6;
    --on-accent: #ffffff;
    --font-title: 'Silkscreen', 'Space Grotesk', monospace;
    --font-body: 'Space Grotesk', sans-serif;
    --title-case: uppercase;
    --font-mono: 'JetBrains Mono', monospace;
    --radius: 0px;
    --control-border: var(--text);
    --window: #ffd966;
    --headlight: #fff3b0;
    --facade: #1b2236;
    --glass: #2de2e6;
  }

  :root[data-time='day'] {
    --window: #9ec8ec;
    --headlight: #d9dde4;
    --facade: #e4e8f0;
    --glass: #6fbfee;
  }

  :root[data-world][data-time='day'] {
    --bg: #eef0f5;
    --surface: #ffffff;
    --surface-light: #f4f5f9;
    --border: rgba(17, 18, 23, 0.12);
    --text: #14151b;
    --muted: #5d6070;
    color-scheme: light;
  }

  :root[data-mode='easy'] {
    --bg: #08090c;
    --surface: #111217;
    --surface-light: #1a1c22;
    --border: rgba(233, 233, 235, 0.12);
    --font-title: 'Satoshi', 'Space Grotesk', sans-serif;
    --font-body: 'Satoshi', 'Space Grotesk', sans-serif;
    --title-case: none;
    --radius: 999px;
    --control-border: var(--border);
    --glass: rgba(17, 18, 23, 0.7);
    --shade: rgba(8, 9, 12, 0.72);
    --pill-bg: #f4f4f6;
    --pill-fg: #0a0b0e;
  }

  :root[data-mode='easy'][data-time='day'] {
    --bg: #eef0f5;
    --surface: #ffffff;
    --surface-light: #f4f5f9;
    --border: rgba(17, 18, 23, 0.12);
    --text: #14151b;
    --muted: #5d6070;
    --glass: rgba(255, 255, 255, 0.75);
    --shade: rgba(238, 240, 245, 0.8);
    --pill-bg: #14151b;
    --pill-fg: #ffffff;
    color-scheme: light;
  }

  html {
    scroll-behavior: smooth;
    scroll-padding-top: 88px;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }


  body {
    min-height: 100dvh;
    background: ${colors.background};
    color: ${colors.text};
    font-family: ${fonts.body};
    font-size: 1rem;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    transition: background-color 0.8s, color 0.8s;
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

  ul,
  ol {
    list-style: none;
  }

  :focus-visible {
    outline: 2px solid ${colors.accent};
    outline-offset: 3px;
  }

  ::selection {
    background: ${colors.accent};
    color: ${colors.onAccent};
  }

  @media (hover: hover) and (pointer: fine) {
    :root:not([data-mode='easy']) * {
      cursor: none !important;
    }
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
