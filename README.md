# Fueled By My Hyperfixation

One page with all of Tophee Marquez's party games: a poster, a short description and an intro video for each. All games
were developed with the assistance of Claude.

## Run it

```sh
npm install
npm run dev        # http://localhost:3060
npm run build
```

## Add a game

1. Add it to `src/games.ts`, with a short `id`.
2. Put its poster in `public/posters/<id>.webp` (16:9, 1600 × 900).
3. Put its intro in `public/videos/<id>.mp4` (16:9, H.264 with AAC sound, 15 to 20 seconds, up to about 3 MB).

A video is only downloaded when somebody rests the mouse on its poster or presses **Watch intro**. Browsers don't allow
sound before the first click, so the mouse starts it muted and **Watch intro** starts it with sound.

## Put it online

Import the repository in Vercel; it recognises the Vite setup by itself. The preview picture of shared links needs
Vercel's own `VERCEL_PROJECT_PRODUCTION_URL`, which is set there automatically.

The narrator's voice was made with Kokoro, an open text-to-speech model (Apache 2.0). The music and sound effects are
the games' own.
