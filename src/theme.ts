export const colors = {
  background: 'var(--bg)',
  surface: 'var(--surface)',
  surfaceLight: 'var(--surface-light)',
  border: 'var(--border)',
  accent: 'var(--accent)',
  onAccent: 'var(--on-accent)',
  text: 'var(--text)',
  muted: 'var(--muted)',
}

export const fonts = {
  title: 'var(--font-title)',
  body: 'var(--font-body)',
}

export const mobile = '@media (max-width: 820px)'

export const pixelBox = `
  border: 4px solid ${colors.accent};
  box-shadow: 8px 8px 0 rgba(0, 0, 0, 0.55);
`

export const defaultAccent = '#8b5cf6'

export const accentPresets = ['#8b5cf6', '#ffffff', '#3ba3ff', '#22d3ee', '#4ade80', '#facc15', '#ff6b35', '#ff3d9a']

export function getOnAccent(hex: string) {
  const red = parseInt(hex.slice(1, 3), 16)
  const green = parseInt(hex.slice(3, 5), 16)
  const blue = parseInt(hex.slice(5, 7), 16)
  const brightness = (red * 299 + green * 587 + blue * 114) / 1000
  return brightness > 150 ? '#111214' : '#ffffff'
}
