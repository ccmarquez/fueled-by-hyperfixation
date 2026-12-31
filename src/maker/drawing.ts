import { mix } from './motion';
import { STROKES } from './timing';

export const INK = '#1f2348';
export const SKIN = '#c8b4ff';
export const TONE = '#a48be8';
export const CLOTH = '#6fe0c4';
export const LOW = '#58d2b3';
export const BACK = '#35b494';
export const FOLD = '#45c0a1';
export const RED = '#ff4b5c';
export const CREAM = '#fff6e6';
export const YELLOW = '#ffd02f';

/** Each time round, the sky is painted over in the next colour, and the next app is ready. */
export const SKIES = ['#3f7bff', '#ff8fb5', '#7d5cff', '#4cc3ff'];
export const APPS = [
  { colour: '#ffd02f', icon: 0 },
  { colour: '#8fc7ff', icon: 1 },
  { colour: '#ff8fb5', icon: 2 },
];
export const ICONS = [
  `<circle r="28" fill="${INK}"/><path d="M-9 -15v30l25 -15z" fill="${YELLOW}"/>`,
  `<path d="M0 -30l9 20 22 2 -17 15 5 22 -19 -12 -19 12 5 -22 -17 -15 22 -2z" fill="${INK}"/>`,
  `<path d="M0 27C-30 6 -30 -24 -13 -24q9 0 13 11q4 -11 13 -11C30 -24 30 6 0 27z" fill="${INK}"/>`,
];

const LINES = ['one', 'last', 'change'];
const BALL = `<path d="M-24 -8L-10 -25L12 -23L26 -6L21 16L3 25L-19 18z" fill="${CREAM}"/><path d="M-10 -25L-2 -6L26 -6L12 -23zM-2 -6L-19 18L3 25z" fill="#e6d9c0"/>`;
const NOTE =
  `<path d="M0 0l9.500 -8l9.500 8l9.500 -8l9.500 8l9.500 -8l9.500 8l9.500 -8l9.500 8l9.500 -8l9.500 8l9.500 -8l9.500 8V124H0z" fill="${CREAM}"/>` +
  LINES.map(
    (w, i) =>
      `<text x="57" y="${32 + i * 29}" text-anchor="middle" font-size="30" font-weight="800" letter-spacing="-.6" fill="${INK}">${w}</text>`,
  ).join('');
/* A closed hand: palm behind what it holds, fingers in front of it. */
const PALM = `<rect x="-20" y="-23" width="40" height="46" rx="19" fill="${SKIN}"/>`;
const FINGERS = `<rect x="-20" y="-20" width="39" height="41" rx="10" fill="${TONE}"/><rect x="-23" y="-21" width="41" height="12.500" rx="6.200" fill="${SKIN}"/><rect x="-25" y="-6.500" width="44" height="12.500" rx="6.200" fill="${SKIN}"/><rect x="-22" y="8" width="39" height="12.500" rx="6.200" fill="${SKIN}"/><rect x="-4" y="-31" width="16" height="27" rx="8" transform="rotate(24 4 -18)" fill="${SKIN}"/>`;
const rays = (n: number, from: number, to: number, name: string) =>
  [...Array(n)].map((_, i) => `<path data-a="${mix(from, to, i / (n - 1))}" class="${name}"/>`).join('');
const eye = (s: string, x: number) =>
  `<clipPath id="ec${s}"><ellipse id="ew${s}" cx="${x}" cy="12"/></clipPath><path d="M${x - 41} 26a41 40 0 0 0 82 0z" fill="${TONE}"/><g clip-path="url(#ec${s})"><rect x="${x - 60}" y="-60" width="120" height="140" fill="#fff"/><g id="pu${s}"><circle r="16" fill="${INK}"/><circle cx="6" cy="-6" r="5" fill="#fff"/></g><path id="lt${s}" fill="${TONE}"/><path id="lb${s}" fill="${SKIN}"/></g>`;

export const drawing = `
<rect x="0" y="322" width="150" height="172" rx="5" fill="${CREAM}"/><clipPath id="cv"><rect x="10" y="332" width="130" height="152"/></clipPath><g clip-path="url(#cv)"><rect id="sky" x="10" y="332" width="130" height="152"/>${STROKES.map((_, i) => `<path id="st${i}" fill="none" stroke-width="47" stroke-linecap="round"/>`).join('')}<circle cx="46" cy="372" r="21" fill="${YELLOW}"/><path d="M10 436Q44 404 80 430T140 420V484H10z" fill="${CLOTH}"/><path d="M10 464Q54 434 140 460V484H10z" fill="#1f9d84"/></g><rect x="12" y="492" width="126" height="13" rx="4" fill="#a65f38"/>
<g id="ball">${BALL}</g>
<g id="printer"><clipPath id="np"><rect x="600" y="200" width="160" height="230"/></clipPath><g clip-path="url(#np)"><g id="paper">${NOTE}</g></g><path d="M602 452a26 26 0 0 1 26 -26h100a26 26 0 0 1 26 26v56H602z" fill="${RED}"/><path d="M602 488h152v20H602z" fill="#d8344a"/><rect x="611" y="425" width="134" height="12" rx="6" fill="${INK}"/><circle id="led" cx="732" cy="462" r="8"/><rect x="620" y="456" width="58" height="12" rx="6" fill="#d8344a"/></g>
<rect x="-3000" y="500" width="7000" height="80" fill="#2b3163"/><rect x="-3000" y="564" width="7000" height="200" fill="${INK}"/>
<g transform="translate(38 536) scale(.8) rotate(70)">${BALL}</g><g transform="translate(452 540) scale(.74)">${BALL}</g><g transform="translate(676 540) scale(.72) rotate(150)">${BALL}</g>
<g transform="translate(-30 0)"><path d="M150 508h150l20 50H130z" fill="${CREAM}"/><g id="sheet"><path d="M150 508h150l20 50H130z" fill="${CREAM}"/><g fill="none" stroke="${INK}" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"><path id="sk0" d="M181 546c0 -6 -12 -9 -12 -19c0 -9 8 -14 18 -14s18 5 18 14c0 10 -12 13 -12 19zM183 552h9"/><path id="sk1" d="M222 520h52M222 533h38M222 546h60"/></g></g></g>
<g><path id="s1" fill="${CLOTH}"/><path id="c1" fill="${BACK}"/><g id="h1">${PALM}<g id="rays" stroke="${CREAM}" stroke-width="11" stroke-linecap="round" transform="translate(0 -102)">${rays(7, -180, 0, 'ray')}</g>
<g transform="translate(0 -102)"><path id="glass" d="M0 -60a60 60 0 0 1 36 108c-8 7 -11 13 -11 21H-25c0 -8 -3 -14 -11 -21A60 60 0 0 1 0 -60z"/><path d="M-14 66V28l-14 -18M14 66V28l14 -18M-14 28h28" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-37 -8a38 38 0 0 1 17 -27" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><rect x="-28" y="66" width="56" height="14" rx="6" fill="${INK}"/><rect x="-23" y="83" width="46" height="34" rx="9" fill="${INK}"/></g>${FINGERS}</g></g>
<g><path id="s2" fill="${CLOTH}"/><path id="c2" fill="${BACK}"/><g id="h2"><g id="sparks" stroke="${CREAM}" stroke-width="9" stroke-linecap="round" transform="translate(0 -76)">${rays(7, -122, 32, 'spark')}</g><rect x="-23" y="-22" width="46" height="50" rx="21" fill="${SKIN}"/><g id="phone"><rect x="-49" y="-164" width="98" height="176" rx="18" fill="#12152e"/><rect x="-49" y="-164" width="92" height="176" rx="18" fill="${INK}"/><clipPath id="scr"><rect x="-41" y="-154" width="76" height="148" rx="10"/></clipPath><g clip-path="url(#scr)"><g id="appA"></g><g id="appB"></g></g></g><rect x="35" y="-60" width="22" height="13" rx="6.500" fill="${SKIN}"/><rect x="35" y="-44" width="24" height="13" rx="6.500" fill="${SKIN}"/><rect x="35" y="-28" width="21" height="13" rx="6.500" fill="${SKIN}"/><rect id="thumb" x="-8" y="-46" width="16" height="52" rx="8" fill="${SKIN}"/></g></g>
<path id="torso" fill="${CLOTH}"/><clipPath id="tc"><path id="kt"/><path id="k1"/><path id="k2"/><path id="k5"/></clipPath><path id="pocket" fill="${LOW}"/><path id="neck" fill="${BACK}"/><path id="cordL" fill="none" stroke="${CREAM}" stroke-width="6.500" stroke-linecap="round"/><path id="cordR" fill="none" stroke="${CREAM}" stroke-width="6.500" stroke-linecap="round"/>
<g><g clip-path="url(#tc)"><path id="d3" fill="${FOLD}"/></g><path id="s3" fill="${CLOTH}"/><path id="c3" fill="${BACK}"/><g id="h3">${PALM}<path d="M0 54l-8 -20h16z" fill="#e3ae72"/><path d="M0 54l-3.500 -9h7z" fill="${INK}"/><rect x="-8" y="-48" width="16" height="83" fill="${YELLOW}"/><rect x="-8" y="-52" width="16" height="8" fill="${CREAM}"/><rect x="-8" y="-64" width="16" height="14" rx="5" fill="${RED}"/>${FINGERS}</g></g>
<g id="head"><g id="tuftA"><path d="M-18 -140C-30 -178 -10 -204 20 -198C4 -190 4 -174 20 -140z" fill="${INK}"/></g><g id="tuftB"><path d="M16 -140C8 -178 34 -196 56 -186C42 -178 42 -164 52 -138z" fill="${INK}"/></g><path d="M-131 6V-20C-131 -104 -78 -152 0 -152S131 -104 131 -20V6z" fill="${INK}"/><path d="M-111 -34C-111 -98 -62 -112 0 -112S111 -98 111 -34V26C111 84 62 122 0 122S-111 84 -111 26z" fill="${SKIN}"/>
<g id="face"><ellipse cx="-74" cy="62" rx="17" ry="10" fill="#e79be0"/><ellipse cx="74" cy="62" rx="17" ry="10" fill="#e79be0"/>${eye('L', -45)}${eye('R', 45)}<ellipse id="nose" cx="0" cy="50" rx="11" ry="8" fill="${TONE}"/><path id="bL" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path id="bR" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
<g id="mo"><clipPath id="mc"><path id="mcp"/></clipPath><rect id="tongue" width="24" rx="12" fill="${RED}"/><path id="lips" fill="#7a1f3d" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><g clip-path="url(#mc)"><rect id="teeth" x="-60" width="120" height="11" fill="#fff"/><ellipse id="inner" rx="19" ry="12" fill="${RED}"/></g></g></g>
<g id="fringe"><path d="M-119 -6C-134 -76 -98 -124 -18 -128C64 -130 130 -92 119 -6C110 -24 107 -46 102 -66C84 -56 64 -60 52 -78C38 -62 12 -60 -6 -78C-24 -60 -54 -56 -70 -72C-84 -56 -106 -34 -119 -6z" fill="${INK}"/></g><path d="M-131 6V-20C-131 -104 -78 -152 0 -152S131 -104 131 -20V6" fill="none" stroke="${RED}" stroke-width="17"/><g id="cupL"><rect x="-154" y="-32" width="46" height="88" rx="22" fill="${RED}"/><rect x="-154" y="-18" width="16" height="60" rx="8" fill="#d8344a"/></g><g id="cupR"><rect x="108" y="-32" width="46" height="88" rx="22" fill="${RED}"/><rect x="138" y="-18" width="16" height="60" rx="8" fill="#d8344a"/></g></g>
<g><g clip-path="url(#tc)"><path id="d4" fill="${FOLD}"/></g><path id="s4" fill="${CLOTH}"/><path id="c4" fill="${BACK}"/><g id="h4">${PALM}<rect x="-6" y="-50" width="12" height="96" rx="6" fill="${CREAM}"/><rect x="-11" y="-62" width="22" height="16" rx="3" fill="${INK}"/><path id="hair" stroke-linejoin="round"/>${FINGERS}</g></g>
<g><g clip-path="url(#tc)"><path id="d5" fill="${FOLD}"/></g><path id="s5" fill="${CLOTH}"/><path id="c5" fill="${BACK}"/><g id="h5">${PALM}<g id="torn">${NOTE}</g><g id="fistball">${BALL}</g>${FINGERS}</g></g>
<g><g clip-path="url(#tc)"><path id="d6" fill="${FOLD}"/></g><path id="s6" fill="${CLOTH}"/><path id="c6" fill="${BACK}"/><g id="h6">${PALM}<path d="M-74 -15h-8a15 15 0 0 0 0 30h8" fill="none" stroke="${CREAM}" stroke-width="10"/><path d="M-76 -30h58v44a17 17 0 0 1 -17 17h-24a17 17 0 0 1 -17 -17z" fill="${CREAM}"/><path d="M-76 -30h58v11h-58z" fill="#8a4b2a"/><g transform="scale(.92)">${FINGERS}</g></g></g>`;
