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
// Viewer stake: someone may be pulling YOUR strings.
export const V12Thumb: React.FC = () => (
  <Stage theme={T} back={<Back />} front={<>
    <Words lines={[["ARE YOU", false], ["BEING", false], ["USED?", true]]} size={180} />
    <rect x={1100} y={110} width={640} height={30} rx={15} fill="#8A5A2B" stroke={T.line} strokeWidth={6} />
    {[1180, 1330, 1500, 1660].map((x, i) => (
      <line key={i} x1={x} y1={140} x2={[1290, 1330, 1520, 1500][i]} y2={[640, 470, 560, 900][i]} stroke={T.line} strokeWidth={5} />
    ))}
    <Stickman theme={T} outfit="scarf" x={1400} floorY={1160} scale={1.45} pose={poses.slump} expression="sad" />
    <Other theme={T} x={1700} scale={1.2} pose="wave" outfit="hoodie" />
  </>} />
);
