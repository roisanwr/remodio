import { Config } from "@remotion/cli/config";
import { enableTailwind } from "@remotion/tailwind-v4";

Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
Config.setCrf(18);
// Tanpa ini hasilnya yuvj420p full range; warna bisa bergeser di platform sosial.
Config.setColorSpace("bt709");
Config.setOverwriteOutput(true);
Config.overrideWebpackConfig(enableTailwind);
