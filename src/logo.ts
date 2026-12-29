/**
 * Draws the logo as ASCII art. Its shapes are described in the coordinates of the
 * 500x500 logo image, and each character is picked from its distance to their edges.
 */
type Point = readonly [x: number, y: number]

const SIZE = 500
const COLUMNS = 76
const ROWS = 38 // A character is twice as tall as it is wide, see .logo in App.css
const CELL_WIDTH = SIZE / COLUMNS
const CELL_HEIGHT = SIZE / ROWS

/** From the lightest to the densest */
const RAMP = ' ·~ox+=*%$@'

const DOT = { x: 114, y: 148, radius: 40 }
const COMMA: Point[] = [
  [84, 315], [149, 315], [152, 320], [139, 370], [112, 430], [62, 430],
]
const X: Point[] = [
  [190, 113], [270, 113], [318, 195], [367, 113], [447, 113], [363, 238],
  [451, 369], [372, 369], [318, 281], [264, 369], [185, 369], [271, 238],
]

const CORNER_RADIUS = 90
const RING_INSET = 13
const RING_HALF_WIDTH = 13

/** Animation loop: ";" is pressed, then "x", like the shortcut they form */
const LOOP_SECONDS = 4
const SEMICOLON_PRESS = 1.2
const X_PRESS = 1.6
const PRESS_SECONDS = 0.45
const PRESS_DEPTH = 16

const clamp = (value: number) => Math.min(1, Math.max(0, value))

const shade = (density: number) =>
  RAMP[Math.round(clamp(density) * (RAMP.length - 1))]

/** Distance to the edge of a polygon, positive inside */
function polygonDistance(x: number, y: number, points: Point[]): number {
  let distance = Infinity
  let inside = false
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [ax, ay] = points[i]
    const [bx, by] = points[j]
    const dx = bx - ax
    const dy = by - ay
    const t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))
    distance = Math.min(distance, Math.hypot(x - ax - t * dx, y - ay - t * dy))
    if (ay > y !== by > y && x < (dx * (y - ay)) / dy + ax) inside = !inside
  }
  return inside ? distance : -distance
}

/** Distance to the edge of the rounded square, positive inside */
function tileDistance(x: number, y: number): number {
  const half = SIZE / 2 - RING_INSET
  const qx = Math.abs(x - SIZE / 2) - half + CORNER_RADIUS
  const qy = Math.abs(y - SIZE / 2) - half + CORNER_RADIUS
  return (
    CORNER_RADIUS -
    Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) -
    Math.min(Math.max(qx, qy), 0)
  )
}

function pressOffset(time: number, start: number): number {
  const progress = ((time % LOOP_SECONDS) - start) / PRESS_SECONDS
  return progress > 0 && progress < 1
    ? PRESS_DEPTH * Math.sin(progress * Math.PI)
    : 0
}

function draw(character: (x: number, y: number) => string): string {
  const lines: string[] = []
  for (let row = 0; row < ROWS; row++) {
    let line = ''
    for (let column = 0; column < COLUMNS; column++) {
      line += character((column + 0.5) * CELL_WIDTH, (row + 0.5) * CELL_HEIGHT)
    }
    lines.push(line)
  }
  return lines.join('\n')
}

/** The ";x" characters: "$" inside a rim of "@", fading out at the edges */
export function drawGlyphs(time: number): string {
  const float = 5 * Math.sin((time * 2 * Math.PI) / LOOP_SECONDS)
  const semicolonOffset = float + pressOffset(time, SEMICOLON_PRESS)
  const xOffset = float + pressOffset(time, X_PRESS)

  return draw((x, y) => {
    const semicolonY = y - semicolonOffset
    const distance = Math.max(
      DOT.radius - Math.hypot(x - DOT.x, semicolonY - DOT.y),
      polygonDistance(x, semicolonY, COMMA),
      polygonDistance(x, y - xOffset, X),
    )
    return distance > 13 ? '$' : shade((distance + 5) / 10)
  })
}

/** The outline of the tile, with waves of denser characters running along it */
export function drawRing(time: number): string {
  return draw((x, y) => {
    const strength = 1 - Math.abs(tileDistance(x, y)) / RING_HALF_WIDTH
    if (strength <= 0) return ' '
    const angle = Math.atan2(y - SIZE / 2, x - SIZE / 2)
    const wave = Math.sin(angle * 4 - (time * 2 * Math.PI) / LOOP_SECONDS)
    return shade(0.3 + 0.35 * strength + 0.15 * wave)
  })
}
