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
export const V14_END = VEND;

const Note: React.FC<{ lines: string[] }> = ({ lines }) => (
  <g>
    <rect x={-210} y={-170} width={420} height={340} fill="#F7D774" stroke={T.line} strokeWidth={6} />
    <K.Txt y={-90} size={50} weight={700} fill={T.accent}>MY GOAL</K.Txt>
    {lines.map((l, i) => (
      <K.Txt key={i} y={-10 + i * 70} size={44} weight={700} fill={T.line}>{l}</K.Txt>
    ))}
  </g>
);

const Dream = (t: number, zoom: number) =>
  room(t, zoom, <>
    {pip(t, 520, [[0, poses.think], [c("still in the same job"), poses.slump]], t < c("still in the same job") ? "wonder" : "sad")}
    <K.At x={1300} y={300} s={pop(t, 0.4)}>
      <K.Panel t={T} w={620} h={200} />
      <K.Txt x={0} y={20} size={60} weight={700} fill={T.line}>MY OWN BUSINESS</K.Txt>
    </K.At>
    {pill(t, c("Every new year"), 1300, 560, "This year! (again)", 520, T.accent2)}
    {pill(t, c("still in the same job"), 1300, 700, "Years later: same job", 600, T.accent, -2)}
  </>);

const Exact = (t: number, zoom: number) => {
  const rows = [
    ["More money", "An exact amount", c("a specific amount")],
    ["Someday", "An exact date", c("a specific date")],
    ["My own business", "What, and for whom", c("and to whom")],
  ] as const;
  return room(t, zoom, <>
    {pip(t, 230, [[0, aim]], "smile")}
    {rows.map(([a, b, at], i) => (
      <g key={i}>
        <K.At x={760} y={260 + i * 190} s={pop(t, at - 1)}>
          <K.Pill t={T} text={a} w={460} fill={T.line} />
          <path d={`M-200 0 L${-200 + 400 * ramp(t, at - 0.3, 0.4)} 0`} stroke={T.accent} strokeWidth={12} strokeLinecap="round" />
        </K.At>
        {pill(t, at, 1400, 260 + i * 190, b, 560, T.accent2)}
      </g>
    ))}
    {pill(t, c("gives it a target"), 1080, 880, "Now your mind has a target", 760, T.accent, -2)}
  </>);
};

const Daily = (t: number, zoom: number) =>
  room(t, zoom, <>
    {pip(t, 520, [[0, poses.read]], "smile")}
    <K.At x={1250} y={420} r={-4} s={pop(t, c("Write it down"))}>
      <Note lines={["Exact.", "Dated.", "Every day."]} />
    </K.At>
    {pill(t, c("in the morning"), 1650, 560, "Morning", 360, T.accent2)}
    {pill(t, c("again at night"), 1650, 680, "And night", 360, T.line)}
  </>);

const Back = (t: number, zoom: number) =>
  room(t, zoom, <>
    {pip(t, 460, [[0, poses.read], [c("By July"), poses.cheer]], "smile")}
    <K.At x={1350} y={260} r={-4} s={pop(t, c("paying customers"))}>
      <Note lines={["10 customers", "by end of June"]} />
    </K.At>
    {pill(t, c("evenings a week"), 1350, 540, "Two evenings a week", 600, T.accent2)}
    {pill(t, c("changes it"), 1350, 660, "Plan failed. Changed it.", 640, T.line)}
    {pill(t, c("By July"), 1350, 780, "July: 12 customers", 560, T.accent, -2)}
  </>);

export const scenes = sequence(
  [
    { at: 0, render: Dream },
    quote(para("Pip doesn't lack desire"), "IN THIS VIDEO", (t) => pip(t, 260, [[0, aim]], "smile"), [
      { text: "Why wanting isn't enough", at: c("why wanting something") },
      { text: "How a wish becomes real", at: c("turn a wish"), accent: true },
    ], 68),
    title(para("Almost everyone wants"), 1, ["A wish is", "not a plan"]),
    quote(para("But most of that wanting"), "A WISH", (t) => pip(t, 260, [[0, poses.think]], "wonder"), [
      { text: "Vague. No date.", at: c("It's vague") },
      { text: "Asks nothing of you today.", at: c("asks nothing of you"), accent: true },
    ], 68),
    quote(para("The difference between"), "THE DIFFERENCE", (t) => pip(t, 260, [[0, aim]], "smile"), [
      { text: "Not how strongly you feel it", at: c("how strongly") },
      { text: "but how clearly you define it.", at: c("how clearly"), accent: true },
    ], 64),
    title(para("The first step"), 2, ["Make it", "exact"]),
    { at: para("Not more money") - 0.3, render: Exact },
    title(para("The second step"), 3, ["Decide what", "you'll give"]),
    quote(para("Nothing comes for free"), "THE PRICE", (t) => pip(t, 260, [[0, poses.think]], "wonder"), [
      { text: "Every result has a price.", at: c("Every result costs") },
      { text: "Time. Comfort. Evenings.", at: c("comfort money"), accent: true },
    ]),
    quote(para("Most people skip"), "THE TRAP", (t) => pip(t, 260, [[0, poses.think]], "sad"), [
      { text: "They never decide the price.", at: c("never decide on the price") },
      { text: "So they back away.", at: c("they back away"), accent: true },
    ], 68),
    title(para("The third step"), 4, ["A plan you", "start now"]),
    quote(para("The plan doesn't have"), "THE PLAN", (t) => pip(t, 260, [[0, poses.pump]], "open"), [
      { text: "First plans are usually wrong.", at: c("usually wrong") },
      { text: "Start anyway.", at: c("something to improve"), accent: true },
    ], 68),
    title(para("The fourth step"), 5, ["Keep it in", "front of you"]),
    { at: para("Write it down") - 0.3, render: Daily },
    title(para("And the final step"), 6, ["Persistence"]),
    quote(para("Plans will fail"), "PERSISTENCE", (t) => pip(t, 260, [[0, aim]], "smile"), [
      { text: "Plans fail.", at: c("Plans will fail") },
      { text: "Change the plan, not the goal.", at: c("give up the goal"), accent: true },
    ], 68),
    quote(para("Desire starts"), "THE ENGINE", (t) => pip(t, 260, [[0, poses.pump]], "open"), [
      { text: "Desire starts it.", at: c("Desire starts") },
      { text: "Persistence keeps it running.", at: c("keeps it running"), accent: true },
    ], 68),
    { at: para("Let's go back") - 0.3, render: Back },
    quote(para("He didn't want it more"), "WHAT CHANGED", (t) => pip(t, 260, [[0, poses.cheer]], "open"), [
      { text: "Same desire.", at: c("didn't want it more") },
      { text: "He started deciding.", at: c("started deciding"), accent: true },
    ]),
    list(para("So here's what"), "REMEMBER", (t) => pip(t, 250, [[0, aim]], "smile"), [
      { text: "A wish is vague, a goal exact", at: c("A wish is vague") },
      { text: "Decide what you'll give", at: c("decide what you'll give") },
      { text: "Don't stop", at: c("who don't stop") },
    ]),
    end(),
  ],
  VEND
);
