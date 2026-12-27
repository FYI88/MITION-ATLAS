const componentEntries = [
  {
    "id": "morph-slider",
    "kind": "Motion",
    "name": "Morph slider",
    "meaning": "Distort the outgoing frame and bring the next one into focus. Search for displacement transition or image morph carousel.",
    "source": "https://www.reactbits.dev/components/morph-slider",
    "origin": "React Bits reference",
    "install": "npx shadcn@latest add @react-bits/MorphSlider-TS-TW",
    "html": "<section class=\"slider\" aria-label=\"Abstract prints\">\n  <div class=\"frame\" aria-hidden=\"true\"><div class=\"print\"></div></div>\n  <div class=\"bar\">\n    <button type=\"button\" id=\"prev\" aria-label=\"Previous print\">←</button>\n    <p id=\"current\" role=\"status\">1 of 3 · Dune</p>\n    <button type=\"button\" id=\"next\" aria-label=\"Next print\">→</button>\n  </div>\n</section>\n<svg width=\"0\" height=\"0\" aria-hidden=\"true\" class=\"filter\">\n  <filter id=\"displace\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\">\n    <feTurbulence type=\"fractalNoise\" baseFrequency=\".023\" numOctaves=\"2\" result=\"noise\"/>\n    <feDisplacementMap id=\"amount\" in=\"SourceGraphic\" in2=\"noise\" scale=\"0\" xChannelSelector=\"R\" yChannelSelector=\"G\"/>\n  </filter>\n</svg>",
    "css": "body { background: #e8dbcc; color: #382317; }\n.slider { width: min(320px, 90vw); }\n.frame { overflow: hidden; border-radius: 14px; border: 1px solid #392111; }\n.print {\n  height: 132px;\n  filter: url(#displace);\n  background: radial-gradient(ellipse at 72% 43%, #ffe7a0 0 17%, transparent 18%),\n    repeating-radial-gradient(ellipse at 40% 130%, #a33c20 0 5px, #e8a54f 6px 12px, #542318 13px 16px);\n}\n.print[data-index=\"1\"] { background: repeating-conic-gradient(from 45deg at 63% 52%, #18234f 0 12deg, #5475bf 12deg 19deg, #dde9ff 19deg 21deg); }\n.print[data-index=\"2\"] { background: repeating-radial-gradient(ellipse at 34% 71%, #385034 0 5px, #b8ce7e 6px 9px, #faefcc 11px 13px); }\n.bar { display: flex; align-items: center; justify-content: space-between; margin-top: 10px; gap: 8px; }\n.bar p { margin: 0; font-size: 14px; }\n.filter { position: absolute; }",
    "js": "const print = document.querySelector(\".print\");\nconst amount = document.querySelector(\"#amount\");\nconst names = [\"Dune\", \"Prism\", \"Fern\"];\nlet index = 0, requestedIndex = 0, frame = 0;\nfunction change(direction) {\n  cancelAnimationFrame(frame);\n  requestedIndex = (requestedIndex + direction + names.length) % names.length;\n  const target = requestedIndex;\n  function show() {\n    index = target;\n    print.dataset.index = index;\n    document.querySelector(\"#current\").textContent = (index + 1) + \" of 3 · \" + names[index];\n  }\n  if (matchMedia(\"(prefers-reduced-motion: reduce)\").matches) {\n    show();\n    return;\n  }\n  let start;\n  function animate(now) {\n    start ??= now;\n    const progress = Math.min((now - start) / 450, 1);\n    amount.setAttribute(\"scale\", Math.sin(Math.PI * progress) * 66);\n    if (progress >= .5 && index !== target) show();\n    frame = progress < 1 ? requestAnimationFrame(animate) : 0;\n  }\n  frame = requestAnimationFrame(animate);\n}\ndocument.querySelector(\"#prev\").onclick = () => change(-1);\ndocument.querySelector(\"#next\").onclick = () => change(1);"
  },
  {
    "id": "gooey-menu",
    "kind": "Controls",
    "name": "Gooey menu",
    "meaning": "A group of buttons separates from a shared fluid shape. The blur-and-threshold filter affects the background layer so the labels stay crisp.",
    "source": "https://libraries.dev/gooey",
    "origin": "Libraries.dev reference",
    "install": "npm install liquid-gooey",
    "html": "<div class=\"toolbar\">\n  <svg class=\"liquid\" viewBox=\"0 0 225 124\" aria-hidden=\"true\">\n    <defs>\n      <filter id=\"liquid\" x=\"-80%\" y=\"-100%\" width=\"280%\" height=\"300%\">\n        <feGaussianBlur in=\"SourceGraphic\" stdDeviation=\"8\" result=\"blurred\"/>\n        <feColorMatrix id=\"goo-threshold\" in=\"blurred\" type=\"matrix\"/>\n      </filter>\n    </defs>\n    <g filter=\"url(#liquid)\">\n      <circle cx=\"112.5\" cy=\"64\" r=\"25\"/>\n      <circle cx=\"112.5\" cy=\"64\" r=\"25\"/>\n      <circle cx=\"112.5\" cy=\"64\" r=\"25\"/>\n    </g>\n  </svg>\n  <button id=\"toggle\" type=\"button\" aria-expanded=\"false\" aria-controls=\"actions\">+</button>\n  <div class=\"actions\" id=\"actions\" inert>\n    <button type=\"button\" aria-label=\"Pin\">◇</button>\n    <button type=\"button\" aria-label=\"Save\">☆</button>\n  </div>\n  <output id=\"choice\" aria-live=\"polite\">Open the menu</output>\n</div>\n<!-- Alpha threshold adapted from Libraries.dev (MIT), packages/liquid-gooey/src/filter.tsx.\nMIT License\n\nCopyright (c) 2026 Jakub Antalik\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n-->",
    "css": "body { background: #e5e1fc; }\n.toolbar { position: relative; width: 225px; height: 124px; }\n.toolbar button {\n  position: absolute; width: 50px; height: 50px;\n  bottom: 35px; left: calc(50% - 25px); border-radius: 50%;\n}\n.liquid { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; fill: #5536be; pointer-events: none; }\n.toolbar button { padding: 0; border: 0; color: white; background: transparent; font-size: 27px; }\n.actions { visibility: hidden; }\n.toolbar[data-open] .actions { visibility: visible; }\n.liquid circle, .actions button { transition: transform 360ms cubic-bezier(.18,.9,.3,1.18); }\n.toolbar[data-open] :is(.liquid circle,.actions button):first-child { transform: translate(-62px,-42px); }\n.toolbar[data-open] :is(.liquid circle,.actions button):nth-child(2) { transform: translate(62px,-42px); }\n#choice { display: block; text-align: center; position: absolute; inset: auto 0 4px; font-size: 14px; }",
    "js": "// Alpha threshold adapted from Jakub Antalik's MIT-licensed liquid-gooey filter.\nconst contrast = 20;\nconst intercept = Math.round((0.5 - contrast * (5 / 12)) * 100) / 100;\ndocument.querySelector(\"#goo-threshold\").setAttribute(\n  \"values\", \"1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 \" + contrast + \" \" + intercept\n);\nconst toolbar = document.querySelector(\".toolbar\");\nconst toggle = document.querySelector(\"#toggle\");\nconst actions = document.querySelector(\"#actions\");\nconst choice = document.querySelector(\"#choice\");\nfunction setOpen(open) {\n  toolbar.toggleAttribute(\"data-open\", open);\n  toggle.setAttribute(\"aria-expanded\", open);\n  toggle.textContent = open ? \"−\" : \"+\";\n  actions.inert = !open;\n}\ntoggle.onclick = () => {\n  const open = !toolbar.hasAttribute(\"data-open\");\n  setOpen(open);\n  choice.textContent = open ? \"Choose an action\" : \"Open the menu\";\n};\nactions.querySelectorAll(\"button\").forEach((button) => {\n  button.onclick = () => {\n    choice.textContent = button.getAttribute(\"aria-label\") + \" selected\";\n    setOpen(false);\n    toggle.focus();\n  };\n});\ntoolbar.onkeydown = (event) => {\n  if (event.key !== \"Escape\" || !toolbar.hasAttribute(\"data-open\")) return;\n  setOpen(false);\n  choice.textContent = \"Open the menu\";\n  toggle.focus();\n};",
    "github": "https://github.com/Jakubantalik/Libraries.dev/blob/main/packages/liquid-gooey/src/filter.tsx"
  },
  {
    "id": "border-beam",
    "kind": "Feedback",
    "name": "Border beam",
    "meaning": "A light segment travels around a card or input outline. Use it to call attention to a short-lived change in state.",
    "source": "https://libraries.dev/beam",
    "origin": "Libraries.dev reference",
    "install": "npm install border-beam",
    "html": "<div class=\"beam\">\n  <svg viewBox=\"0 0 260 74\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n    <rect class=\"trace\" x=\"2\" y=\"2\" width=\"256\" height=\"70\" rx=\"15\" pathLength=\"100\"/>\n  </svg>\n  <button type=\"button\" id=\"run\">Send signal ↗</button>\n</div>\n<p id=\"signal\" role=\"status\">Ready</p>",
    "css": "body { background: #191e1a; color: #b8f0bb; }\n.beam { position: relative; width: min(260px, 84vw); height: 74px; display: grid; place-items: center; }\n.beam svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }\n.trace { fill: none; stroke: #72f08e; stroke-width: 2.5; stroke-dasharray: 14 86; opacity: .35; }\n.beam button { border-color: #416e4a; background: #242d23; color: #ddffe0; }\n#signal { margin: 6px 0 0; font-size: 13px; }",
    "js": "const path = document.querySelector(\".trace\");\nconst status = document.querySelector(\"#signal\");\nlet beam;\ndocument.querySelector(\"#run\").onclick = () => {\n  beam?.cancel();\n  status.textContent = \"Signal sent\";\n  if (matchMedia(\"(prefers-reduced-motion: reduce)\").matches) return;\n  beam = path.animate([\n    { strokeDashoffset: 0, opacity: 1 },\n    { strokeDashoffset: -100, opacity: .35 }\n  ], { duration: 1100, easing: \"ease-out\" });\n};"
  },
  {
    "id": "decrypt-reveal",
    "kind": "Motion",
    "name": "Decrypt reveal",
    "meaning": "Placeholder glyphs resolve into readable lettering. Also called text scramble or a glyph reveal.",
    "source": "https://canvasui.dev/components",
    "origin": "Canvas UI reference",
    "html": "<p class=\"readout\"><span class=\"sr\">Signal found</span><span id=\"signal-text\" aria-hidden=\"true\">SIGNAL FOUND</span></p>\n<button type=\"button\" id=\"replay\">Replay reveal</button>",
    "css": "body { background: #213123; color: #e1f682; }\n.readout { font: 700 clamp(16px,6vw,27px) ui-monospace, monospace; letter-spacing: .12em; text-align: center; margin: 0 0 16px; }\n#replay { color: #eef6df; background: #2d4131; border-color: #77915e; }",
    "js": "const readout = document.querySelector(\"#signal-text\");\nconst message = \"SIGNAL FOUND\";\nconst glyphs = \"ABCDEFGH01234567#%*+\";\nlet timer;\ndocument.querySelector(\"#replay\").onclick = () => {\n  clearInterval(timer);\n  if (matchMedia(\"(prefers-reduced-motion: reduce)\").matches) {\n    readout.textContent = message;\n    return;\n  }\n  let step = 0;\n  function redraw() {\n    readout.textContent = Array.from(message, (char, i) =>\n      char === \" \" || i < step ? char : glyphs[Math.floor(Math.random() * glyphs.length)]\n    ).join(\"\");\n    if (step++ >= message.length) clearInterval(timer);\n  }\n  redraw();\n  timer = setInterval(redraw, 62);\n};"
  },
  {
    "id": "command-palette",
    "kind": "Controls",
    "name": "Command palette",
    "meaning": "A searchable modal for actions and destinations. Common terms include command menu, quick actions and spot search.",
    "source": "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/",
    "origin": "WAI-ARIA dialog reference",
    "html": "<!-- Icon from Tabler Icons, MIT. See notice at the end of this file. -->\n<button type=\"button\" id=\"open\"><svg aria-hidden=\"true\"\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0\" />\n  <path d=\"M21 21l-6 -6\" />\n</svg>\nSearch actions <kbd>Ctrl K</kbd></button>\n<p id=\"selected\" role=\"status\">No action selected</p>\n<dialog aria-labelledby=\"title\">\n  <h2 id=\"title\">Quick actions</h2>\n  <input type=\"search\" id=\"query\" aria-label=\"Filter actions\" placeholder=\"Filter actions…\" autofocus>\n  <ul id=\"results\">\n    <li><button type=\"button\">Open gallery</button></li>\n    <li><button type=\"button\">Save current study</button></li>\n    <li><button type=\"button\">Change theme</button></li>\n  </ul>\n  <p id=\"empty\" hidden>No matching actions</p>\n  <button type=\"button\" id=\"close\">Close</button>\n</dialog>\n<!--\nMIT License\n\nCopyright (c) 2020-2026 Paweł Kuna\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n-->",
    "css": "body { background: #f5dec3; color: #332218; }\n#open { display: flex; align-items: center; gap: 8px; }\n#open svg { width: 18px; height: 18px; }\nkbd { font-size: 11px; background: #f2e9df; border-radius: 4px; padding: 3px; }\n#selected { font-size: 13px; }\ndialog { width: min(320px, 88vw); border: 1px solid #b08462; border-radius: 14px; color: #362619; padding: 13px; }\ndialog::backdrop { background: #2d1a1577; }\ndialog h2 { font-size: 15px; margin: 0 0 6px; }\ndialog input { width: 100%; border: 1px solid #aa8f79; border-radius: 6px; padding: 6px; font: inherit; }\ndialog ul { list-style: none; padding: 0; margin: 5px 0; }\ndialog button { padding: 3px 7px; font-size: 13px; }\ndialog li button { width: 100%; text-align: left; border: 0; }",
    "js": "const dialog = document.querySelector(\"dialog\");\nconst input = document.querySelector(\"#query\");\nconst items = Array.from(document.querySelectorAll(\"#results li\"));\nfunction filter() {\n  const query = input.value.trim().toLowerCase();\n  items.forEach((item) => { item.hidden = !item.textContent.toLowerCase().includes(query); });\n  document.querySelector(\"#empty\").hidden = items.some((item) => !item.hidden);\n}\nfunction openMenu() {\n  if (dialog.open) return;\n  input.value = \"\";\n  filter();\n  dialog.showModal();\n}\ndocument.querySelector(\"#open\").onclick = openMenu;\ndocument.querySelector(\"#close\").onclick = () => dialog.close();\ninput.oninput = filter;\nitems.forEach((item) => {\n  item.querySelector(\"button\").onclick = () => {\n    document.querySelector(\"#selected\").textContent = item.textContent.trim() + \" selected\";\n    dialog.close();\n  };\n});\ndocument.addEventListener(\"keydown\", (event) => {\n  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === \"k\") {\n    event.preventDefault();\n    openMenu();\n  }\n});",
    "github": "https://github.com/tabler/tabler-icons/blob/main/icons/outline/search.svg"
  },
  {
    "id": "segmented-control",
    "kind": "Controls",
    "name": "Segmented control",
    "meaning": "A row of mutually exclusive choices with a shared selection indicator. Search for radio group, pill switcher or segmented picker.",
    "source": "https://www.w3.org/WAI/ARIA/apg/patterns/radio/",
    "origin": "WAI-ARIA radio group reference",
    "html": "<fieldset>\n  <legend class=\"sr\">Preview mode</legend>\n  <div class=\"segments\">\n    <input class=\"sr\" type=\"radio\" name=\"view\" id=\"grid\" value=\"Grid\" checked>\n    <label for=\"grid\">Grid</label>\n    <input class=\"sr\" type=\"radio\" name=\"view\" id=\"list\" value=\"List\">\n    <label for=\"list\">List</label>\n    <input class=\"sr\" type=\"radio\" name=\"view\" id=\"map\" value=\"Map\">\n    <label for=\"map\">Map</label>\n    <span aria-hidden=\"true\" class=\"selection\"></span>\n  </div>\n</fieldset>\n<output id=\"view\" aria-live=\"polite\">Grid view</output>",
    "css": "body { background: #e0ecf4; color: #1c3751; }\nfieldset { padding: 0; border: 0; margin: 0; }\n.segments { position: relative; isolation: isolate; display: grid; grid-template-columns: repeat(3,1fr); padding: 4px; border-radius: 30px; background: #b5cde2; }\n.segments label { cursor: pointer; padding: 9px 18px; text-align: center; }\n.selection {\n  position: absolute; inset: 4px auto 4px 4px; width: calc((100% - 8px)/3);\n  z-index: -1; border-radius: 30px; background: white;\n  transition: transform 260ms cubic-bezier(.2,.8,.2,1);\n}\n#list:checked ~ .selection { transform: translateX(100%); }\n#map:checked ~ .selection { transform: translateX(200%); }\ninput:focus-visible + label { outline: 2px solid #173553; outline-offset: -2px; border-radius: 30px; }\n#view { margin-top: 12px; font-size: 13px; }",
    "js": "document.querySelector(\"fieldset\").onchange = (event) => {\n  document.querySelector(\"#view\").textContent = event.target.value + \" view\";\n};"
  }
];

const previewBase = [
  "* { box-sizing: border-box; }",
  "body { min-height: 100vh; margin: 0; padding: 12px; display: flex; flex-direction: column; justify-content: center; align-items: center; font: 15px system-ui,sans-serif; color: #201a17; }",
  "button { font: inherit; cursor: pointer; color: inherit; border: 1px solid #9a806b; border-radius: 100px; padding: 6px 12px; background: #fffcf7; }",
  ":focus-visible { outline: 2px solid #196683; outline-offset: 3px; }",
  ".sr { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; border:0; }",
  "@media (pointer: coarse) { button, .segments label { min-height: 44px; } input[type=search] { font-size: 16px; } }",
  "@media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition: none !important; animation: none !important; } }",
].join("\n");

function sourceFor(entry) {
  return [
    "<!doctype html>", '<html lang="en">', "<head>",
    '  <meta charset="utf-8">', '  <meta name="viewport" content="width=device-width, initial-scale=1">',
    "  <title>" + entry.name + "</title>", "  <style>", previewBase, entry.css,
    "  </style>", "</head>", "<body>", entry.html, "<script>", entry.js, "</script>", "</body>", "</html>",
  ].join("\n");
}

const grid = document.querySelector("#component-grid");
const count = document.querySelector("#component-count");
const search = document.querySelector("#component-search");
const filters = [...document.querySelectorAll("[data-kind]")];
let currentKind = "All";

function makeCard(entry) {
  const article = document.createElement("article");
  article.className = "card";
  article.id = entry.id;
  const source = sourceFor(entry);
  article.innerHTML = [
    "<iframe sandbox=\"allow-scripts\" loading=\"lazy\"></iframe>",
    "<div class=\"body\"><h2></h2><p></p><div class=\"links\"><a class=\"reference\"></a><a class=\"anchor\">Link to demo</a></div>",
    "<details><summary>View source code</summary><textarea class=\"source\" readonly spellcheck=\"false\"></textarea>",
    "<div class=\"commands\"><button type=\"button\" class=\"copy\">Copy HTML</button><button type=\"button\" class=\"download\">Download HTML</button></div>",
    "<div class=\"feedback\" role=\"status\"></div></details></div>",
  ].join("");
  const preview = article.querySelector("iframe");
  preview.title = entry.name + " interactive demo";
  preview.srcdoc = source;
  article.querySelector("h2").textContent = entry.name;
  article.querySelector(".body > p").textContent = entry.meaning;
  const link = article.querySelector(".reference");
  link.href = entry.source;
  link.textContent = entry.origin + " ↗";
  article.querySelector(".anchor").href = "#" + entry.id;
  if (entry.github) {
    const upstream = document.createElement("a");
    upstream.href = entry.github;
    upstream.textContent = "Upstream GitHub source ↗";
    article.querySelector(".links").append(upstream);
  }
  const controls = article.querySelector(".commands");
  const field = article.querySelector("textarea");
  const status = article.querySelector(".feedback");
  field.value = source;
  field.setAttribute("aria-label", entry.name + " source code");
  async function copyCode(value) {
    try {
      await navigator.clipboard.writeText(value);
      status.textContent = "Copied";
    } catch {
      if (value === source) {
        field.focus();
        field.select();
        status.textContent = "Source selected. Use your browser’s Copy command.";
      } else {
        status.textContent = value;
      }
    }
  }
  article.querySelector(".copy").onclick = () => copyCode(source);
  article.querySelector(".download").onclick = () => {
    const url = URL.createObjectURL(new Blob([source], {type: "text/html;charset=utf-8"}));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = entry.id + ".html";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };
  if (entry.install) {
    const install = document.createElement("button");
    install.type = "button";
    install.textContent = "Copy upstream install command";
    install.onclick = () => copyCode(entry.install);
    controls.append(install);
  }
  return article;
}

const cards = componentEntries.map((entry) => ({ entry, card: makeCard(entry) }));
grid.append(...cards.map(({ card }) => card));

function filterCards() {
  const query = search.value.trim().toLowerCase();
  let visible = 0;
  for (const { entry, card } of cards) {
    const matches = (currentKind === "All" || entry.kind === currentKind) &&
      [entry.name, entry.meaning, entry.origin, entry.kind].join(" ").toLowerCase().includes(query);
    card.hidden = !matches;
    visible += Number(matches);
  }
  count.textContent = visible === 0 ? "No components match your search." :
    visible + (visible === 1 ? " component" : " components");
}

function selectFilter(kind) {
  currentKind = kind;
  for (const button of filters) button.setAttribute("aria-pressed", button.dataset.kind === kind);
  filterCards();
}

function openDeepLink() {
  const match = cards.find(({ entry }) => "#" + entry.id === window.location.hash);
  if (!match) return;
  search.value = "";
  selectFilter("All");
  match.card.scrollIntoView({block: "start"});
}

search.addEventListener("input", filterCards);
for (const button of filters) button.onclick = () => selectFilter(button.dataset.kind);
window.addEventListener("hashchange", openDeepLink);
filterCards();
if (window.location.hash) requestAnimationFrame(openDeepLink);
