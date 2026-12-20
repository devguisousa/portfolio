import { useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { Cursor } from './components/Cursor'
import { EasyPage } from './components/EasyPage'
import { Entry } from './components/Entry'
import { Picker } from './components/Picker'
import { PixelCurtain } from './components/PixelCurtain'
import type { CreatureName } from './components/PixelCreature'
import { scenes } from './data/scenes'
import type { SceneId } from './data/scenes'
import { Toolbar } from './components/Toolbar'
import type { Mode } from './components/Toolbar'
import { World } from './components/World'
import { reduceMotion } from './reduceMotion'

function getSavedScene(): SceneId {
  return localStorage.getItem('scene') === 'city' ? 'city' : 'village'
}

export default function App() {
  const [mode, setMode] = useState<Mode | null>(null)
  const [creature, setCreature] = useState<CreatureName | null>(null)
  const [covering, setCovering] = useState(false)
  const [sceneId, setSceneId] = useState<SceneId>(getSavedScene)

  useEffect(() => {
    document.documentElement.dataset.mode = mode ?? 'pixel'
    window.scrollTo(0, 0)
  }, [mode])

  useEffect(() => {
    localStorage.setItem('scene', sceneId)
  }, [sceneId])

  function withCurtain(change: () => void) {
    if (reduceMotion) {
      change()
      return
    }
    setCovering(true)
    setTimeout(() => {
      change()
      setCovering(false)
    }, 520)
  }

  return (
    <MotionConfig reducedMotion="user">
      {mode !== 'easy' && <Cursor />}
      {mode === null && <Entry onPick={(next) => withCurtain(() => setMode(next))} />}
      {mode === 'easy' && <EasyPage />}
      {mode === 'pixel' && (creature ? <World key={sceneId} creature={creature} scene={scenes[sceneId]} /> : <Picker onPick={(name) => withCurtain(() => setCreature(name))} />)}
      <Toolbar
        mode={mode}
        creature={creature}
        sceneId={sceneId}
        onSwitchScene={() => withCurtain(() => setSceneId(sceneId === 'village' ? 'city' : 'village'))}
        onSwitchMode={() => withCurtain(() => setMode(mode === 'pixel' ? 'easy' : 'pixel'))}
        onChangeCreature={() => withCurtain(() => setCreature(null))}
      />
      <PixelCurtain on={covering} />
    </MotionConfig>
  )
}
