import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { getDoor, getLabel } from '../data/places'
import type { Place, PlaceId } from '../data/places'
import type { Scene } from '../data/scenes'
import { useLanguage } from '../languageContext'
import { reduceMotion } from '../reduceMotion'
import { colors, fonts, gameFrame, mobile } from '../theme'
import { Cars } from './Cars'
import { Birds, Fireflies, Halo, Lighting, Sky } from './Atmosphere'
import { Dialog } from './Dialog'
import { Ground } from './Ground'
import { PlaceBuilding } from './PlaceBuilding'
import { PixelCreature } from './PixelCreature'
import type { CreatureName } from './PixelCreature'
import { Scramble } from './Scramble'

const speed = 300
const nearDistance = 80

const moveKeys: Record<string, [number, number]> = {
  arrowleft: [-1, 0],
  a: [-1, 0],
  arrowright: [1, 0],
  d: [1, 0],
  arrowup: [0, -1],
  w: [0, -1],
  arrowdown: [0, 1],
  s: [0, 1],
}

type Target = { x: number; y: number; placeId?: PlaceId }

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value))
}

function follow(target: number, view: number, size: number, margin: number) {
  if (size + margin * 2 <= view) {
    return Math.round((size - view) / 2)
  }
  return Math.round(clamp(target - view / 2, -margin, size + margin - view))
}

function keepInside(point: { x: number; y: number }, world: Scene['world']) {
  return { x: clamp(point.x, 40, world.width - 40), y: clamp(point.y, 80, world.height - 20) }
}

const Stage = styled.div`
  position: fixed;
  inset: 0;
  overflow: hidden;
  touch-action: none;
`

const Stars = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;

  div {
    position: absolute;
    inset: 0;
  }

  div {
    transition: opacity 1s;
  }

  html[data-time='day'] & > div {
    opacity: 0;
  }

  div:nth-of-type(1) {
    background-image: radial-gradient(2px 2px at 20px 30px, #8a8f98 50%, transparent 51%), radial-gradient(2px 2px at 140px 90px, #8a8f98 50%, transparent 51%);
    background-size: 190px 170px;
    background-position: calc(var(--cam-x) * -0.1px + var(--mx) * -10px) calc(var(--cam-y) * -0.1px + var(--my) * -10px);
    opacity: 0.5;
  }

  div:nth-of-type(2) {
    background-image: radial-gradient(3px 3px at 60px 50px, var(--accent) 50%, transparent 51%), radial-gradient(3px 3px at 230px 170px, var(--accent) 50%, transparent 51%);
    background-size: 310px 260px;
    background-position: calc(var(--cam-x) * -0.25px + var(--mx) * -26px) calc(var(--cam-y) * -0.25px + var(--my) * -26px);
    opacity: 0.7;
  }
`

const puff = keyframes`
  from {
    opacity: 0.8;
    scale: 1;
  }
  to {
    opacity: 0;
    scale: 2.2;
    translate: 0 -10px;
  }
`

const Island = styled.div`
  position: absolute;
  left: 0;
  top: 0;
  border: 4px solid ${colors.accent};
  background-color: #1f4a2e;
  background-image: radial-gradient(#2c6339 1.5px, transparent 2px), radial-gradient(#275a34 1.5px, transparent 2px);
  transition: background-color 0.8s;

  &[data-ground='concrete'] {
    background-color: #3a3d45;
    background-image: radial-gradient(#444851 1.5px, transparent 2px), radial-gradient(#40434b 1.5px, transparent 2px);
  }

  html[data-time='day'] &[data-ground='concrete'] {
    background-color: #9ea4ae;
    background-image: radial-gradient(#a9afb9 1.5px, transparent 2px), radial-gradient(#a3a9b3 1.5px, transparent 2px);
  }

  html[data-time='day'] & {
    background-color: #4a9a50;
    background-image: radial-gradient(#5db35f 1.5px, transparent 2px), radial-gradient(#53a858 1.5px, transparent 2px);
  }
  background-size: 32px 32px, 32px 32px;
  background-position: 0 0, 16px 16px;
  box-shadow: 16px 16px 0 rgba(0, 0, 0, 0.55);
  will-change: transform;

  .dust {
    position: absolute;
    z-index: 2000;
    width: 8px;
    height: 8px;
    background: #8a8f98;
    pointer-events: none;
    animation: ${puff} 0.5s steps(4) forwards;
  }
`

const Npc = styled.div`
  position: absolute;
  left: 0;
  top: 0;
  pointer-events: none;

  & > div {
    translate: -50% -100%;
  }

  &[data-left='true'] svg {
    scale: -1 1;
  }
`

const Bubble = styled.p`
  position: absolute;
  left: 50%;
  bottom: calc(100% + 64px);
  translate: -50% 0;
  width: max-content;
  max-width: 220px;
  padding: 8px 12px;
  border: 3px solid ${colors.text};
  background: ${colors.background};
  color: ${colors.text};
  font-size: 0.875rem;
  line-height: 1.35;
  box-shadow: 4px 4px 0 rgba(0, 0, 0, 0.55);

  &::after {
    content: '';
    position: absolute;
    left: 50%;
    top: 100%;
    width: 10px;
    height: 10px;
    margin-left: -5px;
    background: ${colors.text};
  }
`

const Player = styled.div`
  position: absolute;
  left: 0;
  top: 0;
  pointer-events: none;
`

const hop = keyframes`
  50% {
    translate: 0 -10px;
  }
`

const Body = styled.div`
  translate: -50% -100%;

  &[data-moving='true'] > div {
    animation: ${hop} 0.28s steps(2) infinite;
  }

  &[data-left='true'] svg {
    scale: -1 1;
  }
`

const blinkDot = keyframes`
  50% {
    opacity: 0.35;
  }
`

const Hud = styled.header`
  position: fixed;
  left: 16px;
  top: 14px;
  z-index: 20;
  max-width: calc(100% - 96px);
  pointer-events: none;
`

const Title = styled.div`
  display: grid;
  gap: 4px;
  padding: 8px 14px 9px;
  font-family: ${fonts.title};
  text-transform: uppercase;
  color: ${colors.text};
  ${gameFrame}

  strong {
    font-size: 1.125rem;
    font-weight: 400;
    line-height: 1.1;
  }

  small {
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${colors.muted};
    font-size: 0.6875rem;
    line-height: 1.3;
  }

  small::before {
    content: '';
    flex: none;
    width: 8px;
    height: 8px;
    background: #4ade80;
    box-shadow: 0 0 8px #4ade80;
    animation: ${blinkDot} 1.6s steps(2) infinite;
  }

  ${mobile} {
    padding: 6px 10px 7px;

    strong {
      font-size: 0.9375rem;
    }
  }
`

const Dock = styled.footer`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 14px;
  z-index: 20;
  display: grid;
  justify-items: center;
  gap: 10px;
  padding: 0 16px;
  pointer-events: none;
`

const pop = keyframes`
  from {
    scale: 0.8;
  }
`

const Prompt = styled.button`
  pointer-events: auto;
  padding: 10px 18px;
  border: 3px solid #0b0b0d;
  background: ${colors.accent};
  color: ${colors.onAccent};
  font-family: ${fonts.title};
  font-size: 1rem;
  text-transform: uppercase;
  box-shadow: inset 0 0 0 2px color-mix(in srgb, ${colors.onAccent} 35%, transparent), 4px 4px 0 rgba(0, 0, 0, 0.5);
  animation: ${pop} 0.25s steps(3);

  kbd {
    margin-right: 10px;
    padding: 0 8px;
    background: ${colors.onAccent};
    color: ${colors.accent};
    font: inherit;
  }

  @media (hover: none) {
    kbd {
      display: none;
    }
  }
`

const Hint = styled.p`
  padding: 4px 10px;
  color: ${colors.text};
  font-family: ${fonts.title};
  font-size: 0.6875rem;
  text-transform: uppercase;
  ${gameFrame}

  span:last-of-type {
    display: none;
  }

  @media (hover: none) {
    span:first-of-type {
      display: none;
    }

    span:last-of-type {
      display: inline;
    }
  }
`

const Menu = styled.nav`
  display: flex;
  gap: 4px;
  padding: 5px;
  pointer-events: auto;
  max-width: 100%;
  ${gameFrame}

  button {
    position: relative;
    width: 46px;
    height: 46px;
    display: grid;
    place-items: center;
    border: 2px solid transparent;
    color: ${colors.text};
    transition: translate 0.15s;
  }

  ${mobile} {
    gap: 2px;
    padding: 4px;

    button {
      flex: 1 1 0;
      min-width: 0;
      width: auto;
      height: 42px;
    }
  }

  button:hover,
  button:focus-visible {
    border-color: #0b0b0d;
    background: ${colors.surfaceLight};
    translate: 0 -2px;
  }

  button[data-near='true'] {
    border-color: #0b0b0d;
    background: ${colors.accent};
    color: ${colors.onAccent};
  }
`

type WorldProps = {
  creature: CreatureName
  scene: Scene
}

export function World({ creature, scene }: WorldProps) {
  const { world, start, places, npcs } = scene
  const { text } = useLanguage()
  const [openId, setOpenId] = useState<PlaceId | null>(null)
  const [nearId, setNearId] = useState<PlaceId | null>(null)
  const [moving, setMoving] = useState(false)
  const [facingLeft, setFacingLeft] = useState(false)

  const stageRef = useRef<HTMLDivElement>(null)
  const starsRef = useRef<HTMLDivElement>(null)
  const islandRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<HTMLDivElement>(null)
  const position = useRef({ ...start })
  const camera = useRef({ x: 0, y: 0 })
  const keys = useRef(new Set<string>())
  const target = useRef<Target | null>(null)
  const mouse = useRef({ x: 0, y: 0, smoothX: 0, smoothY: 0 })
  const openRef = useRef<PlaceId | null>(null)
  const nearRef = useRef<PlaceId | null>(null)
  const npcRefs = useRef<(HTMLDivElement | null)[]>([])
  const [talking, setTalking] = useState<number | null>(null)
  const visibleNpcs = useMemo(() => npcs.map((npc, phrase) => ({ ...npc, phrase })).filter((npc) => npc.name !== creature), [creature, npcs])

  const openPlace = useCallback((id: PlaceId) => {
    openRef.current = id
    keys.current.clear()
    target.current = null
    setOpenId(id)
    setMoving(false)
  }, [])

  const closePlace = useCallback(() => {
    openRef.current = null
    setOpenId(null)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.world = 'true'
    return () => {
      delete document.documentElement.dataset.world
    }
  }, [])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (openRef.current) {
        return
      }
      const key = event.key.toLowerCase()
      if (key in moveKeys) {
        keys.current.add(key)
        event.preventDefault()
      }
      if (key === 'e' && nearRef.current) {
        openPlace(nearRef.current)
      }
    }

    function handleKeyUp(event: KeyboardEvent) {
      keys.current.delete(event.key.toLowerCase())
    }

    function handlePointerMove(event: globalThis.PointerEvent) {
      mouse.current.x = event.clientX / window.innerWidth - 0.5
      mouse.current.y = event.clientY / window.innerHeight - 0.5
    }

    function clearKeys() {
      keys.current.clear()
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('blur', clearKeys)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('blur', clearKeys)
    }
  }, [openPlace])

  useEffect(() => {
    let frame = 0
    let last = performance.now()
    let isMoving = false
    let isLeft = false
    let lastDust = 0
    let talkingNow: number | null = null

    function tick(now: number) {
      if (!stageRef.current) {
        return
      }
      const delta = Math.min((now - last) / 1000, 0.05)
      last = now
      const step = speed * delta
      let dx = 0
      let dy = 0

      if (!openRef.current) {
        keys.current.forEach((key) => {
          dx += moveKeys[key][0]
          dy += moveKeys[key][1]
        })

        if ((dx || dy) && target.current) {
          target.current = null
        }

        if (!dx && !dy && target.current) {
          const toX = target.current.x - position.current.x
          const toY = target.current.y - position.current.y
          const distance = Math.hypot(toX, toY)
          if (distance <= step) {
            position.current = { x: target.current.x, y: target.current.y }
            const arrived = target.current.placeId
            target.current = null
            if (arrived) {
              openPlace(arrived)
            }
          } else {
            dx = toX / distance
            dy = toY / distance
          }
        }

        const length = Math.hypot(dx, dy)
        if (length > 0) {
          position.current = keepInside(
            {
              x: position.current.x + (dx / length) * step,
              y: position.current.y + (dy / length) * step,
            },
            world,
          )
        }
      }

      const nowMoving = dx !== 0 || dy !== 0
      if (nowMoving !== isMoving) {
        isMoving = nowMoving
        setMoving(nowMoving)
      }
      if (dx !== 0 && dx < 0 !== isLeft) {
        isLeft = dx < 0
        setFacingLeft(isLeft)
      }

      const { x, y } = position.current
      const near = places.find((place) => {
        const door = getDoor(place)
        return Math.hypot(door.x - x, door.y - y) < nearDistance
      })
      const nearId = near ? near.id : null
      if (nearId !== nearRef.current) {
        nearRef.current = nearId
        setNearId(nearId)
      }

      let closest: number | null = null
      visibleNpcs.forEach((npc, index) => {
        const element = npcRefs.current[index]
        if (!element) {
          return
        }
        const wave = (now / 1000) * npc.speed + index
        const offset = Math.sin(wave) * npc.range
        const npcX = npc.vertical ? npc.x : npc.x + offset
        const npcY = npc.vertical ? npc.y + offset : npc.y
        element.style.transform = `translate3d(${Math.round(npcX)}px, ${Math.round(npcY)}px, 0)`
        element.style.zIndex = String(Math.round(npcY))
        element.dataset.left = String(!npc.vertical && Math.cos(wave) < 0)
        if (Math.hypot(npcX - x, npcY - y) < 90) {
          closest = index
        }
      })
      if (closest !== talkingNow) {
        talkingNow = closest
        setTalking(closest)
      }

      if (nowMoving && !reduceMotion && now - lastDust > 110) {
        lastDust = now
        const dust = document.createElement('span')
        dust.className = 'dust'
        dust.style.left = `${x - 4 + (Math.random() * 16 - 8)}px`
        dust.style.top = `${y - 8}px`
        dust.addEventListener('animationend', () => dust.remove())
        islandRef.current!.appendChild(dust)
      }

      const stage = stageRef.current!
      const camX = follow(x, stage.clientWidth, world.width, world.margin)
      const camY = follow(y, stage.clientHeight, world.height, world.margin)
      camera.current = { x: camX, y: camY }

      if (!reduceMotion) {
        mouse.current.smoothX += (mouse.current.x - mouse.current.smoothX) * 0.06
        mouse.current.smoothY += (mouse.current.y - mouse.current.smoothY) * 0.06
      }

      islandRef.current!.style.transform = `translate3d(${-camX}px, ${-camY}px, 0)`
      playerRef.current!.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`
      playerRef.current!.style.zIndex = String(Math.round(y))
      starsRef.current!.style.setProperty('--cam-x', String(camX))
      starsRef.current!.style.setProperty('--cam-y', String(camY))
      starsRef.current!.style.setProperty('--mx', String(mouse.current.smoothX))
      starsRef.current!.style.setProperty('--my', String(mouse.current.smoothY))

      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [openPlace, visibleNpcs, world, places])

  function walkTo(event: PointerEvent<HTMLDivElement>) {
    if (openRef.current) {
      return
    }
    const rect = stageRef.current!.getBoundingClientRect()
    target.current = keepInside(
      {
        x: event.clientX - rect.left + camera.current.x,
        y: event.clientY - rect.top + camera.current.y,
      },
      world,
    )
  }

  function walkToPlace(place: Place) {
    target.current = { ...getDoor(place), placeId: place.id }
  }

  function jumpToPlace(place: Place) {
    position.current = getDoor(place)
    openPlace(place.id)
  }

  return (
    <>
      <Stage ref={stageRef} onPointerDown={walkTo}>
        <Stars ref={starsRef} aria-hidden="true">
          <Sky />
          <div />
          <div />
        </Stars>
        <Island ref={islandRef} data-ground={scene.ground} style={{ width: world.width, height: world.height }}>
          <Ground scene={scene} />
          <Cars vehicles={scene.vehicles} />
          {visibleNpcs.map((npc, index) => (
            <Npc
              key={npc.name}
              ref={(element) => {
                npcRefs.current[index] = element
              }}
            >
              <div>
                <PixelCreature name={npc.name} pixel={3} delay={index * 0.5} />
              </div>
              {talking === index && <Bubble>{text.game.npcs[npc.phrase]}</Bubble>}
            </Npc>
          ))}
          {places.map((place) => (
            <PlaceBuilding key={place.id} place={place} near={nearId === place.id} label={getLabel(place.id, text)} onWalk={walkToPlace} />
          ))}
          {scene.id === 'village' && <Fireflies width={world.width} height={world.height} />}
          {scene.id === 'village' && <Birds width={world.width} />}
          <Player ref={playerRef}>
            <Halo />
            <Body data-moving={moving} data-left={facingLeft}>
              <div>
                <PixelCreature name={creature} pixel={3} />
              </div>
            </Body>
          </Player>
        </Island>
        <Lighting />
      </Stage>

      <Hud>
        <Title>
          <strong>
            <Scramble text="Guilherme Sousa" />
          </strong>
          <small>{text.hero.badge}</small>
        </Title>
      </Hud>

      <Dock>
        {nearId && !openId ? (
          <Prompt type="button" onClick={() => openPlace(nearId)}>
            <kbd>E</kbd>
            {text.game.open} · {getLabel(nearId, text)}
          </Prompt>
        ) : (
          <Hint>
            <span>{text.game.controls}</span>
            <span>{text.game.touchControls}</span>
          </Hint>
        )}
        <Menu aria-label={text.game.places}>
          {places.map((place) => (
            <button
              key={place.id}
              type="button"
              data-near={nearId === place.id}
              onClick={() => jumpToPlace(place)}
              aria-label={getLabel(place.id, text)}
              title={getLabel(place.id, text)}
            >
              <place.icon size={22} />
            </button>
          ))}
        </Menu>
      </Dock>

      {openId && <Dialog placeId={openId} onClose={closePlace} />}
    </>
  )
}
