import "./index.css";
import { Composition } from "remotion";
import { BiimTemplate } from "./Composition";

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="BiimTemplate"
        component={BiimTemplate}
        durationInFrames={180}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
