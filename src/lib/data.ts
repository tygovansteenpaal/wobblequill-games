// Wobblequill Games is a fictional studio. The games and their details are invented.

export interface Game {
  id: string
  title: string
  genre: string
  status: string
  platforms: string
  pitch: string
  image: string
}

export const image = (file: string) => `${import.meta.env.BASE_URL}images/${file}`

export const games: Game[] = [
  {
    id: 'driftwood', title: 'Driftwood', genre: 'Cozy sailing', status: 'Out now', platforms: 'PC, Switch',
    pitch: 'Patch up a tiny boat, follow the currents and trade stories between islands that are not on any map.',
    image: 'ug-driftwood.jpg',
  },
  {
    id: 'neon-courier', title: 'Neon Courier', genre: 'Arcade racer', status: 'In development', platforms: 'PC',
    pitch: 'Deliver packages across a rain soaked city before the timer runs out. Every shortcut is a gamble.',
    image: 'ug-courier.jpg',
  },
  {
    id: 'hollow-peaks', title: 'Hollow Peaks', genre: 'Puzzle climber', status: 'Out now', platforms: 'PC, Mac',
    pitch: 'A mountain made of moving stone. Shift the blocks, find a route and reach the top before the fog rolls in.',
    image: 'ug-peaks.jpg',
  },
  {
    id: 'tiny-kingdoms', title: 'Tiny Kingdoms', genre: 'Pocket strategy', status: 'Prototype', platforms: 'Browser',
    pitch: 'Build a kingdom on a floating island the size of a table. Ten minute matches, no tutorials needed.',
    image: 'ug-kingdoms.jpg',
  },
]

export const process = [
  { title: 'Prototype', image: 'ug-sketch.jpg',
    text: 'Every game starts as a paper sketch and a one week prototype. If it is not fun in grey boxes, it does not get art.' },
  { title: 'Playtest', image: 'ug-playtest.jpg',
    text: 'Friday is playtest day. Anyone in the studio can stop a feature that confuses players, no matter who built it.' },
  { title: 'Ship', image: 'ug-studio.jpg',
    text: 'Small scope, finished games. We would rather ship four small games than announce one big one.' },
]

export const genres = ['Cozy', 'Arcade', 'Puzzle', 'Strategy', 'Co-op']
export const tools = ['Godot', 'Three.js', 'Blender', 'Aseprite', 'FMOD', 'TypeScript', 'C#']

export const repo = 'https://github.com/tygovansteenpaal/wobblequill-games'
