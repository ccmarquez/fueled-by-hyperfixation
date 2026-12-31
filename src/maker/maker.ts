import { APPS, ICONS, INK, SKIES, YELLOW, drawing } from './drawing';
import { Spring, clamp, mix, span } from './motion';
import {
  BLINKS,
  LOOK,
  LOOP,
  STROKES,
  brow,
  brushTip,
  bulbHand,
  groove,
  lean,
  lid,
  mouth,
  mugHand,
  nod,
  noteHand,
  phoneHand,
  smile,
  wide,
} from './timing';

const { sin, cos, PI, abs, min, max, hypot } = Math;
const rad = PI / 180;
const f = (n: number) => n.toFixed(1);
const settle = (x: number) => 1 - (1 - x) ** 3;
const turn = <T>(list: T[], n: number) => list[((n % list.length) + list.length) % list.length];
type P = [x: number, y: number];
let drawings = 0;

/** Draws the maker into an SVG with viewBox 0 0 760 600. */
export function mount(svg: SVGSVGElement) {
  // Clip paths are found by id, so every drawing on a page gets its own.
  const own = `maker${++drawings}-`;
  svg.innerHTML = drawing.replaceAll('id="', `id="${own}`).replaceAll('url(#', `url(#${own}`);
  const el: Record<string, SVGElement> = {};
  svg.querySelectorAll<SVGElement>('[id]').forEach((e) => (el[e.id.slice(own.length)] = e));
  const line = (id: string) => el[id] as SVGPathElement;
  const set = (id: string, name: string, value: string | number) => el[id].setAttribute(name, String(value));
  const move = (id: string, x: number, y: number, r = 0, sx = 1, sy = sx) =>
    set(id, 'transform', `translate(${f(x)} ${f(y)}) rotate(${f(r)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)})`);
  const show = (id: string, on: boolean) => set(id, 'visibility', on ? 'inherit' : 'hidden');
  const screen = (n: number) => {
    const { colour, icon } = turn(APPS, n);
    return `<rect x="-41" y="-154" width="76" height="148" fill="${colour}"/><g transform="translate(-3 -96)">${ICONS[icon]}</g><rect x="-28" y="-52" width="50" height="14" rx="7" fill="${INK}"/>`;
  };
  const len = [0, 1].map((i) => line('sk' + i).getTotalLength());
  [0, 1].forEach((i) => set('sk' + i, 'stroke-dasharray', len[i] + ' ' + len[i]));
  const ray = [...svg.querySelectorAll<SVGElement>('.ray')],
    spark = [...svg.querySelectorAll<SVGElement>('.spark')];
  const S = {
    ex: new Spring(-0.5, 7, 0.8),
    ey: new Spring(1, 7, 0.8),
    hx: new Spring(-0.5, 2.1, 0.62),
    hy: new Spring(1, 2.1, 0.62),
    cx: new Spring(0, 4, 0.7),
    cy: new Spring(0, 4, 0.6),
    hr: new Spring(0, 3, 0.55),
    tA: new Spring(0, 2.6, 0.16),
    tB: new Spring(0, 3.3, 0.18),
    cord: new Spring(0, 1.9, 0.14),
    bulb: new Spring(0, 2.6, 0.3),
    phone: new Spring(0, 2.8, 0.32),
    hop: new Spring(0, 5, 0.3),
    px: new Spring(190, 9, 0.9),
    py: new Spring(520, 9, 0.9),
    hair: new Spring(0, 6, 0.4),
  };
  let T = 0;
  let was: Record<'HX' | 'HY' | 'HR' | 'cx' | 'cy', number> | null = null;
  let shown: number | null = null;

  /** A sleeve from shoulder to hand that bends at the elbow, thinner towards the cuff. */
  function sleeve(
    n: number,
    sx: number,
    sy: number,
    hx: number,
    hy: number,
    a: number,
    b: number,
    side: number,
    w0: number,
    w1: number,
    w2: number,
  ) {
    let dx = hx - sx,
      dy = hy - sy,
      d = hypot(dx, dy) || 1;
    const reach = max(a + b, d * 1.02),
      k = reach / (a + b);
    a *= k;
    b *= k;
    const along = (a * a - b * b + d * d) / (2 * d),
      off = Math.sqrt(max(0, a * a - along * along)) * side,
      ex = sx + (dx * along - dy * off) / d,
      ey = sy + (dy * along + dx * off) / d,
      q = 0.84;
    const p = [
        [sx, sy],
        [mix(sx, ex, q), mix(sy, ey, q)],
        [mix(hx, ex, q), mix(hy, ey, q)],
        [hx, hy],
      ],
      L: P[] = [],
      R: P[] = [],
      CL: P[] = [],
      CR: P[] = [],
      DL: P[] = [],
      DR: P[] = [],
      N = 22,
      end = d * 0.06 + 26,
      total = a + b;
    for (let i = 0; i <= N; i++) {
      const t = i / N,
        u = 1 - t,
        x = u * u * u * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t * t * t * p[3][0],
        y = u * u * u * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t * t * t * p[3][1];
      let tx = 3 * u * u * (p[1][0] - p[0][0]) + 6 * u * t * (p[2][0] - p[1][0]) + 3 * t * t * (p[3][0] - p[2][0]),
        ty = 3 * u * u * (p[1][1] - p[0][1]) + 6 * u * t * (p[2][1] - p[1][1]) + 3 * t * t * (p[3][1] - p[2][1]);
      const m = hypot(tx, ty) || 1;
      tx /= m;
      ty /= m;
      const w = (t < 0.45 ? mix(w0, w1, settle(t / 0.45)) : mix(w1, w2, (t - 0.45) / 0.55)) / 2;
      L.push([x - ty * w, y + tx * w]);
      R.push([x + ty * w, y - tx * w]);
      if (t > 0.12) {
        const c = w + 4.5 * clamp((t - 0.12) / 0.2);
        DL.push([x - ty * c, y + tx * c]);
        DR.push([x + ty * c, y - tx * c]);
      }
      const back = hypot(hx - x, hy - y);
      if (t > 0.5 && back < 54 && back > 12) {
        const c = w + 3;
        CL.push([x - ty * c, y + tx * c]);
        CR.push([x + ty * c, y - tx * c]);
      }
    }
    const shape = (l: P[], r: P[]) => 'M' + [...l, ...r.reverse()].map((v) => f(v[0]) + ' ' + f(v[1])).join('L') + 'Z';
    const whole = shape(L, R);
    set('s' + n, 'd', whole);
    if (el['k' + n]) set('k' + n, 'd', whole);
    if (el['d' + n]) set('d' + n, 'd', shape(DL, DR));
    set('c' + n, 'd', CL.length > 1 ? shape(CL, CR) : 'M0 0');
  }

  function pose(dt: number) {
    const t = ((T % LOOP) + LOOP) % LOOP,
      n = Math.floor(T / LOOP),
      beat = abs(sin(PI * T * 2)),
      g = groove(t)[0],
      flow = (hz: number, ph = 0) => sin(T * hz * 2 * PI + ph);
    /* Where they look. The eyes jump, the head comes after. */
    let [, lx, ly] = LOOK.filter((k) => k[0] <= t).pop()!;
    const tip = brushTip(t);
    if (t > 4.05 && t < 6.1) {
      lx = -1 - (tip[0] - 74) / 400;
      ly = clamp((tip[1] - 300) / 160);
    }
    const ex = S.ex.to(lx, dt),
      ey = S.ey.to(ly, dt),
      hx = S.hx.to(lx, dt),
      hy = S.hy.to(ly, dt),
      [bx, by] = lean(t);
    const cx = 380 + S.cx.to(bx, dt),
      cy = 374 + S.cy.to(by, dt) + (1 - beat) * 5 * g + flow(0.32) * 1.8,
      HX = cx + hx * 7,
      HY = cy - 168 + hy * 5 + (1 - beat) * 4 * g,
      HR = S.hr.to(nod(t)[0] + hx * 2, dt) + sin(PI * T * 2) * 1.6 * g;
    /* Loose things: hair and cords swing late. */
    const now = { HX, HY, HR, cx, cy },
      v =
        was && dt
          ? { x: (HX - was.HX) / dt + ((HR - was.HR) / dt) * 2, y: (HY - was.HY) / dt, c: (cx - was.cx) / dt, d: (cy - was.cy) / dt }
          : { x: 0, y: 0, c: 0, d: 0 };
    was = now;
    const tA = clamp(S.tA.to(clamp(-v.x * 0.16 + v.y * 0.09, -26, 26), dt), -30, 30),
      tB = clamp(S.tB.to(clamp(-v.x * 0.12 - v.y * 0.1, -22, 22), dt), -26, 26),
      cord = clamp(S.cord.to(clamp(-v.c * 0.12, -14, 14), dt), -16, 16),
      bounce = clamp(v.d * 0.02, -4, 4);
    move('tuftA', 0, 0);
    set('tuftA', 'transform', `rotate(${f(tA)} 0 -146)`);
    set('tuftB', 'transform', `rotate(${f(tB)} 34 -142)`);

    /* Body */
    const b = cy;
    const chest = `M${f(cx - 40)} ${f(b - 76)}H${f(cx + 40)}C${f(cx + 41)} ${f(b - 50)} ${f(cx + 54)} ${f(b - 38)} ${f(cx + 78)} ${f(b - 35)}C${f(cx + 92)} ${f(b - 22)} ${f(cx + 97)} ${f(b - 6)} ${f(cx + 97)} ${f(b + 18)}C${f(cx + 99)} ${f(b + 60)} 482 470 484 502H276C278 470 ${f(cx - 99)} ${f(b + 60)} ${f(cx - 97)} ${f(b + 18)}C${f(cx - 97)} ${f(b - 6)} ${f(cx - 92)} ${f(b - 22)} ${f(cx - 78)} ${f(b - 35)}C${f(cx - 54)} ${f(b - 38)} ${f(cx - 41)} ${f(b - 50)} ${f(cx - 40)} ${f(b - 76)}Z`;
    set('torso', 'd', chest);
    set('kt', 'd', chest);
    set(
      'neck',
      'd',
      `M${f(cx - 48)} ${f(b - 52)}C${f(cx - 42)} ${f(b - 12)} ${f(cx + 42)} ${f(b - 12)} ${f(cx + 48)} ${f(b - 52)}C${f(cx + 60)} ${f(b + 8)} ${f(cx - 60)} ${f(b + 8)} ${f(cx - 48)} ${f(b - 52)}Z`,
    );
    set('pocket', 'd', `M${f(cx * 0.4 + 380 * 0.6 - 40)} 440h80q6 0 8 6l14 56H${f(cx * 0.4 + 380 * 0.6 - 62)}l14 -56q2 -6 8 -6z`);
    (
      [
        ['cordL', -17, 34],
        ['cordR', 17, 27],
      ] as const
    ).forEach(([id, x, l]) =>
      set(id, 'd', `M${f(cx + x)} ${f(b - 6)}Q${f(cx + x)} ${f(b + l * 0.6)} ${f(cx + x + cord)} ${f(b - 6 + l + bounce)}`),
    );

    /* Head and face. The features slide across it, so it seems to turn. */
    move('head', HX, HY, HR, 1 + (1 - beat) * 0.008 * g, 1 - (1 - beat) * 0.012 * g);
    move('face', hx * 12, hy * 7);
    move('fringe', hx * 4, hy * 2);
    move('cupL', -hx * 3, 0, 0, 1 + (1 - beat) * 0.02 * g);
    move('cupR', -hx * 3, 0, 0, 1 + (1 - beat) * 0.02 * g);
    set('nose', 'cx', f(hx * 5));
    let blink = 0;
    for (const k of BLINKS) {
      const d = t - k;
      if (d > 0 && d < 0.22) blink = d < 0.08 ? d / 0.08 : 1 - (d - 0.08) / 0.14;
    }
    if (t > 12.02 && t < 12.5) blink = max(blink, sin(((t - 12.02) / 0.48) * PI));
    const W = wide(t)[0],
      shut = clamp(lid(t)[0], -0.05),
      low = smile(t)[0];
    for (const [s, x] of [
      ['L', -45],
      ['R', 45],
    ] as const) {
      set('ew' + s, 'rx', f(39 * W));
      set('ew' + s, 'ry', f(42 * W));
      move('pu' + s, x + ex * 20, 12 + ey * 20, 0, W > 1.05 ? 0.84 : 1);
      const top = 12 - 42 * W,
        h = 84 * W,
        z = top + h * (1 - low),
        y = mix(top + h * shut, z + 7, blink);
      set(
        'lt' + s,
        'd',
        `M${x - 62} -70H${x + 62}V${f(y - 3)}Q${x} ${f(y + 9 * (1 - abs(mix(shut, 1, blink) - 0.5)))} ${x - 62} ${f(y - 3)}Z`,
      );
      show('lt' + s, shut > 0.06 || blink > 0.02);
      show('lb' + s, low > 0.03 || blink > 0.02);
      set('lb' + s, 'd', `M${x - 62} 90H${x + 62}V${f(z + 8)}Q${x} ${f(z - 12)} ${x - 62} ${f(z + 8)}Z`);
    }
    const [lh, lt, rh, rt] = brow(t);
    set('bL', 'd', `M-70 ${f(-42 + lh - lt * 0.6)}Q-46 ${f(-53 + lh)} -24 ${f(-42 + lh + lt * 0.6)}`);
    set('bR', 'd', `M24 ${f(-42 + rh - rt * 0.6)}Q46 ${f(-53 + rh)} 70 ${f(-42 + rh + rt * 0.6)}`);
    const [mw, mc, mo, mt, mx, te] = mouth(t),
      md = `M${f(-mw)} 0Q0 ${f(mc - mo * 0.5)} ${f(mw)} 0${mo > 0.6 ? `Q${f(mw * 0.95)} ${f(mc + mo * 1.9)} 0 ${f(mc + mo * 1.9)}T${f(-mw)} 0Z` : `Q0 ${f(mc)} ${f(-mw)} 0`}`;
    move('mo', mx, 83 - mo * 0.5);
    set('lips', 'd', md);
    set('lips', 'fill', mo > 0.6 ? '#7a1f3d' : 'none');
    set('mcp', 'd', md);
    show('teeth', te > 0.4 && mo > 3);
    set('teeth', 'y', f(mc * 0.4 - mo * 0.3 - 9));
    show('inner', mo > 3);
    set('inner', 'cy', f(mc + mo * 1.8));
    set('tongue', 'height', f(max(0, 24 * mt + flow(1.1) * 2 * mt)));
    set('tongue', 'x', f(mx < 0 ? -20 : 0));
    set('tongue', 'y', f(mc * 0.3));
    show('tongue', mt > 0.1);

    /* 1: the idea */
    let [x1, y1, r1] = bulbHand(t);
    x1 += flow(0.31, 1) * 3;
    y1 += flow(0.5) * 3 - (1 - beat) * 3 * g;
    const sw = S.bulb.to(r1, dt),
      on = t > 2.3 && t < 10.62,
      flick = (t > 2.12 && t < 2.2) || (t > 10.36 && t < 10.46) ? !on : on,
      burst = clamp((t - 2.3) / 0.45);
    sleeve(1, cx - 58, cy - 14, x1, y1, 140, 146, -1, 46, 39, 32);
    move('h1', x1, y1, sw);
    set('glass', 'fill', flick ? YELLOW : '#ffe9b0');
    show('rays', flick);
    ray.forEach((p, i) => {
      const a = Number(p.dataset.a) * rad,
        lag = clamp((t - 2.3 - abs(i - 3) * 0.03) / 0.35),
        r0 = mix(56, 78, settle(lag)),
        l = t < 2.3 + 0.5 ? 22 * sin(PI * clamp(lag * 0.62)) * 1.25 : 19 + 4 * sin(PI * T * 2 + i * 0.9);
      p.setAttribute('d', `M${f(cos(a) * r0)} ${f(sin(a) * r0)}L${f(cos(a) * (r0 + max(1, l)))} ${f(sin(a) * (r0 + max(1, l)))}`);
    });

    /* 2: the app */
    let [x2, y2, r2] = phoneHand(t);
    x2 += flow(0.27, 2) * 3;
    y2 += flow(0.44, 1) * 3 - (1 - beat) * 3 * g;
    const ph = S.phone.to(r2, dt),
      swap = span(t, 6.66, 6.98, 'out'),
      pop = 1 + 0.1 * sin(PI * span(t, 6.6, 7.1, 'lin')) + (t > 6.3 && t < 7.8 ? 0.04 : 0);
    sleeve(2, cx + 58, cy - 14, x2, y2, 140, 146, 1, 46, 39, 32);
    move('h2', x2, y2, ph, pop);
    if (shown !== n) {
      shown = n;
      el.appA.innerHTML = screen(n);
      el.appB.innerHTML = screen(n + 1);
    }
    move('appA', -80 * swap, 0);
    move('appB', 80 * (1 - swap), 0);
    const tap = sin(PI * span(t, 6.5, 6.72, 'lin'));
    set('thumb', 'transform', `translate(-51 ${f(-12 - tap * 5)}) rotate(${f(40 + tap * 20)})`);
    const q = clamp((t - 6.72) / 0.55);
    show('sparks', q > 0 && q < 1);
    spark.forEach((p, i) => {
      const a = Number(p.dataset.a) * rad,
        r = 90 + 22 * settle(q) + (i % 2) * 8,
        l = 24 * sin(PI * min(1, q * 1.05)),
        ky = 1.12;
      p.setAttribute('d', `M${f(cos(a) * r)} ${f(sin(a) * r * ky)}L${f(cos(a) * (r + l))} ${f(sin(a) * (r + l) * ky)}`);
    });

    /* 3: the sketch. The pencil point follows the line it draws. */
    const d0 = ((t - 13.45 + LOOP) % LOOP) / 2.3,
      d1 = clamp((t - 4.3) / 1.7),
      gone = span(t, 12.9, 13.3, 'in'),
      fresh = t >= 13.3;
    const p0 = fresh || t < 12.9 || gone < 1 ? clamp(d0) : 0,
      p1 = t > 4.3 && !fresh ? d1 : 0;
    set('sk0', 'stroke-dashoffset', len[0] * (1 - (fresh || t < 13.3 ? p0 : 0)));
    set('sk1', 'stroke-dashoffset', len[1] * (1 - p1));
    show('sk1', p1 > 0.005);
    show('sk0', p0 > 0.005);
    set('sheet', 'transform', fresh ? '' : `translate(${f(-46 * gone)} ${f(150 * gone)}) rotate(${f(-22 * gone)} 220 530)`);
    let pt: number[];
    if (p0 < 1) {
      const p = line('sk0').getPointAtLength(len[0] * p0);
      pt = [p.x, p.y, 1];
    } else if (p1 > 0 && p1 < 1) {
      const p = line('sk1').getPointAtLength(len[1] * p1);
      pt = [p.x, p.y, 1];
    } else pt = [226 + flow(0.35) * 4, 512 + (1 - beat) * 4 * g, 0];
    if (t > 12.7 && t < 13.45) {
      const s = sin(PI * clamp((t - 12.7) / 0.6));
      pt = [212 - 40 * s, 520 + 22 * s, 0];
    }
    pt[0] -= 30;
    const quick = (pt[2] ? 9 : 2.2) * 2 * PI;
    S.px.speed = pt[2] ? S.px.speed + (quick - S.px.speed) * min(1, dt * 14) : quick;
    S.py.speed = S.px.speed;
    const px = S.px.to(pt[0], dt),
      py = S.py.to(pt[1], dt),
      pr = 24 + (px - 170) * 0.1 + flow(0.6) * 2,
      gx = px + sin(pr * rad) * 54,
      gy = py - cos(pr * rad) * 54;
    sleeve(3, cx - 74, cy + 62, gx, gy, 60, 58, -1, 40, 36, 31);
    move('h3', gx, gy, pr);

    /* 4: the painting */
    const [tx, ty, tr] = tip,
      wet = STROKES.some(([, a, z]) => t > a && t < z),
      idle = wet || (t > 3.75 && t < 6.3) ? 0 : 1,
      fr = tr + flow(0.4) * 4 * idle,
      bx4 = tx - sin(fr * rad) * 88 + flow(0.4) * 4 * idle,
      by4 = ty + cos(fr * rad) * 88 + flow(0.52, 1) * 6 * idle - (1 - beat) * 3 * g * idle;
    const next = turn(SKIES, n + 1),
      sky = turn(SKIES, n),
      bend = STROKES.findIndex(([, a, z]) => t > a && t < z) >= 0 ? 10 : 0;
    const bd = S.hair.to(bend, dt);
    set('hair', 'd', `M-11 -62h22q${f(3 + bd)} -14 ${f(-11 + bd)} -30q-14 14 -11 30z`);
    set('hair', 'fill', next);
    set('sky', 'fill', sky);
    STROKES.forEach(([x, a, z], i) => {
      const p = t < a ? 0 : span(t, a, z, 'io');
      set('st' + i, 'd', `M${x} 318V${f(318 + 130 * p)}`);
      set('st' + i, 'stroke', next);
      show('st' + i, p > 0.01);
    });
    sleeve(4, cx - 72, cy + 8, bx4, by4, 66, 62, -1, 46, 36, 31);
    move('h4', bx4, by4, fr);

    /* 5: the note that always comes back */
    let [x5, y5, r5] = noteHand(t);
    const calm = t < 7.8 || t > 10.9 ? 1 : 0;
    y5 += flow(0.38, 2) * 2 * calm - (1 - beat) * 3 * g * calm;
    const held = t > 8.26 && t < 8.6,
      crush = span(t, 8.46, 8.62, 'in'),
      fist = t >= 8.58 && t < 8.98,
      squeeze = t > 8.6 && t < 8.82 ? 1 + 0.14 * sin((t - 8.6) * 60) : 1;
    sleeve(5, cx + 72, cy + 8, x5, y5, 92, 90, 1, 46, 36, 31);
    move('h5', x5, y5, r5, squeeze);
    show('torn', held);
    move('torn', mix(20, -4, crush), mix(-37, -20, crush), 15 * (1 - span(t, 8.26, 8.42, 'out')), 1 - 0.82 * crush, 1 - 0.84 * crush);
    show('fistball', fist);
    move('fistball', 4, -20, (T * 200) % 360, 0.7);
    const fly = t - 8.98;
    show('ball', fly >= 0 && fly < 1.2);
    if (fly >= 0 && fly < 1.2) move('ball', 672 + 170 * fly, 280 - 330 * fly + 800 * fly * fly, 540 * fly, 0.72);
    const steps = [9.62, 9.92, 10.22].map((s) => span(t, s, s + 0.17, 'out')),
      up = t < 8.26 ? 124 : 38 * steps[0] + 32 * steps[1] + 54 * steps[2] * 1,
      buzz = [9.62, 9.92, 10.22].some((s) => t > s - 0.04 && t < s + 0.17);
    move('paper', 621, 432 - up + (t >= 8.26 && t < 9.6 ? 12 : 0));
    show('paper', up > 1);
    S.hop.to(buzz ? -5 : 0, dt);
    set(
      'printer',
      'transform',
      `translate(${f(buzz ? flow(17) * 2.2 : 0)} 0) translate(678 508) scale(${(1 - S.hop.x * 0.004).toFixed(3)} ${(1 + S.hop.x * 0.009).toFixed(3)}) translate(-678 -508)`,
    );
    set('led', 'fill', buzz && flow(9) > 0 ? '#fff' : YELLOW);

    /* 6: coffee */
    const [x6, y6, r6] = mugHand(t);
    sleeve(6, cx + 74, cy + 62, x6, y6, 80, 76, 1, 38, 36, 31);
    move('h6', x6, y6, r6);
  }
  /** Runs up to a moment, so loose parts are already swinging when it shows. */
  const seek = (s: number) => {
    T = s - 1.5;
    was = null;
    while (T < s) {
      T += 1 / 120;
      pose(1 / 120);
    }
  };
  let frame = 0,
    last = 0;
  const run = (now: number) => {
    let dt = min(0.05, (now - last) / 1000);
    last = now;
    while (dt > 0) {
      const h = min(dt, 1 / 120);
      T += h;
      dt -= h;
      pose(h);
    }
    frame = requestAnimationFrame(run);
  };
  const play = () => {
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(run);
      }
    },
    stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
  return { seek, play, stop };
}
