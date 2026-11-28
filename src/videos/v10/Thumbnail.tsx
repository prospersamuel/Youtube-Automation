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
    <Words lines={[["ONLY 3", false], ["LEFT?", false], ["IT'S A", true], ["LIE.", true]]} size={165} />
    <K.At x={1500} y={430} r={6} s={1.1}>
      <rect x={-210} y={-380} width={420} height={760} rx={50} fill={T.line} />
      <rect x={-185} y={-340} width={370} height={680} rx={30} fill={W_} />
      <circle cx={0} cy={-150} r={100} fill="none" stroke={T.line} strokeWidth={22} />
      <rect x={-170} y={0} width={340} height={90} rx={14} fill={T.accent} />
      <K.Txt y={62} size={46} weight={700} fill={W_}>ONLY 3 LEFT!</K.Txt>
      <K.Txt y={200} size={70} weight={700} fill={T.line}>$199</K.Txt>
    </K.At>
    <Stickman theme={T} outfit="scarf" x={1020} floorY={1160} scale={1.4} pose={poses.phone} expression="wonder" />
    <K.At x={1180} y={420}><K.SweatDrop t={T} /></K.At>
  </>} />
);
