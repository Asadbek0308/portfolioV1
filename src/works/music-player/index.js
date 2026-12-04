// Music Player — case study data for /work/music-player
// Source project: Desktop/music-player (private repo github.com/Asadbek0308/music-player)
// Cover: an illustration in the app's own style (cover.svg). Swap in a phone screenshot any time.
import cover from './cover.svg'

export default {
  title: 'Music Player',
  tagline: 'An offline Android music player with cards that swing on a string',
  type: 'Android App',
  year: '2026',
  role: 'Design & development',
  order: 3, // lower comes first on the Work page

  cover,
  coverAlt: 'Neo-brutalist music player: an orange album cover hanging from a pin in front of a vinyl record, playlist tags on a rope, a waveform seek bar and play controls',
  accent: '#F5A65B', // the app's orange accent
  tags: ['Android', 'React Native', 'Audio'],

  summary:
    'A personal music player that replaces the phone’s built-in one: it plays the audio files already on the device, with no streaming, no accounts, no ads and no internet.',

  overview: [
    'The look is neo-brutalist: thick outlines, hard offset shadows and flat colours, with album covers and playlists drawn as tags that hang from pins and swing gently. It has light and dark themes and four accent colours.',
    'It is a real daily-use app, not a mock-up. It scans the phone’s music, cleans up messy tags from Telegram downloads, plays in the background with lock-screen controls, and remembers the last song and position when it opens again. Signed release APKs are built by GitHub Actions on every push.',
  ],

  stack: ['React Native', 'Expo SDK 58', 'TypeScript', 'Expo Router', 'Reanimated 4', 'expo-audio', 'MMKV', 'Kotlin native module', 'GitHub Actions'],

  features: [
    {
      title: 'Your Library, Cleaned Up',
      description:
        'Songs, albums, artists and folders read straight from Android’s MediaStore, with cover thumbnails. File names like “Title   Artist” or “Artist – Title [site.com]” are tidied into proper titles and artists.',
    },
    {
      title: 'A Player That Swings',
      description:
        'The cover hangs on a string in front of a vinyl record that spins only while music plays. Swipe the cover to change songs, double-tap to like, and seek on a waveform bar.',
    },
    {
      title: 'Background & Lock Screen',
      description:
        'Music keeps playing with the screen off, with notification and lock-screen controls for play, pause, next and previous. The app reopens on the last song at the same position.',
    },
    {
      title: 'Playlists, Favorites & Queue',
      description:
        'Create and reorder playlists, like songs, search by title, artist or album, and drag songs around the queue. Long-press any song for more actions, including deleting the file from the phone.',
    },
    {
      title: 'Sleep, Speed & Lyrics',
      description:
        'A sleep timer that fades the volume out, playback speed from 0.75× to 2×, and synced lyrics from .lrc files: the current line is highlighted, the view scrolls itself, and tapping a line jumps to it.',
    },
    {
      title: 'Listening Stats',
      description:
        'A “Wrapped”-style page built from real play history saved on the phone: hours this month, top song, top artists and listening by time of day.',
    },
  ],

  engineering: [
    'A small Kotlin module reads the library from MediaStore (expo-media-library can’t read tags), makes cover thumbnails, watches for new files, and handles system delete requests.',
    'Big queues load in chunks, and playback progress lives in Reanimated shared values instead of React state, so the UI stays smooth on a mid-range phone.',
    'The theme switch cross-fades from a native snapshot of the screen; the bottom-nav square follows the page pager while you drag it.',
    'Play history is stored per month in MMKV and the library is cached between launches, so the app opens fast even with a large collection.',
    'GitHub Actions builds, signs and publishes a release APK on each push, after lint and unit tests pass.',
  ],

  links: {
    live: '',
    repo: '', // private repository
  },
}
