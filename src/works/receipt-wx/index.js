// Receipt WX — case study data for /work/receipt-wx
// Source project: Desktop/receipt-wx (private repo github.com/Asadbek0308/receipt-wx)
// Cover: an illustration made from the app's real ASCII rain frame (cover.svg).
import cover from './cover.svg'

export default {
  title: 'Receipt WX',
  tagline: 'A weather app printed like a till receipt, with live ASCII weather',
  type: 'Android App',
  year: '2026',
  role: 'Design & development',
  order: 4, // lower comes first on the Work page

  cover,
  coverAlt: 'Three weather receipts on graph paper: the main one shows animated ASCII rain clouds, 12°, light rain and a barcode; behind it a black weekly receipt and a blue air-quality receipt',
  accent: '#E8E2D4', // the PAPER theme
  tags: ['Android', 'ASCII Art', 'Weather'],

  summary:
    'Every screen is a thermal-printer receipt: monospace type, dotted rules, barcodes and torn paper edges, with the weather drawn as ASCII art that animates in real time.',

  overview: [
    'Opening a screen “prints” the receipt block by block, with a blinking PRINTING cursor, printer clicks and haptic ticks. The copy plays along: “PAID WITH: UMBRELLA ****”, “CHANGE: 0 CLOUDS”, “KEEP THIS RECEIPT FOR RAIN CHECKS”.',
    'Underneath it is a real weather app: live forecasts and air quality from Open-Meteo for up to twelve cities, home-screen widgets, and a shareable receipt image.',
  ],

  stack: ['React Native', 'Expo SDK 58', 'TypeScript', 'Expo Router', 'Reanimated 4', 'Open-Meteo API', 'MMKV', 'react-native-android-widget'],

  features: [
    {
      title: 'Live ASCII Weather',
      description:
        'A 44×9 character scene for each kind of weather (sun, cloud, rain, snow, storm, fog, wind, hail, rainbow, night) at three intensities, animated at about 3.5 frames a second.',
    },
    {
      title: 'The Print-In',
      description:
        'Each screen feeds out of the printer in eleven steps, with a sound and a haptic tick on every block. Pull down to print a fresh receipt.',
    },
    {
      title: 'Today, Week & Air',
      description:
        'The current conditions with the next hours, a seven-day forecast with small animated icons, and an air-quality receipt with text gauges like [||||······].',
    },
    {
      title: 'Cities',
      description:
        'Swipe through a stack of city receipts, search for new cities anywhere in the world, and remove them again. Up to twelve are saved.',
    },
    {
      title: 'Four Paper Stocks',
      description:
        'PAPER, INK, FADED and CARBON themes, printer sound and haptic switches, and a preview mode for trying every weather type and intensity.',
    },
    {
      title: 'Widgets & Sharing',
      description:
        'Android home-screen widgets that refresh every 30 minutes, and a 1080×1920 receipt image you can save to the gallery or share.',
    },
  ],

  engineering: [
    'The ASCII engine is pure, deterministic functions of weather and time, so the same frames drive the app, the widgets and the share image. Unit tests compare them frame by frame with the design prototype.',
    'One shared 280 ms clock drives every animation and pauses when the app goes to the background; only small leaf components re-render on each tick.',
    'All cities’ weather comes from two batched Open-Meteo requests and is cached, so the app works offline and shows when the data was saved.',
    'Release build of 37.6 MB that starts cold in 0.83 s on a mid-range Xiaomi phone.',
  ],

  links: {
    live: '',
    repo: '', // private repository
  },
}
