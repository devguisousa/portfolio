import { reduceMotion } from './reduceMotion'

const confettiColors = ['var(--accent)', '#f472b6', '#22d3ee', '#facc15', '#4ade80']

function spawn(origin: HTMLElement, count: number, make: (piece: HTMLSpanElement, index: number) => Keyframe[]) {
  if (reduceMotion) {
    return
  }
  const rect = origin.getBoundingClientRect()
  for (let index = 0; index < count; index++) {
    const piece = document.createElement('span')
    piece.style.position = 'fixed'
    piece.style.left = `${rect.left + rect.width / 2}px`
    piece.style.top = `${rect.top + rect.height / 3}px`
    piece.style.zIndex = '90'
    piece.style.pointerEvents = 'none'
    document.body.appendChild(piece)
    const animation = piece.animate(make(piece, index), { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'forwards' })
    animation.onfinish = () => piece.remove()
  }
}

export function confetti(origin: HTMLElement) {
  spawn(origin, 26, (piece, index) => {
    piece.style.width = '7px'
    piece.style.height = '7px'
    piece.style.background = confettiColors[index % confettiColors.length]
    const angle = -Math.PI * Math.random()
    const distance = 60 + Math.random() * 90
    return [
      { transform: 'translate(0, 0)', opacity: 1 },
      { transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance + 90}px) rotate(${Math.random() * 360}deg)`, opacity: 0 },
    ]
  })
}

export function hearts(origin: HTMLElement) {
  spawn(origin, 4, (piece, index) => {
    piece.textContent = '♥'
    piece.style.color = '#f472b6'
    piece.style.fontSize = '20px'
    const side = (index - 1.5) * 18
    return [
      { transform: `translate(${side}px, 0) scale(0.6)`, opacity: 1 },
      { transform: `translate(${side * 1.6}px, -70px) scale(1.3)`, opacity: 0 },
    ]
  })
}
