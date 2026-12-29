<h1 align="center">Worldline</h1>

<p align="center">
<a href="https://www.gnu.org/licenses/gpl-3.0"><img src="https://img.shields.io/badge/License-GPLv3-blue.svg" alt="License: GPL v3"></a>
<a href="https://kde.org/plasma-desktop/"><img src="https://img.shields.io/badge/KDE_Plasma-6-1d99f3?logo=kde&logoColor=white" alt="KDE Plasma 6"></a>
<a href="https://store.kde.org/p/2381415/"><img src="https://img.shields.io/badge/KDE_Store-Worldline-1d99f3?logo=kde&logoColor=white" alt="KDE Store"></a>
<a href="https://github.com/0xzerolight/worldline/releases/latest"><img src="https://img.shields.io/github/downloads/0xzerolight/worldline/total.svg" alt="GitHub downloads"></a>
</p>

<p align="center">
A nixie-tube divergence meter widget for KDE Plasma 6, inspired by Steins;Gate.
Every so often it drifts to a new worldline.
</p>

<p align="center">
Please leave a ⭐ star if you like Worldline - it helps others find it :).
</p>

<!-- meter: written by `make readme` from web/readme-meter.js -->
```mermaid
%%{init: {"theme":"base","flowchart":{"htmlLabels":true,"padding":0,"nodeSpacing":4,"diagramPadding":0},"themeCSS":".node rect{display:none}.nodes{--s:1;--x:0px;cursor:pointer}.node .label{transform:none!important}.node{transform:translate(calc(var(--x) + var(--i)*var(--s)*103.5px),0px) scale(var(--s))!important}.node:nth-child(1) rect{display:block;opacity:0;pointer-events:none;x:calc((-140px - var(--x))/var(--s));y:calc(-14px/var(--s));width:calc(1104.5px/var(--s));height:calc(228px/var(--s))}@media (max-width:800px){.nodes{--x:-126px}}@media (max-width:500px){.nodes{--s:0.85}}.node foreignObject{width:100px;height:200px;overflow:visible}.node foreignObject div{display:block!important}.nodeLabel{position:relative;display:block;width:100px;height:200px;color:transparent;user-select:none;-webkit-user-select:none}.nodeLabel p{margin:0}.node p::before,.node p::after,.node .nodeLabel::after{content:\"\";position:absolute;left:-40px;top:-40px;width:180px;height:280px;background:url(https://raw.githubusercontent.com/0xzerolight/worldline/main/assets/tubes.svg) 0 0/1800px 560px}.node{animation:run 1s step-end infinite paused}.nodes:hover .node{animation-play-state:running}.node p::before{background-position-x:calc(var(--d)*-180px)}.node p::after,.node .nodeLabel::after{opacity:0}@keyframes run{00%{--d:0}10%{--d:1}20%{--d:2}30%{--d:3}40%{--d:4}50%{--d:5}60%{--d:6}70%{--d:7}80%{--d:8}90%{--d:9}}@keyframes field{0%{--d:0}85%{--d:1}}@keyframes held{to{background-position-x:-1800px}}.node:nth-child(1){--i:0}.node:nth-child(1){animation-name:field;animation-duration:610ms;animation-delay:-561ms}.node:nth-child(1) p::before{transition:opacity 1ms linear 1500ms,background-position-x 0s 999999s}.node:nth-child(1) p::after{transition:opacity 1ms linear 1500ms,background-position-x 1500ms steps(33)}.node:nth-child(1) p::after{background-position-x:0px}.node:nth-child(2){--i:1}.node:nth-child(2) p::before{opacity:1!important;background-position:0 -280px}.node:nth-child(2) p::after,.node:nth-child(2) .nodeLabel::after{display:none}.node:nth-child(3){--i:2}.node:nth-child(3){animation-duration:530ms;animation-delay:-27ms}.node:nth-child(3) p::before{transition:opacity 1ms linear 1740ms,background-position-x 0s 999999s}.node:nth-child(3) p::after{transition:opacity 1ms linear 1740ms,background-position-x 1740ms steps(39)}.node:nth-child(3) p::after{background-position-x:-360px}.node:nth-child(4){--i:3}.node:nth-child(4){animation-duration:590ms;animation-delay:-266ms}.node:nth-child(4) p::before{transition:opacity 1ms linear 1860ms,background-position-x 0s 999999s}.node:nth-child(4) p::after{transition:opacity 1ms linear 1860ms,background-position-x 1860ms steps(41)}.node:nth-child(4) p::after{background-position-x:-540px}.node:nth-child(5){--i:4}.node:nth-child(5){animation-duration:670ms;animation-delay:-570ms}.node:nth-child(5) p::before{transition:opacity 1ms linear 1980ms,background-position-x 0s 999999s}.node:nth-child(5) p::after{transition:opacity 1ms linear 1980ms,background-position-x 1980ms steps(44)}.node:nth-child(5) p::after{background-position-x:-720px}.node:nth-child(6){--i:5}.node:nth-child(6){animation-duration:710ms;animation-delay:-391ms}.node:nth-child(6) p::before{transition:opacity 1ms linear 2100ms,background-position-x 0s 999999s}.node:nth-child(6) p::after{transition:opacity 1ms linear 2100ms,background-position-x 2100ms steps(47)}.node:nth-child(6) p::after{background-position-x:-900px}.node:nth-child(7){--i:6}.node:nth-child(7){animation-duration:790ms;animation-delay:-751ms}.node:nth-child(7) p::before{transition:opacity 1ms linear 2220ms,background-position-x 0s 999999s}.node:nth-child(7) p::after{transition:opacity 1ms linear 2220ms,background-position-x 2220ms steps(49)}.node:nth-child(7) p::after{background-position-x:-1080px}.node:nth-child(8){--i:7}.node:nth-child(8){animation-duration:830ms;animation-delay:-540ms}.node:nth-child(8) p::before{transition:opacity 1ms linear 2340ms,background-position-x 0s 999999s}.node:nth-child(8) p::after{transition:opacity 1ms linear 2340ms,background-position-x 2340ms steps(52)}.node:nth-child(8) p::after{background-position-x:-1260px}.nodes:active .nodeLabel::after{opacity:1;animation:held 450ms steps(10) infinite}.nodes:active .node:nth-child(1) p::after{background-position-x:-41580px}.nodes:active .node:nth-child(1) .nodeLabel::after{animation-delay:0ms}.nodes:active .node:nth-child(3) p::after{background-position-x:-49500px}.nodes:active .node:nth-child(3) .nodeLabel::after{animation-delay:-340ms}.nodes:active .node:nth-child(4) p::after{background-position-x:-22680px}.nodes:active .node:nth-child(4) .nodeLabel::after{animation-delay:-510ms}.nodes:active .node:nth-child(5) p::after{background-position-x:-56160px}.nodes:active .node:nth-child(5) .nodeLabel::after{animation-delay:-680ms}.nodes:active .node:nth-child(6) p::after{background-position-x:-26280px}.nodes:active .node:nth-child(6) .nodeLabel::after{animation-delay:-850ms}.nodes:active .node:nth-child(7) p::after{background-position-x:-62820px}.nodes:active .node:nth-child(7) .nodeLabel::after{animation-delay:-1020ms}.nodes:active .node:nth-child(8) p::after{background-position-x:-29340px}.nodes:active .node:nth-child(8) .nodeLabel::after{animation-delay:-1190ms}.nodes:active p::before{opacity:0;transition:none!important}.nodes:active p::after{opacity:1;transition:none!important}@media (prefers-reduced-motion:reduce){.node p::after{display:none}.node p::before{transition:background-position-x 0s 999999s!important}.nodes:active .nodeLabel::after{animation:none!important;background-position:-180px -280px}}"}}%%
flowchart TB
  t0["1"]
  t1["."]
  t2["0"]
  t3["4"]
  t4["8"]
  t5["5"]
  t6["9"]
  t7["6"]
```
<!-- /meter -->

<p align="center">
Press the tubes to shift. The <a href="https://0xzerolight.github.io/worldline/">full meter</a> is on the web.
</p>

## Installation

In **Add Widgets**, pick **Get New Widgets… -> Download New Plasma Widgets…** and search for **Worldline**.

Or download [worldline.plasmoid](https://github.com/0xzerolight/worldline/releases/latest/download/worldline.plasmoid) and pick **Get New Widgets… -> Install Widget From Local File…**.

<details>
<summary><strong>Download from source</strong></summary>

```sh
git clone https://github.com/0xzerolight/worldline.git
cd worldline
make install
```

Then add **Worldline** from **Add Widgets**. `make uninstall` removes a source install.

</details>

<details>
<summary><strong>Development</strong></summary>

Needs Qt 6 dev tools (`qml-qt6 qt6-declarative-dev-tools qml6-module-qttest` on Debian/Ubuntu).

```sh
make check       # lint + tests
make preview     # design preview window
make package     # worldline.plasmoid
make screenshot  # assets/screenshot.png
make readme      # the meter above
```

</details>

## License

GNU General Public License v3.0 or later. See [LICENSE](LICENSE).
Steins;Gate is a trademark of its owners; this project is not affiliated with them.
