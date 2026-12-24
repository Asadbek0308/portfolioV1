// Work page hover effect for The Paper Hollow: the card goes dark and a small paper town folds
// up out of the ground like a pop-up book. The pointer carries the lantern: paper near it glows,
// the rest stays in the dark, and everything throws its shadow away from it. When the pointer
// leaves, the town folds flat again.
import { makeCanvasHover, rgba, clamp01, easeOutBack } from '../../lib/canvasHover'

const INK = [22, 12, 7]
const NIGHT = [8, 5, 3]
const PAPER = [250, 240, 224] // the light below turns it into the game's tan and brown
const GROUND = [240, 226, 206]
const HORIZON = 0.55 // fraction of the card height

const hash = (n) => {
  const x = Math.sin(n * 127.1) * 43758.5453
  return x - Math.floor(x)
}

// Outlines are one unit wide and stand on y = 0; up is negative.
const bumps = (cx, cy, r, n, depth) =>
  Array.from({ length: n * 2 }, (_, i) => {
    const angle = (i / (n * 2)) * Math.PI * 2
    const radius = r * (i % 2 ? 1 - depth : 1)
    return [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius]
  })

const OUTLINES = {
  house: [[-0.5, 0], [-0.5, -0.92], [-0.6, -0.88], [0, -1.46], [0.14, -1.32], [0.14, -1.56], [0.3, -1.56], [0.3, -1.17], [0.6, -0.88], [0.5, -0.92], [0.5, 0]],
  shop: [[-0.5, 0], [-0.5, -0.86], [-0.6, -0.84], [-0.42, -1.26], [-0.3, -1.26], [-0.3, -1.42], [-0.14, -1.42], [-0.14, -1.26], [0.42, -1.26], [0.6, -0.84], [0.5, -0.86], [0.5, 0]],
  tower: [[-0.4, 0], [-0.36, -1.9], [-0.48, -1.94], [0, -2.6], [0.48, -1.94], [0.36, -1.9], [0.4, 0]],
  tree: [[-0.07, 0], [-0.05, -0.75], ...bumps(0, -1.2, 0.5, 13, 0.12).slice(8).concat(bumps(0, -1.2, 0.5, 13, 0.12).slice(0, 5)), [0.05, -0.75], [0.07, 0]],
  lamp: [[-0.1, 0], [-0.1, -0.1], [-0.035, -0.1], [-0.03, -1.7], [-0.1, -1.76], [-0.17, -2.08], [-0.24, -2.08], [0, -2.34], [0.24, -2.08], [0.17, -2.08], [0.1, -1.76], [0.03, -1.7], [0.035, -0.1], [0.1, -0.1], [0.1, 0]],
}

// kind, x (fraction of the width), depth (0 far, 1 near), size (fraction of the width)
const TOWN = [
  ['shop', 0.1, 0, 0.2], ['house', 0.32, 0, 0.17], ['shop', 0.72, 0, 0.2], ['house', 0.93, 0, 0.18],
  ['tower', 0.52, 0.2, 0.2],
  ['house', 0.2, 0.42, 0.27], ['shop', 0.82, 0.45, 0.29],
  ['tree', 0.5, 0.62, 0.2],
  ['lamp', 0.68, 0.86, 0.26], ['tree', 0.1, 0.96, 0.32],
].map(([kind, x, depth, size], i) => ({ kind, x, depth, size, delay: 0.08 + i * 0.07 }))

const STARS = [[0.12, 0.16, 0.035], [0.3, 0.09, 0.026], [0.46, 0.2, 0.03], [0.62, 0.1, 0.024], [0.93, 0.24, 0.028]]

function trace(ctx, points) {
  ctx.beginPath()
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
  ctx.closePath()
}

function line(ctx, ...points) {
  ctx.beginPath()
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
  ctx.stroke()
}

// A window: black glass with paper bars
function glass(ctx, x, y, w, h, paper) {
  ctx.fillStyle = rgba(INK, 1)
  ctx.fillRect(x - w / 2, y - h / 2, w, h)
  ctx.fillStyle = rgba(paper, 1)
  ctx.fillRect(x - 0.012, y - h / 2, 0.024, h)
  ctx.fillRect(x - w / 2, y - 0.012, w, 0.024)
}

const DETAILS = {
  house(ctx, paper) {
    line(ctx, [-0.5, -0.92], [0.5, -0.92])
    for (let i = -4; i <= 4; i++) line(ctx, [i * 0.1, -0.96], [i * 0.07, -1.04 - hash(i + 9) * 0.08])
    glass(ctx, -0.27, -0.68, 0.2, 0.24, paper)
    glass(ctx, 0.27, -0.68, 0.2, 0.24, paper)
    glass(ctx, 0.27, -0.26, 0.22, 0.24, paper)
    line(ctx, [-0.34, 0], [-0.34, -0.42], [-0.1, -0.42], [-0.1, 0])
  },
  shop(ctx, paper) {
    line(ctx, [-0.5, -0.86], [0.5, -0.86])
    for (let i = -3; i <= 3; i++) line(ctx, [i * 0.13, -0.88], [i * 0.115, -1.2])
    glass(ctx, -0.22, -0.66, 0.2, 0.2, paper)
    glass(ctx, 0.22, -0.66, 0.2, 0.2, paper)
    line(ctx, [-0.42, -0.44], [-0.32, -0.36], [-0.22, -0.44], [-0.12, -0.36], [-0.02, -0.44], [0.08, -0.36])
    glass(ctx, -0.18, -0.2, 0.42, 0.22, paper)
    line(ctx, [0.18, 0], [0.18, -0.42], [0.4, -0.42], [0.4, 0])
  },
  tower(ctx) {
    line(ctx, [-0.36, -1.9], [0.36, -1.9])
    line(ctx, [-0.38, -1.2], [0.38, -1.2])
    ctx.beginPath()
    ctx.arc(0, -1.55, 0.2, 0, Math.PI * 2)
    ctx.stroke()
    line(ctx, [0, -1.67], [0, -1.55], [0.09, -1.5])
    ctx.fillStyle = rgba(INK, 1)
    ctx.beginPath()
    ctx.arc(0, -0.4, 0.13, Math.PI, 0)
    ctx.lineTo(0.13, 0)
    ctx.lineTo(-0.13, 0)
    ctx.fill()
    ctx.fillRect(-0.05, -0.98, 0.1, 0.18)
  },
  tree(ctx) {
    for (const [x, y] of [[-0.2, -1.35], [0.12, -1.42], [0.22, -1.12], [-0.12, -1.08]]) line(ctx, [x - 0.07, y + 0.03], [x, y], [x + 0.08, y + 0.04])
    for (let i = -3; i <= 3; i++) line(ctx, [i * 0.09, -0.82], [i * 0.09, -0.92 - hash(i + 4) * 0.12])
  },
  lamp(ctx) {
    line(ctx, [-0.17, -2.08], [0.17, -2.08])
    ctx.fillStyle = rgba([255, 244, 214], 1)
    trace(ctx, [[-0.08, -1.8], [-0.12, -2.03], [0.12, -2.03], [0.08, -1.8]])
    ctx.fill()
  },
}

function drawCutout(ctx, outline, paper, border, detail) {
  trace(ctx, outline)
  ctx.lineJoin = 'bevel' // cut with scissors, not rounded
  ctx.fillStyle = ctx.strokeStyle = rgba(paper, 1)
  ctx.lineWidth = border
  ctx.stroke()
  ctx.fill()
  ctx.strokeStyle = rgba(INK, 1)
  ctx.lineWidth = border * 0.3
  ctx.stroke()
  ctx.lineWidth = border * 0.2
  detail?.(ctx, paper)
}

export default makeCanvasHover({
  fadeIn: 0.16,
  fadeOut: 0.09,
  staticTime: 3,
  createState: () => ({ lamp: null }),
  render(ctx, s, dt, on) {
    const W = s.width, H = s.height, t = s.time
    const horizon = H * HORIZON
    const lamp = (s.custom.lamp ??= { x: s.pointer.x, y: s.pointer.y })
    lamp.x += (s.pointer.x - lamp.x) * Math.min(1, dt * 9)
    lamp.y += (s.pointer.y - lamp.y) * Math.min(1, dt * 9)
    const lean = (W / 2 - lamp.x) / W // near things slide against the pointer

    ctx.fillStyle = rgba(NIGHT, 1)
    ctx.fillRect(0, 0, W, H)

    // stars and a moon on strings
    ctx.lineCap = 'butt'
    const hang = (x, y, size, outline, sway, detail) => {
      ctx.save()
      ctx.translate((x + lean * 0.02) * W, 0)
      ctx.rotate(Math.sin(t * 1.1 + sway) * 0.05)
      ctx.strokeStyle = rgba([120, 88, 60], 1)
      ctx.lineWidth = 1
      line(ctx, [0, 0], [0, y * H])
      ctx.translate(0, y * H)
      ctx.scale(size * W, size * W)
      drawCutout(ctx, outline, PAPER.map((v) => Math.round(v * 0.86)), 0.36, detail)
      ctx.restore()
    }
    STARS.forEach(([x, y, size], i) => hang(x, y, size, bumps(0, 0, 1, 5, 0.52).map(([a, b]) => [b, -a]), i * 1.7))
    hang(0.78, 0.15, 0.075, bumps(0, 0, 1, 11, 0.03), 5, (c) => {
      for (const [x, y, r] of [[-0.3, -0.25, 0.2], [0.35, 0.1, 0.14], [-0.1, 0.42, 0.12]]) {
        c.beginPath()
        c.arc(x, y, r, 0, Math.PI * 2)
        c.stroke()
      }
    })

    // the ground, with rows of cobbles that grow towards the viewer
    ctx.fillStyle = rgba(GROUND, 1)
    ctx.fillRect(0, horizon, W, H - horizon)
    ctx.strokeStyle = rgba(INK, 0.55)
    for (let row = 0; row < 11; row++) {
      const y = horizon + (H - horizon) * Math.pow((row + 1) / 11, 1.7)
      const r = W * (0.012 + 0.045 * ((y - horizon) / (H - horizon)))
      ctx.lineWidth = r * 0.12
      const shift = lean * r * 2.4
      for (let i = -1; i * r * 2 < W + r * 4; i++) {
        ctx.beginPath()
        ctx.ellipse(i * r * 2 + (row % 2) * r + shift, y, r, r * 0.6, 0, Math.PI, 0)
        ctx.stroke()
      }
    }

    // the town: shadow first, then the paper itself, from the back to the front
    for (const c of TOWN) {
      const up = easeOutBack(clamp01((t - c.delay) / 0.5)) * (on ? 1 : s.amount)
      if (up < 0.02) continue
      const size = c.size * W
      const x = c.x * W + lean * W * 0.16 * c.depth
      const y = horizon + (H - horizon) * (0.05 + 0.86 * c.depth)
      const away = Math.max(-1.5, Math.min(1.5, (lamp.x - x) / (W * 0.4)))
      ctx.save()
      ctx.translate(x, y)
      ctx.scale(size, size)
      ctx.save()
      ctx.transform(1, 0, away, -0.34 * up, 0, 0)
      trace(ctx, OUTLINES[c.kind])
      ctx.fillStyle = rgba(INK, 0.5)
      ctx.fill()
      ctx.restore()
      ctx.scale(1, up)
      if (c.kind === 'tree') ctx.rotate(Math.sin(t * 1.3 + c.x * 9) * 0.018)
      const shade = 0.62 + 0.38 * c.depth // further away is darker
      drawCutout(ctx, OUTLINES[c.kind], PAPER.map((v) => Math.round(v * shade)), 0.15, DETAILS[c.kind])
      ctx.restore()
    }

    // the light: everything outside the lantern's reach sinks into brown, then black
    const flicker = 1 + Math.sin(t * 11) * 0.012 + Math.sin(t * 6.3) * 0.018
    const light = ctx.createRadialGradient(lamp.x, lamp.y, 0, lamp.x, lamp.y, Math.max(W, H) * 0.78 * flicker)
    light.addColorStop(0, 'rgb(255,238,190)')
    light.addColorStop(0.3, 'rgb(228,186,146)')
    light.addColorStop(0.62, 'rgb(122,87,62)')
    light.addColorStop(1, 'rgb(38,25,17)')
    ctx.globalCompositeOperation = 'multiply'
    ctx.fillStyle = light
    ctx.fillRect(0, 0, W, H)
    ctx.globalCompositeOperation = 'lighter'
    const glow = ctx.createRadialGradient(lamp.x, lamp.y, 0, lamp.x, lamp.y, W * 0.24 * flicker)
    glow.addColorStop(0, 'rgba(255,222,160,.42)')
    glow.addColorStop(1, 'rgba(255,214,150,0)')
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, W, H)
    ctx.globalCompositeOperation = 'source-over'

    // the lantern on its string
    const swing = Math.max(-0.4, Math.min(0.4, (lamp.x - s.pointer.x) / 90)) + Math.sin(t * 2) * 0.04
    ctx.strokeStyle = rgba([150, 112, 78], 1)
    ctx.lineWidth = 1.2
    line(ctx, [lamp.x + swing * 40, 0], [lamp.x, lamp.y - 24])
    ctx.save()
    ctx.translate(lamp.x, lamp.y - 24)
    ctx.rotate(swing)
    ctx.scale(34, 34)
    drawCutout(ctx, [[-0.3, 0.3], [0, 0], [0.3, 0.3], [0.24, 0.3], [0.32, 1.1], [-0.32, 1.1], [-0.24, 0.3]], [253, 232, 177], 0.18, (c) => {
      line(c, [-0.3, 0.3], [0.3, 0.3])
      c.fillStyle = 'rgb(196,22,26)' // the one red thing in the picture
      trace(c, [[0, 0.46], [0.12, 0.74], [0, 0.95], [-0.12, 0.74]])
      c.fill()
    })
    ctx.restore()

    // fade the finished picture as one piece, so nothing shows through while it appears
    if (s.amount < 1) {
      ctx.globalCompositeOperation = 'destination-in'
      ctx.fillStyle = `rgba(0,0,0,${s.amount})`
      ctx.fillRect(0, 0, W, H)
      ctx.globalCompositeOperation = 'source-over'
    }
  },
})
