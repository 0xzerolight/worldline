// The README's meter: a Mermaid diagram restyled into the tubes, since GitHub's
// Mermaid is the one place in a README where CSS can react to a press.
// There is no script. Four layers per tube, all cut from one image of every digit:
//   value     its digits run only while the meter is pressed and freeze on release,
//             so how long you press picks the number
//   start     shows 1.048596 until the first press removes it for good; the digits
//             under it also run while the pointer is over it, as a short press alone
//             lasts only a few frames and would leave few first numbers to land on
//   scramble  steps through digits after the release, then uncovers the value,
//             left to right, with the widget's timing
//   held      covers the running digits while the meter is pressed
// Mermaid 13 drops `themeCSS`. The labels alone then still read 1.048596, one per box.
import { Worldline } from "./widget.js";
import { defsInner, tubeId, METER_W, TUBE_W, TUBE_H, GAP, PAD } from "./svg.js";
import { SCRAMBLE_MS, LOCK_STEP_MS } from "./readme-svg.js";

const START = "<!-- meter: written by `make readme` from web/readme-meter.js -->", END = "<!-- /meter -->";
const IMAGE = "https://raw.githubusercontent.com/0xzerolight/worldline/main/assets/tubes.svg";
const TICK_MS = 45;
const M = 40;   // room around each tube in the image, for the glow
const CELL_W = TUBE_W + 2 * M, CELL_H = TUBE_H + 2 * M;
const ROW = 10 * CELL_W;
// GitHub lays its pan and zoom buttons over the right edge: leave them a margin, and
// on narrow screens, where the buttons are relatively wider, move over, then shrink.
const SIDE = 140, NARROW = 0.85;

// Milliseconds for one run through the digits: no common rhythm between the tubes,
// and short enough that a normal click takes every one of them round at least once.
const RUN_MS = [610, 0, 53, 59, 67, 71, 79, 83];

const n = v => +v.toFixed(2);

// Every tube in a grid: 0-9, then the decimal point and the unlit tube.
export function tubesSVG() {
    const cell = (ch, x, y) =>
        `<svg x="${x * CELL_W}" y="${y * CELL_H}" width="${CELL_W}" height="${CELL_H}" viewBox="${-M} ${-M} ${CELL_W} ${CELL_H}"><use href="#${tubeId(ch)}"/></svg>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${ROW}" height="${2 * CELL_H}" viewBox="0 0 ${ROW} ${2 * CELL_H}">` +
        `<defs>${defsInner()}</defs>${[..."0123456789"].map((d, i) => cell(d, i, 0)).join("")}${cell(".", 0, 1)}${cell(" ", 1, 1)}</svg>\n`;
}

export function meterBlock(value = Worldline.EGG) {
    const V = " .nodeLabel::before", P = " p", S = " .nodeLabel::after", H = " .label div::after";
    // Double quotes only: Mermaid rewrites single quotes, which breaks the JSON.
    const layer = `content:"";position:absolute;left:${-M}px;top:${-M}px;width:${CELL_W}px;height:${CELL_H}px;` +
        `pointer-events:none;background:url(${IMAGE}) 0 0/${ROW}px ${2 * CELL_H}px`;
    let css = `.node rect{display:none}.nodes{--s:1;--x:0px;cursor:pointer}.node .label{transform:none!important}` +
        `.node{transform:translate(calc(var(--x) + var(--i)*var(--s)*${n(TUBE_W + GAP)}px),0px) scale(var(--s))!important}` +
        // The first box, unseen, spans the whole picture: it sets the diagram's size.
        `.node:nth-child(1) rect{display:block;opacity:0;pointer-events:none;x:calc((${-SIDE}px - var(--x))/var(--s));y:calc(${-PAD}px/var(--s));` +
        `width:calc(${n(METER_W + 2 * SIDE)}px/var(--s));height:calc(${TUBE_H + 2 * PAD}px/var(--s))}` +
        `@media (max-width:800px){.nodes{--x:${PAD - SIDE}px}}@media (max-width:500px){.nodes{--s:${NARROW}}}` +
        `.node foreignObject{width:${TUBE_W}px;height:${TUBE_H}px;overflow:visible}` +
        `.node foreignObject div{display:block!important;position:relative}` +
        `.nodeLabel{position:relative;display:block;width:${TUBE_W}px;height:${TUBE_H}px;color:transparent;user-select:none;-webkit-user-select:none}` +
        `.node${P}{position:absolute;inset:0;margin:0;z-index:1;animation:gone 1ms forwards paused}` +
        `.node${V},.node${P}::before,.node${S},.node${H}{${layer}}.node${S}{z-index:2}.node${H}{z-index:3}` +
        `.node${V}{animation:run 1s steps(10) infinite paused}` +
        `.nodes:active${V},.nodes:active${P}{animation-play-state:running!important}` +
        // Not on touch screens, where a tapped element stays hovered after it is gone.
        `@media (hover:hover){.nodes:has(p:hover)${V}{animation-play-state:running!important}}` +
        `.node${S},.node${H}{opacity:0}` +
        `@keyframes run{from{background-position-x:0px}to{background-position-x:${-ROW}px}}` +
        `@keyframes field{0%,84%{background-position-x:0px}85%,100%{background-position-x:${-CELL_W}px}}` +
        `@keyframes gone{to{opacity:0;visibility:hidden;pointer-events:none}}`;
    let pressed = "";
    [...value].forEach((ch, i) => {
        const at = `.node:nth-child(${i + 1})`;
        css += `${at}{--i:${i}}`;
        if (ch === ".") {
            css += `${at}${V}{animation:none;opacity:1!important;background-position:0 ${-CELL_H}px}${at}${P}::before,${at}${S},${at}${H}{display:none}`;
            return;
        }
        const run = RUN_MS[i], lock = SCRAMBLE_MS + i * LOCK_STEP_MS, steps = Math.round(lock / TICK_MS);
        // The leading digit is 0 or 1 only, the two attractor fields.
        css += `${at}${V}{${i === 0 ? "animation-name:field;animation-timing-function:step-end;" : ""}animation-duration:${run}ms;` +
            `transition:opacity 1ms linear ${lock}ms}${at}${P}::before{background-position-x:${-ch * CELL_W}px}` +
            `${at}${S}{transition:opacity 1ms linear ${lock}ms,background-position-x ${lock}ms steps(${steps})}`;
        // Three or seven digits per step, so the run never counts up or down.
        const from = (i % 2 ? 3 : 7) * steps + i;
        css += `${at}${S}{background-position-x:${-i * CELL_W}px}`;
        pressed += `.nodes:active ${at}${S}{background-position-x:${-from * CELL_W}px}` +
            `.nodes:active ${at}${H}{animation-delay:${-i * 170}ms}`;
    });
    css += `.nodes:active${H}{opacity:1;animation:run ${10 * TICK_MS}ms steps(10) infinite}` + pressed +
        `.nodes:active${V}{opacity:0;transition:none!important}` +
        `.nodes:active${S}{opacity:1;transition:none!important}` +
        // Without motion a press blanks the tubes and the release lights the new value.
        `@media (prefers-reduced-motion:reduce){.node${S}{display:none}.node${V}{transition:none!important}` +
        `.nodes:active${H}{animation:none!important;background-position:${-CELL_W}px ${-CELL_H}px}}`;
    const init = { theme: "base", flowchart: { htmlLabels: true, padding: 0, nodeSpacing: 4, diagramPadding: 0 }, themeCSS: css };
    return "```mermaid\n%%{init: " + JSON.stringify(init) + "}%%\nflowchart TB\n" +
        [...value].map((ch, i) => `  t${i}["${ch}"]`).join("\n") + "\n```";
}

// `readme` with the meter between its two markers replaced by the current one.
export function withMeter(readme) {
    const a = readme.indexOf(START), b = readme.indexOf(END);
    if (a < 0 || b < a)
        throw new Error("README.md has lost its meter markers");
    return readme.slice(0, a + START.length) + "\n" + meterBlock() + "\n" + readme.slice(b);
}
