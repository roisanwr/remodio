/** npm run check -- <slug> */
import { buildPlan, captionText, FPS, splitWords } from "../src/explainer/timing";
import { buildProps, readStoryboard, slugFromArgs } from "./lib/common";
import { checkRules, formatFindings } from "./lib/rules";

const slug = slugFromArgs();
const props = buildProps(slug, readStoryboard(slug));
const findings = checkRules(props);
const words = props.scenes.reduce((n, s) => n + splitWords(captionText(s)).length, 0);
const seconds = buildPlan(props).durationInFrames / FPS;
const measured = Object.keys(props.suara).length === props.scenes.length;

console.log(
  `${props.scenes.length} scene, ${words} kata, ${seconds.toFixed(1)} dtk (${measured ? "dari audio" : "perkiraan"})`,
);
console.log(findings.length ? formatFindings(findings) : "Semua aturan lolos.");
process.exit(findings.some((f) => f.level === "error") ? 1 : 0);
