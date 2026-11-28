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
// Viewer stake: charge more, earn more.
export const V13Thumb: React.FC = () => (
  <Stage theme={T} back={<Back />} front={<>
    <Words lines={[["CHARGE", false], ["3X", true], ["MORE.", false]]} size={190} />
    <K.At x={1180} y={260} r={-6} s={0.9}>
      <K.PriceTag t={T} amount="$300" note="" />
      <path d="M-170 -40 L170 40" stroke={T.accent} strokeWidth={18} strokeLinecap="round" />
    </K.At>
    <K.At x={1620} y={260} r={5} s={1.2}><K.PriceTag t={T} amount="$900" note="" /></K.At>
    <Stickman theme={T} outfit="scarf" x={1300} floorY={1160} scale={1.4} pose={poses.cheer} expression="open" />
    <CashStack theme={T} x={1700} y={1000} n={8} w={260} />
  </>} />
);
