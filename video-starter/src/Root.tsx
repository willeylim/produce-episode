import { Composition } from "remotion";
import { DURATION, Episode01, FPS, ShotLab01 } from "./episode-01";

const WIDTH = 1080;
const HEIGHT = 1920;

export const Root = () => (
  <>
    <Composition id="Episode01" component={Episode01} durationInFrames={Math.ceil(DURATION * FPS)} fps={FPS} width={WIDTH} height={HEIGHT} />
    <Composition id="ShotLab01" component={ShotLab01} durationInFrames={300} fps={FPS} width={WIDTH} height={HEIGHT} defaultProps={{ shot: "hook" }} />
  </>
);
