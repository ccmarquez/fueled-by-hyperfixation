import { useCallback, useState } from 'react';
import Cake from './components/Cake';
import GameTile, { type Showing } from './components/GameTile';
import Maker from './components/Maker';
import { BACKGROUND, QUICK } from './games';

export default function App() {
  // Only one video plays at a time.
  const [showing, setShowing] = useState<Showing | null>(null);
  const show = useCallback((next: Showing | null) => setShowing(next), []);

  return (
    <main>
      <header className="hero">
        <div className="hero-text">
          <h1>
            Fueled By My <span>Hyperfixation</span>
          </h1>
          <p>Stuff I couldn't stop making.</p>
        </div>
        <Maker />
      </header>

      <section className="quick">
        <h2>Fast Little Party Games</h2>
        <p className="lead">One big screen, and everyone on their own phone.</p>
        <div className="row">
          {QUICK.map((game) => (
            <GameTile key={game.id} game={game} showing={showing} show={show} />
          ))}
        </div>
      </section>

      <section className="background">
        <h2>One to Play in the Background</h2>
        <p className="lead">It keeps going while you eat, chat and pretend to be innocent.</p>
        {BACKGROUND.map((game) => (
          <GameTile key={game.id} game={game} showing={showing} show={show} />
        ))}
      </section>

      <section className="next">
        <div>
          <h2>More stuff is coming. Probably.</h2>
          <p>
            That's up to the hyperfixation. It has already dragged me through photo booths, a thermal printer and far too many party
            games. Next could be sponge cake. I just work for the random version of me that shows up.
          </p>
        </div>
        <Cake />
      </section>

      <footer className="maker">
        <h2>Who did this?</h2>
        <div>
          <p>
            Me, <strong>Tophee Marquez</strong>. I have an idea, then “one last change”, then another “one last change”, and Claude
            helps me turn it into an app.
          </p>
          <a className="btn insta" href="https://www.instagram.com/topheecasanova/">
            <img src="/tophee.webp" alt="" width={224} height={224} />
            Instagram: @topheecasanova
          </a>
        </div>
      </footer>
    </main>
  );
}
