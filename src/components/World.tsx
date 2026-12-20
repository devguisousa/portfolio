import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'
import { getDoor, getGuardian, getLabel } from '../data/places'
import type { Place, PlaceId } from '../data/places'
import type { Scene } from '../data/scenes'
import { useLanguage } from '../languageContext'
import { reduceMotion } from '../reduceMotion'
import { colors, fonts, mobile } from '../theme'
import { buildings, marker, nature, spriteColors } from '../data/sprites'
import { Dialog } from './Dialog'
import { PixelArt } from './PixelArt'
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

const Road = styled.div`
  position: absolute;
  z-index: 0;
  background-color: #8a6d4b;
  background-image: radial-gradient(#9c7e59 1.5px, transparent 2px);
  background-size: 12px 12px;
  box-shadow: inset 0 0 0 3px #745a3d;
`

const shimmer = keyframes`
  50% {
    opacity: 0.15;
  }
`

const Pond = styled.div`
  position: absolute;
  z-index: 1;
  background: #2f7fd1;
  clip-path: polygon(16px 0, calc(100% - 16px) 0, calc(100% - 16px) 8px, calc(100% - 8px) 8px, calc(100% - 8px) 16px, 100% 16px, 100% calc(100% - 16px), calc(100% - 8px) calc(100% - 16px), calc(100% - 8px) calc(100% - 8px), calc(100% - 16px) calc(100% - 8px), calc(100% - 16px) 100%, 16px 100%, 16px calc(100% - 8px), 8px calc(100% - 8px), 8px calc(100% - 16px), 0 calc(100% - 16px), 0 16px, 8px 16px, 8px 8px, 16px 8px);

  span {
    position: absolute;
    height: 4px;
    background: #9fd3ff;
    animation: ${shimmer} 2s steps(2) infinite;
  }
`

const Scenery = styled.div`
  position: absolute;
  translate: -50% -100%;
  pointer-events: none;
`

const nearPulse = keyframes`
  50% {
    translate: 0 -6px;
  }
`

const Building = styled.button`
  position: absolute;
  width: 120px;
  height: 108px;
  transition: filter 0.2s, translate 0.2s;
  filter: drop-shadow(6px 6px 0 rgba(0, 0, 0, 0.5));

  svg {
    display: block;
  }

  &:hover,
  &:focus-visible {
    translate: 0 -3px;
    filter: drop-shadow(6px 6px 0 rgba(0, 0, 0, 0.5)) brightness(1.15);
  }

  &[data-near='true'] {
    filter: drop-shadow(0 0 18px color-mix(in srgb, var(--accent) 80%, transparent)) brightness(1.15);
  }
`

const Sign = styled.span`
  position: absolute;
  left: 50%;
  translate: -50% 0;
  display: grid;
  place-items: center;
`

const Guardian = styled.span`
  position: absolute;
  left: 50%;
  bottom: calc(100% - 4px);
  translate: -50% 0;
`

const Marker = styled.span`
  position: absolute;
  left: 50%;
  bottom: calc(100% + 34px);
  translate: -50% 0;
  animation: ${nearPulse} 0.6s steps(2) infinite;
`

const Label = styled.span`
  position: absolute;
  left: 50%;
  top: calc(100% + 14px);
  translate: -50% 0;
  white-space: nowrap;
  font-family: ${fonts.title};
  font-size: 1rem;
  text-transform: uppercase;
  color: ${colors.text};
  text-shadow: 2px 2px 0 ${colors.background};
  pointer-events: none;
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

const Vignette = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(ellipse at center, transparent 55%, rgba(0, 0, 0, 0.55));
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

const Hud = styled.header`
  position: fixed;
  left: 16px;
  top: 14px;
  z-index: 20;
  pointer-events: none;

  ${mobile} {
    top: 70px;
  }
`

const Title = styled.div`
  display: grid;
  gap: 2px;
  font-family: ${fonts.title};
  text-transform: uppercase;
  text-shadow: 2px 2px 0 ${colors.background};

  strong {
    font-size: 1.25rem;
    font-weight: 400;
  }

  small {
    max-width: 280px;
    color: ${colors.muted};
    font-size: 0.75rem;
  }

  ${mobile} {
    small {
      max-width: 240px;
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

const Prompt = styled.button`
  pointer-events: auto;
  padding: 10px 18px;
  border: 4px solid ${colors.accent};
  background: ${colors.accent};
  color: ${colors.onAccent};
  font-family: ${fonts.title};
  font-size: 1rem;
  text-transform: uppercase;
  box-shadow: 6px 6px 0 rgba(0, 0, 0, 0.55);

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
  color: ${colors.muted};
  font-family: ${fonts.title};
  font-size: 0.75rem;
  text-transform: uppercase;
  text-shadow: 2px 2px 0 ${colors.background};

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
  gap: 6px;
  padding: 6px;
  border: 2px solid ${colors.border};
  background: ${colors.surface};
  pointer-events: auto;
  max-width: 100%;

  button {
    width: 44px;
    height: 44px;
    display: grid;
    place-items: center;
    border: 2px solid transparent;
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
  button:focus-visible,
  button[data-near='true'] {
    border-color: ${colors.accent};
    background: ${colors.surfaceLight};
  }
`

type WorldProps = {
  creature: CreatureName
  scene: Scene
}

export function World({ creature, scene }: WorldProps) {
  const { world, start, places, roads, pond, scenery, npcs } = scene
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
        const npcX = npc.x + Math.sin(wave) * npc.range
        element.style.transform = `translate3d(${Math.round(npcX)}px, ${npc.y}px, 0)`
        element.style.zIndex = String(npc.y)
        element.dataset.left = String(Math.cos(wave) < 0)
        if (Math.hypot(npcX - x, npc.y - y) < 90) {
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
      const camX = Math.round(clamp(x - stage.clientWidth / 2, -world.margin, world.width + world.margin - stage.clientWidth))
      const camY = Math.round(clamp(y - stage.clientHeight / 2, -world.margin, world.height + world.margin - stage.clientHeight))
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
          <div />
          <div />
        </Stars>
        <Island ref={islandRef} style={{ width: world.width, height: world.height }}>
          {roads.map((road, index) => (
            <Road key={index} style={{ left: road.x, top: road.y, width: road.width, height: road.height }} />
          ))}
          {pond && (
            <Pond style={{ left: pond.x, top: pond.y, width: pond.width, height: pond.height }}>
              <span style={{ left: 40, top: 34, width: 48 }} />
              <span style={{ left: 120, top: 70, width: 64, animationDelay: '0.7s' }} />
              <span style={{ left: 60, top: 100, width: 32, animationDelay: '1.3s' }} />
            </Pond>
          )}
          {scenery.map((item, index) => (
            <Scenery key={index} style={{ left: item.x, top: item.y, zIndex: item.y }}>
              <PixelArt rows={nature[item.type]} colors={spriteColors} pixel={item.type === 'tree' ? 6 : 4} />
            </Scenery>
          ))}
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
          {places.map((place) => {
            const guardian = getGuardian(place.id)
            const building = buildings[place.building]
            return (
              <Building
                key={place.id}
                type="button"
                data-near={nearId === place.id}
                data-cursor
                style={{ left: place.x - 60, top: place.y - 108, zIndex: place.y }}
                onClick={() => walkToPlace(place)}
                aria-label={getLabel(place.id, text)}
              >
                <PixelArt rows={building.rows} colors={{ ...spriteColors, r: `oklch(from var(--accent) l c calc(h + ${place.hue}))` }} pixel={6} />
                <Sign style={{ top: building.signTop, color: building.signColor }}>
                  <place.icon size={16} strokeWidth={2.5} />
                </Sign>
                {guardian && (
                  <Guardian>
                    <PixelCreature name={guardian} pixel={3} />
                  </Guardian>
                )}
                {nearId === place.id && (
                  <Marker>
                    <PixelArt rows={marker} colors={spriteColors} pixel={4} />
                  </Marker>
                )}
                <Label>{getLabel(place.id, text)}</Label>
              </Building>
            )
          })}
          <Player ref={playerRef}>
            <Body data-moving={moving} data-left={facingLeft}>
              <div>
                <PixelCreature name={creature} pixel={3} />
              </div>
            </Body>
          </Player>
        </Island>
        <Vignette />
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
