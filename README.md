# Wobblequill Games

A concept site for **Wobblequill Games**, a fictional independent game studio. The studio and its four games are made up.

**Live:** https://tygovansteenpaal.github.io/wobblequill-games/

![Wobblequill Games](public/images/ug-driftwood.jpg)

## Stack

- **Svelte 5** with runes (`$state`, `$derived`, `$props`) and TypeScript
- **Vite** for the dev server and build
- **GitHub Actions** builds and deploys to GitHub Pages

## Features

- Hero with floating 3D game cards that react to the mouse, plus a drifting dust canvas
- Sticky stacked game cards that shrink and darken as the next one slides over
- Rotated marquee bands
- A sentence that lights up letter by letter while you scroll
- Process tabs with a fade transition
- Genre list with hover animation
- Works on phones

## Project structure

```
src/
  App.svelte
  main.ts
  app.css
  lib/
    data.ts           all content (games, process, genres)
    components/       Header, Hero, GameStack, Band, Story, Process, Genres, Footer
public/images/        images generated with Higgsfield
.github/workflows/    build and deploy
```

## Run it locally

```bash
npm install
npm run dev
```

Type check with `npm run check`. Build with `npm run build`; the output goes to `dist/`.

## Credits

Concept, design and code by [Tygo van Steenpaal](https://github.com/tygovansteenpaal). Images generated with Higgsfield.
