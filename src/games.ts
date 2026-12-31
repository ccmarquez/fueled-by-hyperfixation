export interface Game {
  /** Names the game's files: public/posters/<id>.webp and public/videos/<id>.mp4. */
  id: string;
  name: string;
  link: string;
  about: string;
  players: string;
}

/** To add a game: add it here and put its poster (16:9) and intro video in the two folders above. */
export const QUICK: Game[] = [
  {
    id: 'making-faces',
    name: 'Making Faces',
    link: 'https://making-faces.vercel.app',
    about: 'Roll four blocks into the silly face on the card, then buzz before anyone else.',
    players: 'Up to 30 players',
  },
  {
    id: 'finding-emoji',
    name: 'Finding Emoji',
    link: 'https://finding-emoji-game.vercel.app',
    about: 'Your card and the middle card always have something in common. Find it first.',
    players: 'Up to 30 players',
  },
  {
    id: 'trouble-in-threes',
    name: 'Trouble in Threes',
    link: 'https://throuble-in-threes.vercel.app',
    about: 'Grab three monsters that go together, then turn them on your friends.',
    players: '2 to 16 players',
  },
];

export const BACKGROUND: Game[] = [
  {
    id: 'unwittingly-yours',
    name: 'Unwittingly Yours',
    link: 'https://unwittingly-yours.vercel.app',
    about: 'Everyone gets secret missions. Carry on with the party, and trust no one.',
    players: '2 to 60 players',
  },
];
