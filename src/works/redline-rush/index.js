// Redline Rush — case study data for /work/redline-rush
// Source project: Desktop/car-racing-game (private repo github.com/Asadbek0308/redline-rush)
// Cover: a real in-game screenshot (Dust Canyon, top-down camera).
import cover from './cover.jpg'

export default {
  title: 'Redline Rush',
  tagline: 'A pixel-art voxel racing game you can play online with friends',
  type: 'Game',
  year: '2026',
  role: 'Design & development',
  order: 5, // lower comes first on the Work page

  cover,
  coverAlt: 'Top-down view of a desert race track: a red supercar leads a purple, a green and a white striped car through a sandy curve, with the position, lap time, minimap and speed (211 km/h) on screen',
  accent: '#E8A85C', // Dust Canyon sand
  tags: ['Game', 'Three.js', 'Multiplayer'],

  summary:
    'An arcade racer drawn in chunky pixels: nine tracks, an open city, ten vehicles and eight game modes, playable in the browser, on Android, and online with up to eight friends.',

  overview: [
    'Everything in the game is built from code: the cars, bikes, monster trucks and police helicopters are voxel models assembled box by box, the small textures are drawn by code too, and the world is rendered at a low resolution and scaled up, so the whole game has a crisp pixel-art look without a single image file.',
    'Online, a player hosts a room and sends an invite link; friends tap it and wait in a lobby until the host lets them in. Together they can race, fight with power-ups, or play Cops vs Robber across the city.',
  ],

  stack: ['JavaScript', 'Three.js', 'Vite', 'Web Audio API', 'Cloudflare Workers', 'Durable Objects', 'WebSockets', 'Capacitor (Android)', 'GitHub Actions'],

  features: [
    {
      title: 'Eight Game Modes',
      description:
        'Career, car and air races, an open city, police chases with a helicopter, demolition derby, Power Race with rockets and spike traps, and Cops vs Robber.',
    },
    {
      title: 'Online With Friends',
      description:
        'Rooms for up to eight players with invite links. The host accepts or kicks people, picks the mode and track, and everyone chooses their own name and car with a spinning 3D preview.',
    },
    {
      title: 'Ten Vehicles',
      description:
        'A sports car, motorbike and monster truck, five classic-inspired cars including an open-top roadster with a visible driver, and two secret land-speed cars.',
    },
    {
      title: 'Tracks & City',
      description:
        'Suburbs, desert, snow, neon city, coast and mountain tracks, three long tracks with jumps, and an open city with traffic, day and night, and weather.',
    },
    {
      title: 'Three Cameras & Split Screen',
      description:
        'Top-down, third-person and first-person views, two-player split screen on one keyboard, plus gamepad, touch and tilt controls.',
    },
    {
      title: 'Plays Everywhere',
      description:
        'One HTML file that runs in any browser, installs as an app (PWA), and ships as a signed Android APK built automatically on every push.',
    },
  ],

  engineering: [
    'Multiplayer runs on one Cloudflare Worker: it serves the game and relays messages through a Durable Object per room, with hibernating WebSockets, a club code for hosting, and per-player rate limits.',
    'Each player\'s game drives its own car and the host drives the AI; other cars are predicted ahead by half the measured ping and eased into place, which cut the visible position error from 10–16 m to 4–5 m.',
    'A fixed-step physics simulation keeps the game identical on 60 Hz and 120 Hz screens, and lets automated tests drive whole races far faster than real time.',
    'All sound is synthesised live with the Web Audio API, from the engine and sirens to a small chiptune music sequencer, and pauses when the app goes to the background.',
  ],

  links: {
    live: 'https://redline-rush.redlinerush.workers.dev',
    repo: '', // private repository
  },
}
