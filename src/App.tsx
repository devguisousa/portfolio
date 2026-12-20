import { useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { Cursor } from './components/Cursor'
import { EasyPage } from './components/EasyPage'
import { Entry } from './components/Entry'
import { Picker } from './components/Picker'
import { PixelCurtain } from './components/PixelCurtain'
import { ScenePicker } from './components/ScenePicker'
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
  const [sceneChosen, setSceneChosen] = useState(false)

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

  function pickScene(id: SceneId) {
    withCurtain(() => {
      setSceneId(id)
      setSceneChosen(true)
    })
  }

  return (
    <MotionConfig reducedMotion="user">
      {mode !== 'easy' && <Cursor />}
      {mode === null && <Entry onPick={(next) => withCurtain(() => setMode(next))} />}
      {mode === 'easy' && <EasyPage />}
      {mode === 'pixel' && !creature && <Picker onPick={(name) => withCurtain(() => setCreature(name))} />}
      {mode === 'pixel' && creature && !sceneChosen && <ScenePicker creature={creature} initial={sceneId} onPick={pickScene} />}
      {mode === 'pixel' && creature && sceneChosen && <World key={sceneId} creature={creature} scene={scenes[sceneId]} />}
      <Toolbar
        mode={mode}
        creature={sceneChosen ? creature : null}
        sceneId={sceneId}
        onSwitchScene={() => withCurtain(() => setSceneId(sceneId === 'village' ? 'city' : 'village'))}
        onSwitchMode={() => withCurtain(() => setMode(mode === 'pixel' ? 'easy' : 'pixel'))}
        onChangeCreature={() =>
          withCurtain(() => {
            setCreature(null)
            setSceneChosen(false)
          })
        }
      />
      <PixelCurtain on={covering} />
    </MotionConfig>
  )
}
