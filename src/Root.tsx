import React from "react";
import { Composition, Still } from "remotion";
import "@fontsource/fredoka/500.css";
import "@fontsource/fredoka/600.css";
import "@fontsource/fredoka/700.css";
import { FPS } from "./kit/time";
import { V01, V01_END } from "./videos/v01";
import { V01Thumb } from "./videos/v01/Thumbnail";
import { V02, V02_END } from "./videos/v02";
import { V02Thumb } from "./videos/v02/Thumbnail";
import { V03, V03_END } from "./videos/v03";
import { V03Thumb } from "./videos/v03/Thumbnail";
import { V04, V04_END } from "./videos/v04";
import { V04Thumb, V04ThumbB } from "./videos/v04/Thumbnail";
import { V05, V05_END } from "./videos/v05";
import { V05Thumb } from "./videos/v05/Thumbnail";
import { V06, V06_END } from "./videos/v06";
import { V06Thumb } from "./videos/v06/Thumbnail";
import { V07, V07_END } from "./videos/v07";
import { V07Thumb } from "./videos/v07/Thumbnail";
import { V08, V08_END } from "./videos/v08";
import { V08Thumb } from "./videos/v08/Thumbnail";
import { V09, V09_END } from "./videos/v09";
import { V09Thumb } from "./videos/v09/Thumbnail";
import { V10, V10_END } from "./videos/v10";
import { V10Thumb } from "./videos/v10/Thumbnail";
import { V11, V11_END } from "./videos/v11";
import { V11Thumb } from "./videos/v11/Thumbnail";
import { V12, V12_END } from "./videos/v12";
import { V12Thumb } from "./videos/v12/Thumbnail";
import { V13, V13_END } from "./videos/v13";
import { V13Thumb } from "./videos/v13/Thumbnail";
import { V14, V14_END } from "./videos/v14";
import { V14Thumb } from "./videos/v14/Thumbnail";

export const Root: React.FC = () => (
  <>
    <Composition id="V01" component={V01} durationInFrames={Math.round(V01_END * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="V02" component={V02} durationInFrames={Math.round(V02_END * FPS)} fps={FPS} width={1920} height={1080} />
    <Still id="V01Thumb" component={V01Thumb} width={1920} height={1080} />
    <Still id="V02Thumb" component={V02Thumb} width={1920} height={1080} />
    <Composition id="V03" component={V03} durationInFrames={Math.round(V03_END * FPS)} fps={FPS} width={1920} height={1080} />
    <Still id="V03Thumb" component={V03Thumb} width={1920} height={1080} />
    <Composition id="V04" component={V04} durationInFrames={Math.round(V04_END * FPS)} fps={FPS} width={1920} height={1080} />
    <Still id="V04Thumb" component={V04Thumb} width={1920} height={1080} />
    <Still id="V04ThumbB" component={V04ThumbB} width={1920} height={1080} />
    <Composition id="V05" component={V05} durationInFrames={Math.round(V05_END * FPS)} fps={FPS} width={1920} height={1080} />
    <Still id="V05Thumb" component={V05Thumb} width={1920} height={1080} />
    <Composition id="V06" component={V06} durationInFrames={Math.round(V06_END * FPS)} fps={FPS} width={1920} height={1080} />
    <Still id="V06Thumb" component={V06Thumb} width={1920} height={1080} />
    <Composition id="V07" component={V07} durationInFrames={Math.round(V07_END * FPS)} fps={FPS} width={1920} height={1080} />
    <Still id="V07Thumb" component={V07Thumb} width={1920} height={1080} />
    <Composition id="V08" component={V08} durationInFrames={Math.round(V08_END * FPS)} fps={FPS} width={1920} height={1080} />
    <Still id="V08Thumb" component={V08Thumb} width={1920} height={1080} />
    <Composition id="V09" component={V09} durationInFrames={Math.round(V09_END * FPS)} fps={FPS} width={1920} height={1080} />
    <Still id="V09Thumb" component={V09Thumb} width={1920} height={1080} />
    <Composition id="V10" component={V10} durationInFrames={Math.round(V10_END * FPS)} fps={FPS} width={1920} height={1080} />
    <Still id="V10Thumb" component={V10Thumb} width={1920} height={1080} />
    <Composition id="V11" component={V11} durationInFrames={Math.round(V11_END * FPS)} fps={FPS} width={1920} height={1080} />
    <Still id="V11Thumb" component={V11Thumb} width={1920} height={1080} />
    <Composition id="V12" component={V12} durationInFrames={Math.round(V12_END * FPS)} fps={FPS} width={1920} height={1080} />
    <Still id="V12Thumb" component={V12Thumb} width={1920} height={1080} />
    <Composition id="V13" component={V13} durationInFrames={Math.round(V13_END * FPS)} fps={FPS} width={1920} height={1080} />
    <Still id="V13Thumb" component={V13Thumb} width={1920} height={1080} />
    <Composition id="V14" component={V14} durationInFrames={Math.round(V14_END * FPS)} fps={FPS} width={1920} height={1080} />
    <Still id="V14Thumb" component={V14Thumb} width={1920} height={1080} />
  </>
);
