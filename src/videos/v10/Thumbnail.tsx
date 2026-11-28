import React from "react";
import { CashStack, Other } from "../../kit/common";
import * as K from "../../kit/props";
import { Stage } from "../../kit/Stage";
import { Stickman, poses } from "../../Stickman";
import { T } from "./shared";
void CashStack; void Other;
const W_ = "#FFFDF8";
void W_;
const Words: React.FC<{ lines: [string, boolean][]; size?: number }> = ({ lines, size = 180 }) => (
  <>
    {lines.map(([w, a], i) => (
      <K.Txt key={i} x={70} y={250 + i * size * 1.15} size={size} weight={700} fill={a ? T.accent : T.line} anchor="start">
        {w}
      </K.Txt>
    ))}
  </>
);
const Back: React.FC = () => (
  <>
    <rect x={-60} y={-60} width={2040} height={1200} fill="url(#wall)" />
    <circle cx={1450} cy={560} r={560} fill={T.accent2} />
  </>
);
// Viewer stake: the "only 3 left" rush is spending your money.
export const V10Thumb: React.FC = () => (
  <Stage theme={T} back={<Back />} front={<>
    <Words lines={[["YOU", false], ["DIDN'T", false], ["NEED IT.", true]]} size={190} />
    <K.At x={1420} y={400} r={6} s={0.85}>
      <rect x={-210} y={-380} width={420} height={760} rx={50} fill={T.line} />
      <rect x={-185} y={-340} width={370} height={680} rx={30} fill={W_} />
      <path d="M-105 -130 A105 105 0 0 1 105 -130" fill="none" stroke={T.line} strokeWidth={24} strokeLinecap="round" />
      <rect x={-150} y={-160} width={70} height={130} rx={28} fill={T.accent2} stroke={T.line} strokeWidth={8} />
      <rect x={80} y={-160} width={70} height={130} rx={28} fill={T.accent2} stroke={T.line} strokeWidth={8} />
      <K.Txt x={0} y={-290} size={40} weight={700} fill={T.line}>HEADPHONES</K.Txt>
      <rect x={-170} y={0} width={340} height={90} rx={14} fill={T.accent} />
      <K.Txt y={62} size={46} weight={700} fill={W_}>ONLY 3 LEFT!</K.Txt>
      <K.Txt x={0} y={180} size={70} weight={700} fill={T.line}>$199</K.Txt>
      <rect x={-140} y={225} width={280} height={80} rx={40} fill={T.accent2} stroke={T.line} strokeWidth={6} />
      <K.Txt x={0} y={280} size={42} weight={700} fill={W_}>BUY NOW</K.Txt>
    </K.At>
    <Stickman theme={T} outfit="scarf" x={1020} floorY={1160} scale={1.4} pose={poses.phone} expression="wonder" />
    <K.At x={1180} y={420}><K.SweatDrop t={T} /></K.At>
    <K.At x={1740} y={640} r={-8}>
      <path d="M-130 -260 H130 V240 l-26 20 -26 -20 -26 20 -26 -20 -26 20 -26 -20 -26 20 -26 -20 -26 20 -26 -20 Z" fill={W_} stroke={T.line} strokeWidth={6} />
      <K.Txt x={0} y={-190} size={40} weight={700} fill={T.line}>RECEIPT</K.Txt>
      {["$199", "$49", "$89", "$65"].map((a, i) => <K.Txt key={i} x={0} y={-110 + i * 70} size={46} fill={T.line}>{a}</K.Txt>)}
      <K.Txt x={0} y={200} size={52} weight={700} fill={T.accent}>$402</K.Txt>
    </K.At>
  </>} />
);
