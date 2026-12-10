// Work page hover effect for Redline Rush: the card becomes a top-down pixel race track,
// like the game's own camera. The road scrolls past, and blocky striped cars race up it,
// weaving between lanes and overtaking each other, with speed streaks at the edges.
import { makeCanvasHover, rgba } from '../../lib/canvasHover'

const PX = 6 // size of one "pixel" on screen, for the chunky look
const SAND = [232, 168, 92]
const SAND_DARK = [214, 146, 74]
const ROAD = [74, 64, 70]
const ROAD_DARK = [62, 54, 60]
const EDGE = [250, 236, 210]
const LINE = [255, 214, 90]
const CARS = [
  { body: [208, 24, 30], stripe: [20, 18, 26] },     // the red supercar
  { body: [140, 60, 200], stripe: [255, 200, 60] },
  { body: [110, 200, 60], stripe: [245, 245, 245] },
  { body: [240, 240, 236], stripe: [220, 40, 50] },
  { body: [255, 140, 30], stripe: [30, 26, 34] },
  { body: [40, 110, 230], stripe: [245, 245, 245] },
]

const hash = (n) => {
  const x = Math.sin(n * 127.1) * 43758.5453
  return x - Math.floor(x)
}

function makeCars() {
  return CARS.map((look, i) => ({
    ...look,
    lane: i % 3,
    x: 0, // set from the lane
    y: 0.15 + (i / CARS.length) * 0.85, // fraction of the card height
    speed: 0.05 + hash(i + 3) * 0.08, // speed relative to the scrolling road
    nextMove: hash(i + 7) * 2,
  }))
}

export default makeCanvasHover({
  fadeIn: 0.14,
  fadeOut: 0.12,
  staticTime: 1.5,
  createState: () => ({ cars: makeCars() }),
  render(ctx, s, dt) {
    const a = s.amount
    const W = s.width, H = s.height
    const cols = Math.ceil(W / PX), rows = Math.ceil(H / PX)
    const roadW = Math.max(24, Math.min(cols - 6, Math.round(cols * 0.6))) // in pixels
    const roadX = Math.round((cols - roadW) / 2)
    const lanes = 3, laneW = roadW / lanes
    const scroll = s.time * 70 // road pixels per second

    const cell = (x, y, color, alpha = 1) => {
      ctx.fillStyle = rgba(color, a * alpha)
      ctx.fillRect(x * PX, y * PX, PX, PX)
    }

    // ground and road, pixel by pixel (the texture moves down with the scroll)
    for (let y = 0; y < rows; y++) {
      const wy = Math.floor(y - scroll)
      for (let x = 0; x < cols; x++) {
        const onRoad = x >= roadX && x < roadX + roadW
        const n = hash(x * 13 + wy * 7)
        if (!onRoad) cell(x, y, n < 0.25 ? SAND_DARK : SAND)
        else if (x === roadX || x === roadX + roadW - 1) cell(x, y, EDGE)
        else cell(x, y, n < 0.3 ? ROAD_DARK : ROAD)
      }
      // dashed lane lines
      if (((wy % 8) + 8) % 8 < 4) for (let l = 1; l < lanes; l++) cell(Math.round(roadX + l * laneW), y, LINE)
    }

    // cars drive up the road, change lanes now and then, and loop around
    for (const c of s.custom.cars) {
      c.y -= c.speed * dt
      if (c.y < -0.15) { c.y = 1.15; c.speed = 0.05 + Math.random() * 0.08 }
      c.nextMove -= dt
      if (c.nextMove < 0) { c.lane = Math.max(0, Math.min(lanes - 1, c.lane + (Math.random() < 0.5 ? -1 : 1))); c.nextMove = 1 + Math.random() * 2 }
      const targetX = roadX + laneW * (c.lane + 0.5)
      c.x = c.x ? c.x + (targetX - c.x) * Math.min(1, dt * 3) : targetX
      const cx = Math.round(c.x), cy = Math.round(c.y * rows)

      // body 5 x 8 pixels: wheels, paint, two racing stripes, windscreen, lights
      for (let dy = 0; dy < 8; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          let color = c.body
          if ((dx === -2 || dx === 2) && (dy === 1 || dy === 6)) color = [20, 18, 26] // wheels
          else if (dx === -1 || dx === 1) color = dy > 0 && dy < 7 ? c.stripe : c.body
          if (dy === 2 && Math.abs(dx) < 2) color = [37, 48, 74] // windscreen
          cell(cx + dx, cy + dy, color)
        }
      }
      cell(cx - 1, cy, [255, 246, 196]); cell(cx + 1, cy, [255, 246, 196]) // headlights
      cell(cx - 1, cy + 7, [227, 34, 47]); cell(cx + 1, cy + 7, [227, 34, 47]) // tail lights
      // speed streaks behind the car
      for (let k = 1; k < 5; k++) cell(cx + (k % 2 ? -1 : 1), cy + 8 + k, [255, 255, 255], 0.35 / k)
    }

    // the game's scanline-dark vignette at the top and bottom
    const g = ctx.createLinearGradient(0, 0, 0, H)
    g.addColorStop(0, rgba([27, 21, 48], 0.35 * a))
    g.addColorStop(0.2, rgba([27, 21, 48], 0))
    g.addColorStop(0.8, rgba([27, 21, 48], 0))
    g.addColorStop(1, rgba([27, 21, 48], 0.35 * a))
    ctx.fillStyle = g
    ctx.fillRect(0, 0, W, H)
  },
})
