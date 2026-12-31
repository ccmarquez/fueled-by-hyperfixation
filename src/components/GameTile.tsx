import { useEffect, useRef, useState, type PointerEvent } from 'react';
import type { Game } from '../games';
import Icon from './Icon';

/** How long the mouse rests on a poster before its video starts. */
const REST_MS = 450;

/** The one video that is playing. `peek`: it was started by the mouse, so it stops when the mouse leaves. */
export interface Showing {
  id: string;
  sound: boolean;
  peek: boolean;
}

interface Props {
  game: Game;
  showing: Showing | null;
  show: (next: Showing | null) => void;
}

export default function GameTile({ game, showing, show }: Props) {
  const mine = showing?.id === game.id ? showing : null;
  const screen = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const rest = useRef<number | undefined>(undefined);
  const [started, setStarted] = useState(false);
  const on = Boolean(mine);

  useEffect(() => () => clearTimeout(rest.current), []);

  useEffect(() => {
    if (!on) return setStarted(false);
    const v = video.current!;
    // Some browsers refuse to start a video with sound; then it plays without.
    v.play().catch((e: DOMException) => {
      if (e.name === 'NotAllowedError' && !v.muted) show({ id: game.id, sound: false, peek: false });
    });
    // It stops when it's scrolled or swiped out of sight.
    const seen = new IntersectionObserver(([entry]) => !entry.isIntersecting && show(null), { threshold: 0.3 });
    seen.observe(screen.current!);
    return () => seen.disconnect();
  }, [on, mine?.sound, game.id, show]);

  function enter(e: PointerEvent) {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    rest.current = window.setTimeout(() => show({ id: game.id, sound: false, peek: true }), REST_MS);
  }
  function leave() {
    clearTimeout(rest.current);
    if (mine?.peek) show(null);
  }
  /** Starts the video with sound, turns the sound on, or stops the video. */
  function press() {
    clearTimeout(rest.current);
    show(mine?.sound ? null : { id: game.id, sound: true, peek: false });
  }

  return (
    <article className="tile">
      <div className="screen" ref={screen} onPointerEnter={enter} onPointerLeave={leave}>
        <img src={`/posters/${game.id}.webp`} alt={`${game.name} poster`} width={1600} height={900} onClick={press} />
        {mine && (
          <>
            <video
              ref={video}
              src={`/videos/${game.id}.mp4`}
              className={started ? 'started' : ''}
              muted={!mine.sound}
              playsInline
              onClick={press}
              onPlaying={() => setStarted(true)}
              onEnded={() => show(null)}
              onError={() => show(null)}
            />
            {started && (
              <button
                className="sound"
                aria-label={mine.sound ? 'Turn the sound off' : 'Turn the sound on'}
                title={mine.sound ? 'Turn the sound off' : 'Turn the sound on'}
                onClick={() => show({ ...mine, sound: !mine.sound, peek: false })}
              >
                <Icon name={mine.sound ? 'sound' : 'mute'} />
              </button>
            )}
          </>
        )}
      </div>
      <div className="about">
        <h3>{game.name}</h3>
        <p>{game.about}</p>
        <p className="players">{game.players}</p>
        <div className="actions">
          <a className="btn" href={game.link} aria-label={`Play ${game.name}`}>
            <Icon name="play" /> Play
          </a>
          <button className="btn ghost" onClick={press} aria-label={`${mine?.sound ? 'Stop' : 'Watch'} the ${game.name} intro`}>
            {mine?.sound ? 'Stop intro' : 'Watch intro'}
          </button>
        </div>
      </div>
    </article>
  );
}
