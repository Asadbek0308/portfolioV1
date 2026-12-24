// The Paper Hollow — case study data for /work/the-paper-hollow
// Source project: Desktop/paper-world (private repo github.com/Asadbek0308/the-paper-hollow)
// Cover: a real in-game picture (Shop Street, Chapter One).
import cover from './cover.jpg'

export default {
  title: 'The Paper Hollow',
  tagline: 'A first-person adventure through a world cut from paper',
  type: 'Game',
  year: '2026',
  role: 'Design & development',
  order: 6, // lower comes first on the Work page

  cover,
  coverAlt: 'A street at night where everything is cut from tan paper and drawn in black ink: a gatehouse with a stone arch, a round tree, a street lamp, a small house and a bench, with a cobbled road leading in',
  accent: '#DCB189', // the game's paper
  tags: ['Game', 'Three.js', 'First Person'],

  summary:
    'Walk through a town made of ink and paper: two story chapters, a horror mode with one lantern, a shooter in a paper city, and a pen that lets you draw your own things into the world. Playable in the browser with a keyboard and mouse.',

  overview: [
    'The world is built like a stage set. Every house, tree and person is drawn by code with a wobbly ink pen, cut out with a jagged paper border, and stood up in 3D under warm lamps. There is not a single image or sound file in the project.',
    'In Chapter One you collect ink for a giant paper Hand, beat it at chess, and climb to the desk where the town was drawn. Chapter Two takes place on the back of the same page, where you fold the land to make a path and glide like a paper plane. Each chapter has two endings, and the second one changes the world you come back to.',
  ],

  stack: ['JavaScript', 'Three.js', 'GLSL', 'Canvas 2D', 'Web Audio API', 'Vite'],

  features: [
    {
      title: 'Two Story Chapters',
      description:
        'A station, a park, a carnival, a harbour and a theatre in sepia ink, then the other side of the page in blue pencil, with an origami garden and a town map that folds.',
    },
    {
      title: 'Lights Out',
      description:
        'A horror mode in the same town after dark: a lantern that runs on ink, five lamps to light, places to hide, and something crossed out that hears you run.',
    },
    {
      title: 'Ink City',
      description:
        'A shooter with eight weapons, six kinds of monster and a boss. The buildings are open: walk in, search the rooms, set traps and take the stairs up.',
    },
    {
      title: 'Drawing Mode',
      description:
        'Take the pen at the end of Chapter One and draw solid things anywhere: houses, bridges, stairs, trees, lamps and people. The world keeps what you draw.',
    },
    {
      title: 'A Town to Play In',
      description:
        'Ride a paper bicycle, catch rings on the carousel, deliver the post, or take a seat in the theatre and watch the puppet show.',
    },
    {
      title: 'One File',
      description:
        'The whole game is a single 1.6 MB HTML file. It opens in the browser with nothing to install, and it works offline.',
    },
  ],

  engineering: [
    'A small drawing engine makes the artwork: an ink line that wobbles and thins out, hatching, and "scissors" that trace each drawing and cut a jagged paper border around it.',
    'Every finished picture is reduced to brightness and mapped through a tone curve: black through brown and tan to cream in the town, blue pencil on cream on the other side of the page. Red is the only other colour in the game. Film grain and a vignette go on top.',
    'Three shadow-casting lamps travel to whichever scenes are nearest, and the game watches its own frame times and trades resolution for smoothness on slower computers.',
    'All sound is synthesised live with the Web Audio API, from wind and paper footsteps to a piano. In the horror mode, voices are placed in 3D around the listener.',
  ],

  links: {
    live: 'https://the-paper-hollow.vercel.app/',
    repo: '', // private repository
  },
}
