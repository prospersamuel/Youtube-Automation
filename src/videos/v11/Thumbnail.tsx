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
// Viewer stake: quitting early costs you the money at the end of the curve.
export const V11Thumb: React.FC = () => {
  const pts = Array.from({ length: 41 }, (_, i) => { const u = i / 40; return `${1220 + u * 600} ${960 - ((Math.pow(1.1, u * 40) - 1) / (Math.pow(1.1, 40) - 1)) * 700}`; });
  return (
    <Stage theme={T} back={<Back />} front={<>
      <Words lines={[["QUITTING", false], ["COSTS", false], ["MILLIONS.", true]]} size={170} />
      <path d={"M" + pts.join(" L")} stroke={T.line} strokeWidth={18} fill="none" strokeLinecap="round" />
      <CashStack theme={T} x={1760} y={270} n={7} w={240} />
      <Stickman theme={T} outfit="scarf" x={1020} floorY={1160} scale={1.25} pose={poses.walk} expression="sad" />
      <K.At x={1420} y={860} r={-4}><K.Pill t={T} text="MOST QUIT HERE" w={440} fill={T.accent} /></K.At>
    </>} />
  );
};
