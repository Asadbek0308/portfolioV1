// Work page hover effect for Receipt WX: the card turns into receipt paper with
// an ASCII weather scene on it — a sun in the top-left corner, two layers of
// drifting clouds over it, rain falling from the clouds and splashing on the
// ground. It ticks at the app's own 280 ms frame rate.
import { makeCanvasHover, rgba } from '../../lib/canvasHover'

const PAPER = [232, 226, 212]
const INK = [22, 22, 22]
const SOFT = [74, 70, 63]
const ACC = [180, 35, 24]
const CELL_W = 9
const CELL_H = 15
const TICK = 0.28 // seconds per ASCII frame, as in the app
const FONT = `700 ${CELL_H - 2}px "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace`

// Two frames, so the rays pulse
const SUN = [
  [
    '      |      ',
    '  \\   |   /  ',
    '    .---.    ',
    '-- (     ) --',
    '    \'---\'    ',
    '  /   |   \\  ',
    '      |      ',
  ],
  [
    '      :      ',
    '   .  :  .   ',
    '    .---.    ',
    ' - (     ) - ',
    '    \'---\'    ',
    '   \'  :  \'   ',
    '      :      ',
  ],
]

const CLOUDS = [
  ['   .--.    ', '.-(    ).  ', '(___.__)__)'],
  ['  .--.   ', '.(    ). ', '(__.___) '],
  ['       .--.     ', '    .-(    ).   ', '  .(        )-. ', ' (___.____.____)'],
  ['      .--.        ', '   .-(    )--.    ', ' .(           ).  ', '(___.___.___.___)_)'],
]

const GROUND = ['_', '_', '_', '.', ',', '~', '_', '_']

// Small deterministic hash, so every column keeps its own rhythm
const hash = (n) => {
  const x = Math.sin(n * 127.1) * 43758.5453
  return x - Math.floor(x)
}

// Clouds for a card of `cols` columns: a far layer (higher, faint) and a near one
function makeClouds(cols) {
  const clouds = []
  const span = cols + 20
  const far = Math.max(3, Math.round(cols / 14))
  const near = Math.max(3, Math.round(cols / 16))
  for (let i = 0; i < far; i++) {
    clouds.push({
      shape: CLOUDS[i % 2],
      x: (i / far) * span + hash(i) * 6,
      row: 1 + Math.floor(hash(i + 10) * 4),
      speed: 0.25,
      near: false,
    })
  }
  for (let i = 0; i < near; i++) {
    clouds.push({
      shape: CLOUDS[2 + (i % 2)],
      x: ((i + 0.5) / near) * span + hash(i + 20) * 6,
      row: 5 + Math.floor(hash(i + 30) * 4),
      speed: 0.5,
      near: true,
    })
  }
  return { cols, span, clouds }
}

export default makeCanvasHover({
  fadeIn: 0.14,
  fadeOut: 0.12,
  staticTime: 1.2,
  createState: () => ({ scene: null }),
  render(ctx, s) {
    const a = s.amount
    const cols = Math.ceil(s.width / CELL_W)
    const rows = Math.ceil(s.height / CELL_H)
    if (!s.custom.scene || s.custom.scene.cols !== cols) s.custom.scene = makeClouds(cols)
    const { span, clouds } = s.custom.scene
    const frame = Math.floor(s.time / TICK)

    // Character grid: text + colour per cell
    const chars = Array.from({ length: rows }, () => new Array(cols).fill(' '))
    const colors = Array.from({ length: rows }, () => new Array(cols).fill(null))
    const put = (x, y, ch, color) => {
      if (x < 0 || y < 0 || x >= cols || y >= rows) return
      chars[y][x] = ch
      colors[y][x] = color
    }
    // Draws a shape; inside each line, spaces between the outlines are opaque,
    // so a nearer cloud hides what is behind it
    const stamp = (shape, x0, y0, color) => {
      shape.forEach((line, dy) => {
        const first = line.search(/\S/)
        const last = line.length - 1 - line.split('').reverse().join('').search(/\S/)
        if (first < 0) return
        for (let i = first; i <= last; i++) put(x0 + i, y0 + dy, line[i], color)
      })
    }

    // 1. Sun in the top-left corner
    stamp(SUN[frame % 2], 1, 0, ACC)

    // 2. Clouds drift right and wrap around; the bottom of each column's
    //    lowest cloud is where its rain starts
    const rainTop = new Array(cols).fill(-1)
    for (const cloud of clouds.filter((c) => !c.near).concat(clouds.filter((c) => c.near))) {
      const x0 = Math.round(((cloud.x + frame * cloud.speed) % span) - 20)
      stamp(cloud.shape, x0, cloud.row, cloud.near ? INK : SOFT)
      const bottom = cloud.row + cloud.shape.length - 1
      const width = cloud.shape.at(-1).length
      for (let i = 1; i < width - 1; i++) {
        const x = x0 + i
        if (x >= 0 && x < cols) rainTop[x] = Math.max(rainTop[x], bottom)
      }
    }

    // 3. Rain: drops fall one row per tick and lean left, from under the clouds
    const ground = rows - 1
    for (let x = 0; x < cols; x++) {
      if (rainTop[x] < 0 || hash(x + 50) < 0.3) continue
      const period = 4 + Math.floor(hash(x + 60) * 4)
      const start = Math.floor(hash(x + 70) * period)
      for (let y = rainTop[x] + 1; y < ground; y++) {
        if ((y - frame - start + period * 1000) % period !== 0) continue
        const col = x - Math.floor((y - rainTop[x]) / 3)
        if (col >= 0 && chars[y][col] === ' ') put(col, y, hash(x + y) < 0.15 ? "'" : '/', INK)
      }
    }

    // 4. Ground with puddles and splashes
    for (let x = 0; x < cols; x++) {
      const splash = hash(x * 3 + frame) < 0.08
      put(x, ground, splash ? '~' : GROUND[Math.floor(hash(x + 90) * GROUND.length)], SOFT)
    }

    // Paper with a faint graph-paper grid, like the app background
    ctx.fillStyle = rgba(PAPER, 0.95 * a)
    ctx.fillRect(0, 0, s.width, s.height)
    ctx.strokeStyle = rgba(INK, 0.06 * a)
    ctx.lineWidth = 1
    ctx.beginPath()
    for (let x = 0; x < s.width; x += 14) {
      ctx.moveTo(x + 0.5, 0)
      ctx.lineTo(x + 0.5, s.height)
    }
    for (let y = 0; y < s.height; y += 14) {
      ctx.moveTo(0, y + 0.5)
      ctx.lineTo(s.width, y + 0.5)
    }
    ctx.stroke()

    ctx.font = FONT
    ctx.textBaseline = 'top'
    const offsetY = s.height - rows * CELL_H // keep the ground on the bottom edge
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const ch = chars[y][x]
        if (ch === ' ') continue
        ctx.fillStyle = rgba(colors[y][x], a)
        ctx.fillText(ch, x * CELL_W, offsetY + y * CELL_H)
      }
    }
  },
})
