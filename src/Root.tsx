import { Composition } from "remotion";
import { VIDEO } from "./config";
import { calculateMetadata, FluxPromo } from "./FluxPromo";

export const Root = () => (
  <Composition
    id="FluxPromo"
    component={FluxPromo}
    {...VIDEO}
    durationInFrames={900}
    defaultProps={{ scenes: [], music: null }}
    calculateMetadata={calculateMetadata}
  />
);
