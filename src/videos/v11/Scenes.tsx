import React from "react";
import { EndScreen, SectionTitle, WHITE, wavePose } from "../../kit/common";
import * as K from "../../kit/props";
import { ListScene, QuoteScene } from "../../kit/scenes";
import { Stage } from "../../kit/Stage";
import { mix, pop, ramp } from "../../kit/time";
import * as S from "../../scenery";
import { poses } from "../../Stickman";
import { aim, cue, Hero, para, pip, sequence, T } from "./shared";

const c = cue.at;
export const NARRATION_END = cue.end("I'll see you there");
export const VEND = NARRATION_END + 10;

const quote = (at: number, tag: string, hero: (t: number) => React.ReactNode, lines: { text: string; at: number; accent?: boolean }[], size?: number) => ({
  at: at - 0.3,
  render: (t: number, zoom: number) => <QuoteScene theme={T} t={t} zoom={zoom} at={at - 0.3} tag={tag} hero={hero(t)} lines={lines} size={size} />,
});
const title = (at: number, n: number, lines: string[]) => ({
  at: at - 0.3,
  render: (t: number, zoom: number) => <SectionTitle theme={T} t={t} zoom={zoom} at={at - 0.3} n={n} lines={lines} />,
});
const list = (at: number, head: string, hero: (t: number) => React.ReactNode, rows: { text: string; at: number }[]) => ({
  at: at - 0.3,
  render: (t: number, zoom: number) => <ListScene theme={T} t={t} zoom={zoom} at={at - 0.3} title={head} hero={hero(t)} rows={rows} />,
});
const end = () => ({
  at: para("If this helped") - 0.3,
  render: (t: number, zoom: number) => <EndScreen theme={T} t={t} zoom={zoom} start={para("If this helped")} hero={<Hero t={t} x={290} pose={wavePose(t)} expression="open" />} />,
});
const pill = (t: number, at: number, x: number, y: number, text: string, w: number, fill: string, r = 0) => (
  <K.At x={x} y={y} s={pop(t, at)} r={r}>
    <K.Pill t={T} text={text} w={w} fill={fill} />
  </K.At>
);
const room = (t: number, zoom: number, front: React.ReactNode) => <Stage theme={T} zoom={zoom} back={<S.RoomShell t={T} />} front={<>{front}</>} />;
void mix; void ramp; void WHITE; void aim; void poses;
export const V11_END = VEND;

const Account = (t: number, zoom: number) =>
  room(t, zoom, <>
    {pip(t, 480, [[0, poses.phone], [c("he stops"), poses.slump]], t < c("about two hundred") ? "smile" : "sad")}
    <K.At x={1250} y={500} s={pop(t, 0.3)}>
      <K.Panel t={T} w={760} h={560} />
      <K.Txt y={-190} size={56} weight={700} fill={T.line}>MY INVESTMENTS</K.Txt>
      <K.At x={0} y={-60} s={pop(t, c("he has put in"))}>
        <K.Txt size={60} fill={T.line}>Put in: $2,400</K.Txt>
      </K.At>
      <K.At x={0} y={50} s={pop(t, c("a little over"))}>
        <K.Txt size={60} fill={T.line}>Worth: $2,600</K.Txt>
      </K.At>
      <K.At x={0} y={180} s={pop(t, c("the reward is about"))}>
        <K.Txt size={76} weight={700} fill={T.accent}>Gain: $200</K.Txt>
      </K.At>
    </K.At>
    {pill(t, 0.5, 480, 140, "$100 a month", 440, T.accent2)}
    {pill(t, c("he stops"), 1250, 870, "Stops investing", 480, T.line, -2)}
  </>);

const Curve = (t: number, zoom: number) => {
  const x0 = 420, x1 = 1760, y0 = 860, y1 = 150;
  const k = ramp(t, para("At the start, this"), c("much faster") - para("At the start, this"), (n) => n);
  const pts = Array.from({ length: 61 }, (_, i) => {
    const u = (i / 60) * k;
    return [mix(x0, x1, u), mix(y0, y1, (Math.pow(1.09, u * 40) - 1) / (Math.pow(1.09, 40) - 1))] as const;
  });
  return room(t, zoom, <>
    <path d={`M${x0} 120 V${y0} H${x1 + 40}`} stroke={T.line} strokeWidth={8} fill="none" />
    <path d={"M" + pts.map(([x, y]) => `${x} ${y}`).join(" L")} stroke={T.accent} strokeWidth={14} fill="none" strokeLinecap="round" />
    <K.Txt x={x1} y={y0 + 70} size={44} weight={700} fill={T.line} anchor="end">YEARS</K.Txt>
    {pill(t, c("almost invisible"), 760, 760, "Feels like nothing", 520, T.line)}
    {pill(t, c("the line bends"), 1180, 560, "Then it bends", 440, T.accent2, -3)}
    {pill(t, c("in a single year"), 860, 300, "One late year > first ten", 680, T.accent2)}
    {pill(t, c("Most of the money"), 860, 420, "Most money arrives at the end", 780, T.accent)}
  </>);
};

const Calm = (t: number, zoom: number) =>
  room(t, zoom, <>
    {pip(t, 480, [[0, poses.idle], [c("leaves it alone"), poses.cheer]], "smile")}
    {pill(t, c("on payday"), 1250, 220, "Invests on payday", 560, T.accent2)}
    {pill(t, c("twice a year"), 1250, 360, "Checks twice a year", 560, T.line)}
    {pill(t, c("leaves it alone"), 1250, 500, "Market drops? Leaves it.", 660, T.accent)}
    {pill(t, c("slow is what"), 1250, 680, "Slow = start of the curve", 680, T.accent2, -2)}
  </>);

export const scenes = sequence(
  [
    { at: 0, render: Account },
    quote(para("What Pip didn't know"), "IN THIS VIDEO", (t) => pip(t, 260, [[0, aim]], "smile"), [
      { text: "How compounding really works", at: c("how compounding really works") },
      { text: "Why people quit too soon", at: c("almost everyone gives up"), accent: true },
    ], 68),
    title(para("Compounding means"), 1, ["The curve nobody", "expects"]),
    { at: para("At the start, this") - 0.3, render: Curve },
    title(para("Here's what surprises"), 2, ["Time does the", "heavy lifting"]),
    quote(para("The most important number"), "THE KEY NUMBER", (t) => pip(t, 260, [[0, poses.think]], "wonder"), [
      { text: "Not how much. Not how good.", at: c("isn't how much") },
      { text: "How long.", at: c("how long you keep going"), accent: true },
    ]),
    quote(para("Someone with average returns"), "TIME WINS", (t) => pip(t, 260, [[0, aim]], "smile"), [
      { text: "Average, for a long time", at: c("Someone with average") },
      { text: "beats brilliant, then quitting.", at: c("far ahead"), accent: true },
    ], 68),
    quote(para("Many of the wealthiest"), "LATE MONEY", (t) => pip(t, 260, [[0, poses.think]], "wonder"), [
      { text: "Most wealth comes late.", at: c("wealthiest investors") },
      { text: "Start early. Never stop.", at: c("never stopped"), accent: true },
    ]),
    title(para("So why do so many"), 3, ["Why people", "quit"]),
    list(para("The first reason is that our brains"), "WHY WE QUIT", (t) => pip(t, 250, [[0, poses.slump]], "sad"), [
      { text: "We think in straight lines", at: c("straight lines") },
      { text: "It's boring", at: c("The second reason is boredom") },
      { text: "Drops feel scary", at: c("The third reason is fear") },
    ]),
    list(para("So how do you get to the steep"), "STAY IN", (t) => pip(t, 250, [[0, aim]], "smile"), [
      { text: "Automate it", at: c("The first move") },
      { text: "Check less", at: c("The second move") },
      { text: "Expect the drops", at: c("The third move") },
      { text: "Think in decades", at: c("the fourth move") },
    ]),
    { at: para("Let's go back") - 0.3, render: Calm },
    list(para("So here's what"), "REMEMBER", (t) => pip(t, 250, [[0, aim]], "smile"), [
      { text: "Rewards hide at the end", at: c("hides its rewards") },
      { text: "Time beats talent", at: c("Time matters more") },
      { text: "Winners don't quit", at: c("who don't quit") },
    ]),
    end(),
  ],
  VEND
);
