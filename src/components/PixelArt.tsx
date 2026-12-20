import type { ReactElement } from 'react'

type PixelArtProps = {
  rows: string[]
  colors: Record<string, string>
  pixel: number
  className?: string
}

export function PixelArt({ rows, colors, pixel, className }: PixelArtProps) {
  const width = rows[0].length
  const height = rows.length
  const rects: ReactElement[] = []

  rows.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const key = row[x]
      let end = x
      while (end < row.length && row[end] === key) {
        end++
      }
      if (colors[key]) {
        rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={end - x} height={1} style={{ fill: colors[key] }} />)
      }
      x = end
    }
  })

  return (
    <svg
      className={className}
      width={width * pixel}
      height={height * pixel}
      viewBox={`0 0 ${width} ${height}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {rects}
    </svg>
  )
}
