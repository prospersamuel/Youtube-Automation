import React from "react";
import { EndScreen, Other, SectionTitle, WHITE, wavePose } from "../../kit/common";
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
export const V12_END = VEND;

const Office = (t: number, zoom: number) =>
  room(t, zoom, <>
    {pip(t, 520, [[0, poses.idle], [c("Six months later"), poses.slump]], t < c("Six months later") ? "smile" : "sad")}
    <Other theme={T} x={900} pose={t < c("Six months later") ? "wave" : "idle"} outfit="hoodie" />
    {t < c("Six months later") ? (
      <>
        {pill(t, c("praises his work"), 1400, 220, "Praise in every meeting", 640, T.accent2)}
        {pill(t, c("little secrets"), 1400, 360, "Office secrets", 460, T.line)}
        {pill(t, c("really trusts"), 1400, 500, "The one she trusts", 540, T.accent)}
      </>
    ) : (
      <>
        {pill(t, c("half of her work"), 1400, 220, "Doing half her work", 600, T.line)}
        {pill(t, c("stopped talking"), 1400, 360, "Cut off from the team", 620, T.accent2)}
        {pill(t, c("goes quiet"), 1400, 500, "Anxious when she's quiet", 680, T.accent)}
      </>
    )}
  </>);

const Isolation = (t: number, zoom: number) => {
  const k = ramp(t, c("drift away"), 2.5);
  return room(t, zoom, <>
    {pip(t, 700, [[0, poses.idle], [c("drift away"), poses.slump]], t < c("drift away") ? "smile" : "sad")}
    <Other theme={T} x={mix(1050, 1500, k)} />
    <Other theme={T} x={mix(1250, 1700, k)} outfit="hoodie" />
    <Other theme={T} x={mix(380, 120, k)} />
    {pill(t, c("small comments"), 960, 160, "Small comments", 480, T.line)}
    {pill(t, c("untrustworthy"), 960, 290, "Your friends look bad", 600, T.accent2)}
    {pill(t, c("drift away"), 960, 420, "You drift apart", 480, T.accent, -2)}
  </>);
};

const Steps = (t: number, zoom: number) => {
  const at = [c("something tiny"), c("a little bigger"), c("Each step"), c("how far")];
  return room(t, zoom, <>
    {at.map((a, i) => (
      <K.At key={i} x={760 + i * 260} y={880 - (i + 1) * 70} s={pop(t, a)}>
        <rect x={-120} y={0} width={240} height={(i + 1) * 140} fill={i === 3 ? T.accent : T.accent2} stroke={T.line} strokeWidth={6} />
      </K.At>
    ))}
    {pip(t, 300, [[0, poses.idle], [c("how far"), poses.think]], t < c("how far") ? "smile" : "wonder")}
    {pill(t, c("something tiny"), 760, 160, "A tiny ask", 400, T.line)}
    {pill(t, c("a little bigger"), 1150, 160, "A bit bigger", 420, T.accent2)}
    {pill(t, c("how far"), 1450, 290, "How did I get here?", 580, T.accent, -2)}
  </>);
};

const Back = (t: number, zoom: number) =>
  room(t, zoom, <>
    {pip(t, 520, [[0, poses.idle], [c("turns down"), aim]], "smile")}
    <Other theme={T} x={260} />
    <Other theme={T} x={800} outfit="hoodie" />
    {pill(t, c("lunch with"), 1400, 200, "Lunch with the team", 600, T.accent2)}
    {pill(t, c("don't match"), 1400, 340, "Stories don't match", 600, T.line)}
    {pill(t, c("turns down"), 1400, 480, "Says no to extra work", 640, T.accent)}
    {pill(t, c("disappears"), 1400, 620, "Warmth vanishes", 500, T.line, -2)}
  </>);

export const scenes = sequence(
  [
    { at: 0, render: Office },
    quote(para("Pip never decided"), "IN THIS VIDEO", (t) => pip(t, 260, [[0, aim]], "smile"), [
      { text: "The moves manipulators use", at: c("the most common moves") },
      { text: "How to spot them early", at: c("how to spot them"), accent: true },
    ], 68),
    title(para("The first move is warmth"), 1, ["Too much,", "too soon"]),
    quote(para("Big praise"), "WARNING SIGN", (t) => pip(t, 260, [[0, poses.think]], "wonder"), [
      { text: "Big praise. Early trust.", at: c("Big praise") },
      { text: "You lower your guard.", at: c("lower your guard"), accent: true },
    ]),
    quote(para("Kindness itself"), "THE SIGNAL", (t) => pip(t, 260, [[0, aim]], "smile"), [
      { text: "Kindness is fine.", at: c("Kindness itself") },
      { text: "Too intense, too fast is not.", at: c("doesn't match"), accent: true },
    ], 68),
    title(para("The second move is to make"), 2, ["Making you", "dependent"]),
    quote(para("A manipulator wants"), "DEPENDENCE", (t) => pip(t, 260, [[0, poses.think]], "wonder"), [
      { text: "Your only source of approval", at: c("for approval") },
      { text: "More need, more control.", at: c("the more they can ask"), accent: true },
    ], 68),
    title(para("The third move is isolation"), 3, ["Cutting you", "off"]),
    { at: para("It rarely looks") - 0.3, render: Isolation },
    title(para("The fourth move is unpredictability"), 4, ["Hot and", "cold"]),
    quote(para("Warm one day"), "HOT AND COLD", (t) => pip(t, 260, [[0, poses.think]], "sad"), [
      { text: "Warm. Then cold.", at: c("Warm one day") },
      { text: "You chase the warm version.", at: c("win back"), accent: true },
    ]),
    title(para("The fifth move"), 5, ["The favour", "that grows"]),
    { at: para("It starts with something tiny") - 0.3, render: Steps },
    list(para("So how do you protect"), "PROTECT YOURSELF", (t) => pip(t, 250, [[0, aim]], "smile"), [
      { text: "Watch actions over time", at: c("The first move is to watch") },
      { text: "Keep your circle wide", at: c("The second move is to keep") },
      { text: "Notice how you feel", at: c("The third move is to notice") },
      { text: "Practise small refusals", at: c("small refusals") },
    ]),
    { at: para("Let's go back") - 0.3, render: Back },
    list(para("So here's what"), "REMEMBER", (t) => pip(t, 250, [[0, aim]], "smile"), [
      { text: "Too warm, too soon: a signal", at: c("Too much warmth") },
      { text: "Need and isolation = power", at: c("makes you dependent") },
      { text: "Wide circle. Say no.", at: c("wide circle") },
    ]),
    end(),
  ],
  VEND
);
