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
export const V10_END = VEND;

const Phone: React.FC<{ t: number; banner: number; bought: number }> = ({ t, banner, bought }) => (
  <g>
    <rect x={-210} y={-380} width={420} height={760} rx={50} fill={T.line} />
    <rect x={-185} y={-340} width={370} height={680} rx={30} fill={WHITE} />
    <circle cx={0} cy={-120} r={110} fill="none" stroke={T.line} strokeWidth={22} />
    <rect x={-135} y={-150} width={50} height={110} rx={20} fill={T.accent2} stroke={T.line} strokeWidth={6} />
    <rect x={85} y={-150} width={50} height={110} rx={20} fill={T.accent2} stroke={T.line} strokeWidth={6} />
    <K.At x={0} y={70} s={pop(t, banner)}>
      <rect x={-170} y={-40} width={340} height={80} rx={14} fill={T.accent} />
      <K.Txt y={16} size={40} weight={700} fill={WHITE}>ONLY 3 LEFT!</K.Txt>
    </K.At>
    <K.At x={0} y={240} s={pop(t, bought)}>
      <rect x={-150} y={-45} width={300} height={90} rx={45} fill={T.accent2} stroke={T.line} strokeWidth={6} />
      <K.Txt y={16} size={44} weight={700} fill={T.line}>BOUGHT</K.Txt>
    </K.At>
  </g>
);

const Shop = (t: number, zoom: number) =>
  room(t, zoom, <>
    {pip(t, 520, [[0, poses.phone], [c("has bought them"), poses.cheer]], t < c("in stock") ? "smile" : "open")}
    <K.At x={1250} y={520} r={4}>
      <Phone t={t} banner={c("in stock")} bought={c("has bought them")} />
    </K.At>
    {pill(t, c("viewing this item"), 1250, 80, "2 people viewing", 520, T.line)}
    {pill(t, c("Only the number"), 520, 160, "Only the number changed", 640, T.accent2)}
  </>);

const Jar: React.FC<{ n: number; x: number }> = ({ n, x }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-170} y={380} width={340} height={440} rx={40} fill="#EAF4F6" stroke={T.line} strokeWidth={8} />
    <rect x={-120} y={340} width={240} height={50} rx={12} fill={T.accent2} stroke={T.line} strokeWidth={6} />
    {Array.from({ length: Math.round(n) }, (_, i) => (
      <circle key={i} cx={-100 + (i % 4) * 66} cy={770 - Math.floor(i / 4) * 66} r={30} fill="#C98B4E" stroke={T.line} strokeWidth={5} />
    ))}
  </g>
);

const Jars = (t: number, zoom: number) => {
  const take = c("taken away");
  const left = 20 - 18 * ramp(t, take, 2);
  return room(t, zoom, <>
    <Jar x={620} n={t < para("And it gets stronger") ? 20 : left} />
    <Jar x={1300} n={2} />
    {pill(t, c("exactly the same"), 960, 120, "Same cookies", 460, T.line)}
    {pill(t, c("as tastier"), 1300, 240, "Rated tastier", 440, T.accent, -3)}
    {pill(t, c("becoming rare"), 620, 240, "Becoming rare = precious", 640, T.accent2, 2)}
  </>);
};

const Everywhere = (t: number, zoom: number) =>
  room(t, zoom, <>
    {pip(t, 260, [[0, poses.think], [c("The goal is always"), aim]], "wonder")}
    {pill(t, c("countdown timer"), 800, 220, "00:09:59", 420, T.accent)}
    {pill(t, c("ends at midnight"), 1350, 220, "Ends at midnight", 520, T.line)}
    {pill(t, c("limited edition"), 800, 360, "Limited edition", 460, T.accent2)}
    {pill(t, c("first hundred"), 1350, 360, "First 100 only", 460, T.accent)}
    {pill(t, c("The timer resets"), 1080, 560, "Timer resets on refresh", 660, T.line, -2)}
    {pill(t, c("decide fast"), 1080, 720, "Decide fast. Think later.", 700, T.accent, 2)}
  </>);

const Closed = (t: number, zoom: number) =>
  room(t, zoom, <>
    {pip(t, 560, [[0, poses.phone], [c("closes the app"), poses.idle], [c("next morning"), poses.cheer]], "smile")}
    {pill(t, c("notices the rush"), 1250, 260, "Notices the rush", 520, T.accent2)}
    {pill(t, c("closes the app"), 1250, 400, "Closes the app", 520, T.line)}
    {pill(t, c("next morning"), 1250, 540, "Next day: forgotten", 580, T.accent)}
  </>);

export const scenes = sequence(
  [
    { at: 0, render: Shop },
    quote(para("Nothing about the headphones"), "IN THIS VIDEO", (t) => pip(t, 260, [[0, aim]], "smile"), [
      { text: "Why scarcity grabs your brain", at: c("why scarcity") },
      { text: "How to stop it spending for you", at: c("how to stop it"), accent: true },
    ], 68),
    title(para("Here's a simple experiment"), 1, ["Less feels", "like more"]),
    { at: para("People are given cookies") - 0.3, render: Jars },
    title(para("There are two reasons"), 2, ["Why your brain", "falls for it"]),
    quote(para("The first is a shortcut"), "THE SHORTCUT", (t) => pip(t, 260, [[0, poses.think]], "wonder"), [
      { text: "Rare must mean good.", at: c("If it's rare") },
      { text: "Easy to exploit.", at: c("easy to exploit"), accent: true },
    ]),
    quote(para("The second reason is freedom"), "FREEDOM", (t) => pip(t, 260, [[0, poses.think]], "sad"), [
      { text: "Losing a choice hurts.", at: c("hate losing choices") },
      { text: "So you want it more.", at: c("you want the thing more"), accent: true },
    ]),
    title(para("Once you know this"), 3, ["Where you see", "it every day"]),
    { at: para("A countdown timer") - 0.3, render: Everywhere },
    list(para("So how do you stay"), "STAY IN CONTROL", (t) => pip(t, 250, [[0, aim]], "smile"), [
      { text: "Notice the rush", at: c("The first move") },
      { text: "Rare, or wanted?", at: c("The second move") },
      { text: "Picture a full shelf", at: c("The third move") },
      { text: "Wait a day", at: c("the fourth move") },
    ]),
    { at: para("Let's go back") - 0.3, render: Closed },
    list(para("So here's what"), "REMEMBER", (t) => pip(t, 250, [[0, aim]], "smile"), [
      { text: "Rare feels valuable", at: c("Rare things feel") },
      { text: "Becoming rare, even more", at: c("Things that are becoming rare") },
      { text: "A pause beats pressure", at: c("the best defence") },
    ]),
    end(),
  ],
  VEND
);
