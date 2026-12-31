export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;

/** How a move gets from one key to the next. `back` goes a little too far and settles. */
const EASE = {
  io: (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2),
  out: (x: number) => 1 - (1 - x) ** 3,
  in: (x: number) => x * x * x,
  back: (x: number) => 1 + 2.9 * (x - 1) ** 3 + 1.9 * (x - 1) ** 2,
  lin: (x: number) => x,
};
type Ease = keyof typeof EASE;
/** Time, values, how it gets there, how far it arcs upward on the way. */
type Key = [time: number, values: number[], ease?: Ease, arc?: number];

/** The values at any moment of the scene, from a few keys. */
export const track =
  (keys: Key[]) =>
  (t: number): number[] => {
    const i = keys.findIndex((k) => k[0] > t);
    if (i < 0) return keys[keys.length - 1][1];
    if (i === 0) return keys[0][1];
    const [t0, a] = keys[i - 1],
      [t1, b, ease = 'io', arc = 0] = keys[i],
      x = (t - t0) / (t1 - t0),
      p = EASE[ease](x);
    return a.map((v, k) => mix(v, b[k], p) - (k === 1 ? arc * Math.sin(Math.PI * clamp(x)) : 0));
  };

/** 0 before `a`, 1 after `b`. */
export const span = (t: number, a: number, b: number, ease: Ease = 'io') => EASE[ease](clamp((t - a) / (b - a)));

/** Follows a goal like something loose: late, and a little too far. */
export class Spring {
  v = 0;
  speed: number;
  constructor(
    public x: number,
    hz: number,
    private damp: number,
  ) {
    this.speed = hz * 2 * Math.PI;
  }
  to(goal: number, dt: number) {
    this.v += (this.speed * this.speed * (goal - this.x) - 2 * this.damp * this.speed * this.v) * dt;
    this.x += this.v * dt;
    return this.x;
  }
}
