import { Config } from "@remotion/cli/config";

Config.setEntryPoint("src/index.ts");
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(95);
// Three.js butuh WebGL; "angle" memakai GPU laptop.
Config.setChromiumOpenGlRenderer("angle");
// Nama folder proyek mengandung "#", yang merusak lazy compilation milik webpack di Studio.
Config.overrideWebpackConfig((config) => ({
  ...config,
  experiments: { ...config.experiments, lazyCompilation: false },
}));
