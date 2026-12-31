const PATHS = {
  play: 'M6 3.5v17L20.5 12z',
  stop: 'M5 5h14v14H5z',
  sound: 'M3 9v6h4l6 5V4L7 9zM16 8a5.5 5.5 0 0 1 0 8l1.6 1.8a8 8 0 0 0 0-11.6z',
  mute: 'M3 9v6h4l6 5V4L7 9zM15 9.4 16.4 8l2.1 2.1L20.6 8 22 9.4l-2.1 2.1 2.1 2.1-1.4 1.4-2.1-2.1-2.1 2.1-1.4-1.4 2.1-2.1z',
};

export default function Icon({ name }: { name: keyof typeof PATHS }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden>
      <path d={PATHS[name]} />
    </svg>
  );
}
