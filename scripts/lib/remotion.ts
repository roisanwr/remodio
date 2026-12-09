import { bundle } from "@remotion/bundler";
import { enableTailwind } from "@remotion/tailwind-v4";
import path from "node:path";
import { ROOT } from "./common";

/** API programatik tidak membaca remotion.config.ts, jadi diatur lagi di sini. */
export const bundleProject = () =>
  bundle({
    entryPoint: path.join(ROOT, "src", "index.ts"),
    webpackOverride: enableTailwind,
  });
