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
export const V13_END = VEND;

const Cheap = (t: number, zoom: number) =>
  room(t, zoom, <>
    <S.Desk t={T} x={760} w={520} top={700} />
    <S.Laptop t={T} x={760} y={700} />
    {pip(t, 460, [[0, poses.read], [c("barely anything left"), poses.slump]], t < c("haggle") ? "smile" : "sad")}
    <K.At x={1450} y={250} s={pop(t, 0.4) * 0.8} r={-4}>
      <K.PriceTag t={T} amount="$300" note="cheapest in town" />
    </K.At>
    {pill(t, c("twelve hour days"), 1400, 640, "12-hour days", 420, T.line)}
    {pill(t, c("haggle"), 1400, 770, "Haggling, late payments", 640, T.accent)}
    {pill(t, c("Tripling his price"), 960, 120, "Triple your price?", 560, T.accent2, -2)}
  </>);

const Race = (t: number, zoom: number) => {
  const k = ramp(t, c("whoever is willing"), 3);
  return room(t, zoom, <>
    {[0, 1, 2].map((i) => (
      <K.At key={i} x={500 + i * 450} y={420 + i * 80 * k}>
        <K.PriceTag t={T} amount={["$300", "$250", "$199"][i]} note="" size={80} />
      </K.At>
    ))}
    {pill(t, c("always be someone cheaper"), 640, 140, "Someone is always cheaper", 720, T.line)}
    {pill(t, c("cheap means risky"), 1380, 140, "Cheap looks risky", 520, T.accent, 2)}
  </>);
};

const Cycle = (t: number, zoom: number) => {
  const items = [
    { text: "Higher price", at: c("A higher price brings") },
    { text: "Committed customers", at: c("Committed customers get") },
    { text: "Better results", at: c("Better results bring") },
    { text: "More referrals", at: c("more referrals") },
  ];
  const pos = [[960, 180], [1590, 520], [960, 860], [330, 520]];
  return room(t, zoom, <>
    <circle cx={960} cy={520} r={300} fill="none" stroke={T.line} strokeWidth={8} strokeDasharray="20 20" opacity={pop(t, items[0].at)} />
    {items.map((it, i) => pill(t, it.at, pos[i][0], pos[i][1], it.text, 470, i % 2 ? T.accent2 : T.accent))}
    {pill(t, c("in reverse"), 960, 520, "Cheap: same cycle, backwards", 600, T.line, -3)}
  </>);
};

const Back = (t: number, zoom: number) =>
  room(t, zoom, <>
    {pip(t, 460, [[0, poses.idle], [c("earns more"), poses.cheer]], "smile")}
    <K.At x={1450} y={300} s={pop(t, c("triples his price"))} r={-4}>
      <K.PriceTag t={T} amount="$900" note="fast + 3 months support" />
    </K.At>
    <Other theme={T} x={880} pose={t < c("say yes faster") ? "idle" : "cheer"} outfit="hoodie" />
    {pill(t, c("say yes faster"), 1450, 600, "Yes faster, pay on time", 640, T.accent2)}
    {pill(t, c("works fewer hours"), 1450, 740, "Fewer hours, better work", 680, T.accent)}
  </>);

export const scenes = sequence(
  [
    { at: 0, render: Cheap },
    quote(para("It sounds like the fastest"), "IN THIS VIDEO", (t) => pip(t, 260, [[0, aim]], "smile"), [
      { text: "Why charging more can win", at: c("why charging more") },
      { text: "Why cheapest is a trap", at: c("usually a trap"), accent: true },
    ], 68),
    title(para("When you compete on price"), 1, ["The race to", "the bottom"]),
    { at: c("whoever is willing") - 0.3, render: Race },
    title(para("Here's the part most"), 2, ["Price changes", "the customer"]),
    quote(para("Customers who pick the cheapest"), "CHEAPEST BUYERS", (t) => pip(t, 260, [[0, poses.think]], "sad"), [
      { text: "Most demanding. Least loyal.", at: c("most demanding") },
      { text: "First to leave.", at: c("first to leave"), accent: true },
    ]),
    quote(para("Customers who pay more"), "PREMIUM BUYERS", (t) => pip(t, 260, [[0, aim]], "smile"), [
      { text: "The problem matters to them.", at: c("really matters") },
      { text: "Better customers.", at: c("brings in better customers"), accent: true },
    ]),
    title(para("There's a second effect"), 3, ["Price changes", "the result"]),
    quote(para("People who pay more tend"), "COMMITMENT", (t) => pip(t, 260, [[0, poses.pump]], "open"), [
      { text: "Pay more, commit more.", at: c("people commit") },
      { text: "More money, better delivery.", at: c("afford to deliver more"), accent: true },
    ], 68),
    title(para("Put it together"), 4, ["The good", "cycle"]),
    { at: para("A higher price brings") - 0.3, render: Cycle },
    list(para("So how do you actually"), "CHARGE MORE", (t) => pip(t, 250, [[0, aim]], "smile"), [
      { text: "Make the offer better", at: c("The first move") },
      { text: "Sell the result", at: c("The second move") },
      { text: "New customers first", at: c("The third move") },
      { text: "Let some say no", at: c("the fourth move") },
    ]),
    { at: para("Let's go back") - 0.3, render: Back },
    list(para("So here's what"), "REMEMBER", (t) => pip(t, 250, [[0, aim]], "smile"), [
      { text: "Cheapest never wins", at: c("Being the cheapest") },
      { text: "Price picks customers", at: c("Your price chooses") },
      { text: "Higher price, better offer", at: c("backed by a better offer") },
    ]),
    end(),
  ],
  VEND
);
