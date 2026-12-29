// Writes the README's meter and the picture it is cut from (`make readme`).
// Needs web/widget.js, which web/build.mjs generates.
import { readFileSync, writeFileSync } from "node:fs";
import { tubesSVG, withMeter } from "./readme-meter.js";

const readme = new URL("../README.md", import.meta.url);
writeFileSync(new URL("../assets/tubes.svg", import.meta.url), tubesSVG());
writeFileSync(readme, withMeter(readFileSync(readme, "utf8")));
