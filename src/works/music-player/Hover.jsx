// Work page hover effect for Music Player: a flurry of music notes floats up the
// card, each swinging like the app's hanging tags, in its orange and teal with
// the hard offset ink shadow of its neo-brutalist style.
import { makeCanvasHover, rgba, SYMBOL_FONT } from '../../lib/canvasHover'

const INK = [17, 17, 17]
const COLORS = [
  [245, 166, 91], // orange accent
  [43, 181, 184], // teal
  [242, 193, 78], // yellow
  [255, 143, 163], // pink
  [17, 17, 17], // ink
]
const NOTES = ['♪', '♫', '♩', '♬']
const SPAWN_PER_SECOND = 22
const MAX_NOTES = 90

function spawn(s) {
  return {
    glyph: NOTES[Math.floor(Math.random() * NOTES.length)],
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    x: 10 + Math.random() * (s.width - 20),
    y: s.height + 30,
    speed: 45 + Math.random() * 65, // px per second upwards
    size: 16 + Math.random() * 30,
    phase: Math.random() * Math.PI * 2,
    swing: 0.15 + Math.random() * 0.25,
  }
}

export default makeCanvasHover({
  fadeIn: 0.1,
  fadeOut: 0.08,
  staticTime: 0,
  createState: () => ({ notes: [], debt: 0, warm: false }),
  render(ctx, s, dt, on) {
    const c = s.custom
    const a = s.amount
    const t = s.time

    // Start with the card already full of notes, so the effect shows at once
    if (!c.warm) {
      c.warm = true
      for (let i = 0; i < 45; i++) {
        const n = spawn(s)
        n.y = s.height * (0.15 + Math.random() * 0.85)
        c.notes.push(n)
      }
    }
    if (on) {
      c.debt += dt * SPAWN_PER_SECOND
      while (c.debt >= 1 && c.notes.length < MAX_NOTES) {
        c.notes.push(spawn(s))
        c.debt -= 1
      }
    }

    // Light paper wash (the app's background) so the notes read over the cover
    const wash = ctx.createLinearGradient(0, s.height, 0, 0)
    wash.addColorStop(0, `rgba(246,244,239,${0.85 * a})`)
    wash.addColorStop(1, `rgba(246,244,239,${0.35 * a})`)
    ctx.fillStyle = wash
    ctx.fillRect(0, 0, s.width, s.height)

    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    c.notes = c.notes.filter((n) => {
      n.y -= n.speed * dt
      const life = Math.min(1, n.y / (s.height * 0.35)) // fade out near the top
      if (life <= 0) return false
      const shadow = Math.max(2, n.size * 0.08)
      ctx.save()
      ctx.translate(n.x + Math.sin(t * 1.3 + n.phase) * 10, n.y)
      ctx.rotate(Math.sin(t * 2.4 + n.phase) * n.swing)
      ctx.font = `700 ${Math.round(n.size)}px ${SYMBOL_FONT}`
      if (n.color !== INK) {
        ctx.fillStyle = rgba(INK, life * a)
        ctx.fillText(n.glyph, shadow, shadow)
      }
      ctx.fillStyle = rgba(n.color, life * a)
      ctx.fillText(n.glyph, 0, 0)
      ctx.restore()
      return true
    })
  },
})
