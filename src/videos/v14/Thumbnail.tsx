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
// Viewer stake: your wishes never happen; decide instead (goal visuals, no money).
export const V14Thumb: React.FC = () => (
  <Stage theme={T} back={<Back />} front={<>
    <Words lines={[["STOP", false], ["WISHING.", true]]} size={210} />
    <K.At x={1420} y={220} r={-6}>
      <ellipse rx={220} ry={130} fill={W_} stroke={T.line} strokeWidth={6} strokeDasharray="18 14" />
      <K.Txt y={18} size={56} weight={700} fill={T.line} opacity={0.5}>SOMEDAY...</K.Txt>
      <path d="M-200 -110 L200 110" stroke={T.accent} strokeWidth={18} strokeLinecap="round" />
    </K.At>
    <K.At x={1660} y={640} r={6}>
      <rect x={-200} y={-170} width={400} height={340} fill="#F7D774" stroke={T.line} strokeWidth={6} />
      <K.Txt y={-90} size={50} weight={700} fill={T.accent}>MY GOAL</K.Txt>
      <K.Txt y={-10} size={44} weight={700} fill={T.line}>10 CLIENTS</K.Txt>
      <K.Txt y={60} size={44} weight={700} fill={T.line}>BY 30 JUNE</K.Txt>
      <path d="M-60 110 L-20 150 L60 80" stroke={T.accent} strokeWidth={14} fill="none" strokeLinecap="round" />
    </K.At>
    <Stickman theme={T} outfit="scarf" x={1180} floorY={1160} scale={1.4} pose={{ ...poses.point, armF: [100, 120] }} expression="open" />
  </>} />
);
