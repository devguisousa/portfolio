import { useEffect, useState } from 'react'
import { reduceMotion } from '../reduceMotion'

const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*<>/'

export function Scramble({ text }: { text: string }) {
  const [shown, setShown] = useState(text)
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (reduceMotion) {
      return
    }

    let step = 0
    const timer = setInterval(() => {
      setShown(
        text
          .split('')
          .map((letter, index) => (letter === ' ' || index < step ? letter : letters[Math.floor(Math.random() * letters.length)]))
          .join(''),
      )
      step += 0.5
      if (step > text.length) {
        clearInterval(timer)
        setShown(text)
      }
    }, 40)

    return () => clearInterval(timer)
  }, [text, run])

  return (
    <span onMouseEnter={() => setRun(run + 1)} aria-label={text}>
      {reduceMotion ? text : shown}
    </span>
  )
}
