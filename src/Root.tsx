import React from "react";
import { Composition } from "remotion";
import { EmuWarShort } from "./EmuWarShort";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="EmuWarShort"
      component={EmuWarShort}
      durationInFrames={180}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
