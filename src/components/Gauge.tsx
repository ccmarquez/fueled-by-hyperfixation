import block from '../art/block.svg';
import iceLolly from '../art/emoji-ice-lolly.svg';
import lemon from '../art/emoji-lemon.svg';
import killer from '../art/killer.svg';
import blue from '../art/monster-blue.svg';
import red from '../art/monster-red.svg';
import yellow from '../art/monster-yellow.svg';

const CX = 330;
const CY = 300;
const point = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return `${(CX + Math.cos(a) * r).toFixed(1)} ${(CY - Math.sin(a) * r).toFixed(1)}`;
};
/** The scale, from empty (left) to full (right). */
const SCALE = ['#fff6e6', '#6fe0c4', '#ffd02f', '#ff8fb5', '#ff4b5c'];
const STEP = 36;

/** A fuel gauge pushed past full, with somebody from every game around it. */
export default function Gauge() {
  return (
    <svg className="gauge" viewBox="0 0 680 520" aria-hidden>
      <image href={killer} x={-16} y={0} width={176} height={237} transform="rotate(-15 72 120)" />
      <path d={`M${CX - 240} 540V${CY}a240 240 0 0 1 480 0V540z`} fill="#1f2348" />
      {SCALE.map((colour, i) => (
        <path key={colour} d={`M${point(180 - i * STEP, 194)}A194 194 0 0 1 ${point(180 - (i + 1) * STEP + 2.5, 194)}`} fill="none" stroke={colour} strokeWidth={44} />
      ))}
      <text x={CX - 128} y={CY + 26} className="mark">E</text>
      <text x={CX + 132} y={CY + 66} className="mark">F</text>
      <g className="needle" style={{ transformOrigin: `${CX}px ${CY - 6}px` }}>
        <path d={`M${CX + 4} ${CY - 22}L${CX + 206} ${CY + 14}L${CX - 6} ${CY + 14}z`} fill="#fff" />
        <circle cx={CX} cy={CY - 6} r={24} fill="#fff" />
      </g>
      <g>
        <circle cx={CX - 46} cy={CY - 86} r={40} fill="#fff" />
        <circle cx={CX + 46} cy={CY - 86} r={40} fill="#fff" />
        <circle cx={CX - 30} cy={CY - 74} r={13} fill="#1f2348" />
        <circle cx={CX + 62} cy={CY - 74} r={13} fill="#1f2348" />
        <path d={`M${CX - 66} ${CY + 58}h132a66 60 0 0 1-132 0z`} fill="#fff" />
        <path d={`M${CX - 23} ${CY + 56}v62M${CX + 23} ${CY + 56}v62M${CX - 64} ${CY + 82}h128`} stroke="#1f2348" strokeWidth={6} />
      </g>
      <circle cx={556} cy={70} r={50} fill="#d91e63" />
      <circle cx={556} cy={70} r={43} fill="#ff5f98" />
      <image href={lemon} x={520} y={34} width={72} height={72} transform="rotate(18 556 70)" />
      <circle cx={630} cy={162} r={40} fill="#5cb0ea" />
      <circle cx={630} cy={162} r={34} fill="#cfeafc" />
      <image href={iceLolly} x={601} y={133} width={58} height={58} transform="rotate(-20 630 162)" />
      <image href={block} x={-8} y={330} width={194} height={196} />
      <image href={yellow} x={564} y={284} width={108} height={108} transform="rotate(5 618 338)" />
      <image href={red} x={440} y={390} width={128} height={128} />
      <image href={blue} x={552} y={386} width={132} height={132} />
    </svg>
  );
}
