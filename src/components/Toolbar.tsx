import { useEffect, useRef, useState } from 'react'
import styled from '@emotion/styled'
import { BookOpen, Building2, Gamepad2, Moon, Palette, RotateCcw, Sun, Trees } from 'lucide-react'
import { useLanguage } from '../languageContext'
import type { SceneId } from '../data/scenes'
import { accentPresets, colors, defaultAccent, fonts } from '../theme'
import { useTheme } from '../themeContext'
import { PixelCreature } from './PixelCreature'
import type { CreatureName } from './PixelCreature'

export type Mode = 'pixel' | 'easy'

const Bar = styled.div`
  position: fixed;
  top: 14px;
  right: 16px;
  z-index: 40;
  display: flex;
  gap: 8px;
`

const Button = styled.button`
  min-width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  padding: 0 10px;
  border: 2px solid var(--control-border);
  border-radius: var(--radius);
  background: ${colors.surface};
  font-family: ${fonts.title};
  text-transform: uppercase;

  &:hover,
  &:focus-visible,
  &[aria-expanded='true'] {
    border-color: ${colors.accent};
    background: ${colors.accent};
    color: ${colors.onAccent};
  }
`

const Popover = styled.div`
  position: absolute;
  top: 54px;
  right: 0;
  width: 232px;
  display: grid;
  gap: 12px;
  padding: 14px;
  border: 2px solid ${colors.accent};
  background: ${colors.surface};
  box-shadow: 6px 6px 0 rgba(0, 0, 0, 0.55);
`

const Title = styled.p`
  font-family: ${fonts.title};
  font-size: 0.875rem;
  text-transform: uppercase;
`

const Swatches = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
`

const Swatch = styled.button`
  height: 40px;
  border: 2px solid ${colors.border};

  &[aria-pressed='true'] {
    border-color: ${colors.text};
    outline: 2px solid ${colors.text};
    outline-offset: 2px;
  }
`

const CustomRow = styled.label`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 0.875rem;

  input {
    width: 64px;
    height: 36px;
    padding: 0;
    border: 2px solid ${colors.border};
    background: none;
  }
`

const ResetButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  justify-self: start;
  color: ${colors.muted};
  font-size: 0.875rem;

  &:hover,
  &:focus-visible {
    color: ${colors.text};
  }
`

type ToolbarProps = {
  mode: Mode | null
  creature: CreatureName | null
  sceneId: SceneId
  onSwitchScene: () => void
  onSwitchMode: () => void
  onChangeCreature: () => void
}

export function Toolbar({ mode, creature, sceneId, onSwitchScene, onSwitchMode, onChangeCreature }: ToolbarProps) {
  const { text, language, toggleLanguage } = useLanguage()
  const { accent, setAccent, time, toggleTime } = useTheme()
  const [open, setOpen] = useState(false)
  const barRef = useRef<HTMLDivElement>(null)
  const [draft, setDraft] = useState<string | null>(null)
  const pending = useRef<string | null>(null)
  const scheduled = useRef(0)

  function chooseColor(color: string) {
    setDraft(null)
    setAccent(color)
  }

  function pickColor(color: string) {
    setDraft(color)
    pending.current = color
    if (scheduled.current) {
      return
    }
    scheduled.current = window.setTimeout(() => {
      scheduled.current = 0
      setAccent(pending.current!)
    }, 120)
  }

  useEffect(() => {
    if (!open) {
      return
    }

    function handlePointerDown(event: PointerEvent) {
      if (!barRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('keydown', handleKey)
    }
  }, [open])

  return (
    <Bar ref={barRef}>
      {mode === 'pixel' && creature && (
        <Button type="button" onClick={onChangeCreature} aria-label={text.game.change} title={text.game.change}>
          <PixelCreature name={creature} pixel={2} />
        </Button>
      )}
      {mode === 'pixel' && creature && (
        <Button
          type="button"
          onClick={onSwitchScene}
          aria-label={sceneId === 'village' ? text.ui.toCity : text.ui.toVillage}
          title={sceneId === 'village' ? text.ui.toCity : text.ui.toVillage}
        >
          {sceneId === 'village' ? <Building2 size={20} /> : <Trees size={20} />}
        </Button>
      )}
      {mode && (
        <Button
          type="button"
          onClick={onSwitchMode}
          aria-label={mode === 'pixel' ? text.ui.easyMode : text.ui.pixelMode}
          title={mode === 'pixel' ? text.ui.easyMode : text.ui.pixelMode}
        >
          {mode === 'pixel' ? <BookOpen size={20} /> : <Gamepad2 size={20} />}
        </Button>
      )}
      {mode && (
        <Button type="button" onClick={toggleTime} aria-label={time === 'night' ? text.easy.day : text.easy.night} title={time === 'night' ? text.easy.day : text.easy.night}>
          {time === 'night' ? <Sun size={20} /> : <Moon size={20} />}
        </Button>
      )}
      <Button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={text.ui.color} title={text.ui.color}>
        <Palette size={20} />
      </Button>
      <Button type="button" onClick={toggleLanguage} aria-label={text.nav.language} title={text.nav.language}>
        {language === 'pt' ? 'EN' : 'PT'}
      </Button>
      {open && (
        <Popover>
          <Title>{text.ui.color}</Title>
          <Swatches>
            {accentPresets.map((color) => (
              <Swatch key={color} type="button" style={{ background: color }} aria-label={color} aria-pressed={accent === color} onClick={() => chooseColor(color)} />
            ))}
          </Swatches>
          <CustomRow>
            {text.ui.customColor}
            <input type="color" value={draft ?? accent} onChange={(event) => pickColor(event.target.value)} />
          </CustomRow>
          <ResetButton type="button" onClick={() => chooseColor(defaultAccent)}>
            <RotateCcw size={16} />
            {text.ui.resetColor}
          </ResetButton>
        </Popover>
      )}
    </Bar>
  )
}
