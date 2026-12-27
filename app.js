const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const paths = {
  save: "M5 4Q5 3 6 3H18Q19 3 19 4V21L12 16L5 21Z",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15L21 21",
  download: "M12 3V15M7 10L12 15L17 10M4 15V20H20V15",
  down: "M12 3V21M5 14L12 21L19 14",
  drag: "M2 12H22M6 8L2 12L6 16M18 8L22 12L18 16",
  pause: "M9 5V19M15 5V19",
  play: "M6 4L20 12L6 20Z",
  arrow: "M5 19L19 5M5 5H19V19",
  more: "M6 9L12 15L18 9",
  copy: "M9 8H20V21H9ZM5 16H4V3H15V4",
};
const icon = (k) =>
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' +
  (k === "pause" ? 3 : 1.8) +
  '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
  paths[k] +
  '"/></svg>';
$$("i").forEach((i) => (i.innerHTML = icon(i.dataset.icon)));
const brand = $(".brand");
const clearBrandOffset = () => {
  brand.style.removeProperty("--mark-x");
  brand.style.removeProperty("--mark-y");
  brand.style.removeProperty("--mark-turn");
};
brand.addEventListener("pointermove", (event) => {
  const { left, top, width, height } = brand.getBoundingClientRect();
  const x = clamp((event.clientX - left) / width) - 0.5;
  const y = clamp((event.clientY - top) / height) - 0.5;
  brand.style.setProperty("--mark-x", x * 23 + "px");
  brand.style.setProperty("--mark-y", y * 13 + "px");
  brand.style.setProperty("--mark-turn", x * 13 + "deg");
});
brand.addEventListener("pointerleave", clearBrandOffset);
brand.addEventListener("pointercancel", clearBrandOffset);
const cards = $("#cards"),
  dialog = $("dialog"),
  query = $("#query"),
  hero = $(".hero"),
  model = $("#knot");
let page = "Gallery",
  filter = "All",
  saved = new Set(),
  paused = matchMedia("(prefers-reduced-motion:reduce)").matches;
try {
  saved = new Set(JSON.parse(localStorage.motionBookmarks || "[]"));
} catch {}
const order = [
  0,
  6,
  12,
  89,
  81,
  88,
  24,
  20,
  43,
  1,
  2,
  3,
  36,
  4,
  5,
  37,
  38,
  ...terms.map((t) => t.id),
];
const groups = {
  Scroll: [0, 1, 2, 3, 4, 5, 36, 37, 38],
  Typography: [6, 7, 8, 9, 10, 11, 50],
  Interaction: [12, 13, 14, 15, 16, 17, 40, 41, 60, 61, 62, 68],
  Transitions: [18, 19, 20, 21, 22, 23, 39, 71],
  Layout: [24, 25, 26, 27, 49, 51, 52, 56, 57, 59],
  "Spatial studies": [96, 97, 98, 99, 100, 101],
  "Sculpture story": [90, 91, 92, 93, 94, 95],
  "Studio techniques": [78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89],
  Motion: [30, 31, 32, 33, 34, 35, 58, 64, 65, 66, 67, 69, 70],
  "Visual effects": [
    28, 29, 42, 43, 44, 45, 46, 47, 48, 53, 54, 55, 63, 72, 73, 74, 75, 76, 77,
  ],
};
const aliases = {
  0: "parallax depth",
  2: "scroll-scrubbed animation turntable",
  3: "pinned sticky sections",
  4: "horizontal scroll gallery",
  6: "animated text",
  9: "variable font",
  18: "view transition api",
  19: "shared-element transition",
  20: "mask reveal wipe",
  28: "frosted glass",
  34: "procedural particles",
  37: "scroll driven camera fly-through",
  38: "scroll velocity distortion",
  40: "cursor-driven image reveal",
  41: "draggable gallery pan",
  42: "shape-aware glyph rendering",
  45: "fluid simulation",
  46: "shader-driven reveals",
  49: "swiss editorial grid",
  54: "monochromatic art direction",
  55: "tactile print graphics",
  62: "heads up display",
  64: "exploded-view product visualization",
};
let visible = new Set(),
  frame = 0,
  angle = 0.4,
  tilt = 0.2,
  rotating = false,
  detail = null;
const observer = new IntersectionObserver((items) =>
  items.forEach(({ target, isIntersecting }) => {
    if (isIntersecting && target.isConnected) {
      visible.add(target);
      draw(target);
    } else visible.delete(target);
  }),
);
function draw(c) {
  const id = +c.dataset.id;
  let p = c.p ?? 0.38;
  if (c.hover && (!paused || c.play) && !c.manual) p = (frame / 3000) % 1;
  const x = c.x ?? p,
    y = c.y ?? 0.5;
  if (id >= 78 && id <= 80) material(c, id - 78, p, x, y);
  else if (id >= 96) spatialPreview(c, id, p);
  else if (id >= 90) sculpturePreview(c, id, p);
  else art(c, id, p, x, y, c.x != null);
}
function interact(c) {
  c.onpointermove = (e) => {
    const r = c.getBoundingClientRect();
    c.x = clamp((e.clientX - r.left) / r.width);
    c.y = clamp((e.clientY - r.top) / r.height);
    if (+c.dataset.id === 86) {
      const history = (c.imageTrail ??= []);
      const previous = history.at(-1);
      if (!previous || hypot(previous.x - c.x, previous.y - c.y) > 0.075) {
        c.trailIndex = (c.trailIndex ?? 0) + 1;
        history.push({
          x: c.x,
          y: c.y,
          time: performance.now(),
          index: c.trailIndex,
        });
        if (history.length > 16) history.shift();
      }
    }
    if (c === detail) {
      c.p = c.x;
      c.manual = true;
      c.play = false;
      $("#playDemo").innerHTML = icon("play");
      $("#range").value = c.x * 100;
    } else c.hover = true;
    draw(c);
  };
  c.onpointerleave = () => {
    if (c !== detail) {
      c.hover = false;
      c.x = c.y = null;
      draw(c);
    }
  };
}
function bookmarks() {
  $("#count").textContent = saved.size || "";
  $$("[data-save]").forEach((b) => {
    const id = +b.dataset.save,
      on = saved.has(id);
    b.classList.toggle("saved", on);
    b.setAttribute("aria-pressed", on);
    b.setAttribute("aria-label", (on ? "Unsave " : "Save ") + terms[id].name);
    b.innerHTML =
      icon("save") +
      (b.classList.contains("save") ? "" : on ? "Saved" : "Save");
    b.onclick = () => {
      if (on) saved.delete(id);
      else saved.add(id);
      try {
        localStorage.motionBookmarks = JSON.stringify([...saved]);
      } catch {}
      if (page === "Saved" && !dialog.open) render();
      else bookmarks();
    };
  });
}
const story =
  '<section class="story"><div class="scene"><canvas aria-hidden="true"></canvas><span class="story-progress" aria-hidden="true"></span><div><p class="mono"></p><h2></h2><p class="line"></p></div></div></section>';
let scene;
function scrollStory() {
  if (!scene?.isConnected) return;
  const r = scene.parentElement.getBoundingClientRect();
  if (r.top > innerHeight || r.bottom < 0) return;
  const p = clamp(
      (innerHeight * 0.08 - r.top) / (r.height - scene.clientHeight),
    ),
    i = min(2, floor(p * 3));
  $(".scene .mono").textContent = "Scroll study  /  0" + (i + 1) + " of 03";
  $(".scene h2").textContent = ["After dark", "First light", "Daybreak"][i];
  $(".scene .line").textContent = [
    "Pinning holds this landscape in place while you scroll.",
    "Scrubbing ties the sunrise to your scroll position.",
    "Parallax moves the nearest ridge fastest. Scroll up to rewind.",
  ][i];
  scene.style.setProperty("--story-progress", p * 100 + "%");
  const c = scene.querySelector("canvas");
  art(c, 1, paused ? [0.1, 0.52, 0.99][i] : p);
}
function filters() {
  const cats = Object.keys(groups),
    more = cats.slice(4),
    on = (v) => (filter === v ? "on" : "");
  $("#filters").innerHTML =
    ["All", ...cats.slice(0, 4)]
      .map(
        (v) =>
          '<button class="' +
          on(v) +
          '" aria-pressed="' +
          !!on(v) +
          '">' +
          v +
          "</button>",
      )
      .join("") +
    '<label class="' +
    (more.includes(filter) ? "on" : "") +
    '">' +
    (more.includes(filter) ? filter : "More") +
    icon("more") +
    '<select aria-label="More categories"><option disabled selected>More categories</option>' +
    more.map((v) => "<option>" + v + "</option>").join("") +
    "</select></label>";
  $$("#filters button").forEach(
    (b) =>
      (b.onclick = () => {
        filter = b.textContent;
        filters();
        render();
      }),
  );
  $("#filters select").onchange = (e) => {
    filter = e.target.value;
    filters();
    render();
  };
}
function render() {
  observer.disconnect();
  visible.clear();
  const q = query.value.trim().toLowerCase();
  let rows = [...new Set(order)]
    .map((id) => terms[id])
    .filter(
      (t) =>
        (page !== "Saved" || saved.has(t.id)) &&
        (filter === "All" || groups[filter].includes(t.id)) &&
        [t.name, t.meaning, t.tech, aliases[t.id] || ""]
          .join(" ")
          .toLowerCase()
          .includes(q),
    );
  if (page === "Index") rows.sort((a, b) => a.name.localeCompare(b.name));
  cards.className = page === "Index" ? "list" : "";
  cards.innerHTML = rows
    .map(
      ({ id, name, category }, i) =>
        '<article><button class="poster" aria-label="Explore ' +
        name +
        '"><canvas data-id="' +
        id +
        '"></canvas><span class="num">' +
        String([...new Set(order)].indexOf(id) + 1).padStart(2, "0") +
        '</span><span class="expand">' +
        icon("arrow") +
        '</span></button><div class="caption"><button>' +
        name +
        '</button><button class="save" data-save="' +
        id +
        '"></button></div><small>' +
        category +
        "</small></article>" +
        (page === "Gallery" && i === 5 && filter === "All" && !q ? story : ""),
    )
    .join("");
  if (!rows.length)
    cards.innerHTML =
      "<p>" +
      (page === "Saved" && !saved.size
        ? "Bookmark a term in the gallery to save it here."
        : "No matches. Try another term or choose All.") +
      "</p>";
  scene = $(".scene");
  scrollStory();
  $$("article").forEach((el, i) => {
    const c = el.querySelector("canvas");
    observer.observe(c);
    interact(c);
    el.querySelectorAll("button:not(.save)").forEach(
      (b) => (b.onclick = () => show(rows[i])),
    );
  });
  bookmarks();
}
function show({ id, name, category, meaning, brief, tech }) {
  const click = [16, 27, 53, 61, 68].includes(id);
  $("#detail").innerHTML =
    '<div class="demo"><canvas data-id="' +
    id +
    '"></canvas></div><button class="circle" id="playDemo" aria-label="Play or pause example"></button><input type="range" min="0" max="100" id="range" value="38" aria-label="Demo position"><div class="info"><span class="mono">' +
    category +
    " / " +
    (click ? "Tap to toggle" : "Drag to explore") +
    '</span><h2 id="title">' +
    name +
    "</h2><p>" +
    meaning +
    "</p><small>Try " +
    tech +
    (id >= 96
      ? " · WebGL study"
      : id >= 78 && id <= 80
        ? " · Live shader"
        : " · Canvas study") +
    "</small><blockquote>" +
    brief +
    '</blockquote><div class="actions"><button id="copy">' +
    icon("copy") +
    ' Copy prompt</button><button data-save="' +
    id +
    '"></button></div></div>';
  dialog.setAttribute("aria-labelledby", "title");
  dialog.showModal();
  dialog.scrollTop = 0;
  detail = $(".demo canvas");
  detail.hover = true;
  interact(detail);
  const toggle = $("#playDemo");
  toggle.innerHTML = icon(paused || click ? "play" : "pause");
  toggle.onclick = () => {
    if (detail.manual || (paused && !detail.play)) {
      detail.manual = false;
      detail.play = true;
      detail.x = undefined;
      toggle.innerHTML = icon("pause");
    } else {
      detail.p = +$("#range").value / 100;
      detail.manual = true;
      detail.play = false;
      toggle.innerHTML = icon("play");
    }
  };
  const seek = (v) => {
    toggle.innerHTML = icon("play");
    detail.manual = true;
    detail.p = v;
    detail.x = v;
    $("#range").value = v * 100;
    draw(detail);
  };
  if (click) {
    detail.onpointermove = null;
    detail.manual = true;
    detail.onclick = () => seek((detail.p ?? 0.38) > 0.5 ? 0.1 : 0.9);
  }
  $("#range").oninput = (e) => seek(e.target.value / 100);
  draw(detail);
  bookmarks();
  $("#copy").onclick = async (e) => {
    const b = e.currentTarget;
    const prompt = "Use " + name + ". " + brief;
    try {
      await navigator.clipboard.writeText(prompt);
      b.textContent = "Copied ✓";
    } catch {
      let field = document.createElement("textarea");
      field.value = prompt;
      $(".info").append(field);
      field.select();
      if (document.execCommand("copy")) {
        field.remove();
        b.textContent = "Copied ✓";
      } else b.textContent = "Select text below";
    }
  };
}
$(".close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
dialog.onclose = () => {
  detail = null;
  if (page === "Saved") render();
};
$("#projects").onclick = () => {
  $("#detail").innerHTML =
    '<div class="info"><h2 id="title">Project prompts</h2>' +
    projects
      .map(
        ([name, text]) =>
          "<h3>" + name + "</h3><blockquote>" + text + "</blockquote>",
      )
      .join("") +
    "</div>";
  dialog.showModal();
  dialog.scrollTop = 0;
};
$("#references").onclick = () => {
  const refs = [
    ["Codrops · Seam Transitions", "github.com/codrops/SeamTransitions"],
    [
      "Codrops · Glass transitions and WebGPU",
      "github.com/codrops/BreakingGlassTransitions",
    ],
    ["Codrops · Elastic Grid Scroll", "github.com/codrops/ElasticGridScroll"],
    ["Codrops · Gooey Sticky Menu", "github.com/codrops/GooeyStickyMenu"],
    [
      "Codrops · Image Motion Trails",
      "github.com/codrops/MotionTrailAnimations",
    ],
    ["Codrops · On-Scroll 3D Carousel", "github.com/codrops/3DCarousel"],
    ["W3C · Scroll-driven Animations", "drafts.csswg.org/scroll-animations-1/"],
    ["W3C · View Transitions", "drafts.csswg.org/css-view-transitions-1/"],
    ["GSAP · ScrollTrigger", "gsap.com/docs/v3/Plugins/ScrollTrigger/"],
    ["Motion · Layout animations", "motion.dev/docs/react-layout-animations"],
    [
      "MDN · Scroll-driven animations",
      "developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations",
    ],
    [
      "MDN · View transitions",
      "developer.mozilla.org/en-US/docs/Web/API/View_Transition_API",
    ],
    ["Three.js · 3D graphics", "threejs.org/docs/"],
    ["Lenis · Smooth scrolling", "www.npmjs.com/package/lenis"],
    [
      "Paper Shaders · Fluted glass, metaballs and dithering",
      "www.npmjs.com/package/@paper-design/shaders",
    ],
    [
      "Postprocessing · ASCII, chromatic aberration and god rays",
      "www.npmjs.com/package/postprocessing",
    ],
    [
      "Codrops · Sticky grid",
      "tympanus.net/codrops/2026/03/02/sticky-grid-scroll-building-a-scroll-driven-animated-grid/",
    ],
    [
      "Codrops · 3D scrollytelling",
      "tympanus.net/codrops/2026/04/28/more-than-a-portfolio-building-a-scroll-driven-3d-world-with-something-to-say/",
    ],
    [
      "Codrops · Infinite gallery",
      "tympanus.net/codrops/2026/07/30/building-an-infinite-gsap-scroll-gallery-with-parallax-and-flip-transitions/",
    ],
    [
      "Codrops · Kinetic typography",
      "tympanus.net/codrops/2026/11/10/kinetic-typography-gsap/",
    ],
    [
      "Codrops · Shape-aware ASCII",
      "tympanus.net/codrops/2026/09/04/beyond-the-luminance-ramp-a-shape-aware-ascii-renderer-in-three-js/",
    ],
    [
      "Codrops · Fluid reveal",
      "tympanus.net/codrops/2026/03/23/building-a-dual-scene-fluid-x-ray-reveal-effect-in-three-js/",
    ],
    [
      "Codrops · Emotion Agency",
      "tympanus.net/codrops/2026/12/18/emotion-agency/",
    ],
    ["Webflow · 2026 trends", "webflow.com/blog/web-design-trends-2026/"],
  ];
  $("#detail").innerHTML =
    '<div class="info"><h2 id="title">Reading list</h2>' +
    refs
      .map(
        ([title, url], i) =>
          (i === 16 ? "<h3>From the original brief</h3>" : "") +
          '<a target="_blank" rel="noopener" href="https://' +
          url +
          '">' +
          title +
          " ↗</a>",
      )
      .join("") +
    "</div>";
  dialog.showModal();
  dialog.scrollTop = 0;
};
$$("nav button").forEach(
  (b) =>
    (b.onclick = () => {
      page = b.dataset.page;
      hero.hidden = page !== "Gallery";
      $("#studio").hidden = hero.hidden;
      $("#sculpture").hidden = hero.hidden;
      $("#spatial").hidden = hero.hidden;
      hero.style.display = hero.hidden ? "none" : "";
      $("#heading").hidden = !hero.hidden;
      $("#heading").textContent =
        page === "Index" ? "A–Z index" : "Saved terms";
      $$("nav button").forEach((v) => v.classList.toggle("active", b === v));
      filter = "All";
      query.value = "";
      filters();
      render();
      window.scrollTo(0, 0);
    }),
);
query.oninput = render;
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && !dialog.open && document.activeElement !== query) {
    e.preventDefault();
    query.focus();
  }
});
function control() {
  $("#pause").innerHTML = icon(paused ? "play" : "pause");
  $("#pause").setAttribute(
    "aria-label",
    paused ? "Play motion" : "Pause motion",
  );
}
$("#pause").onclick = () => {
  paused = !paused;
  studyPlaying = !paused;
  control();
  updateStudyControl();
};
model.onpointerdown = (e) => {
  rotating = true;
  model.setPointerCapture(e.pointerId);
};
model.onlostpointercapture = () => (rotating = false);
model.onpointermove = (e) => {
  if (rotating) {
    angle += e.movementX * 0.009;
    tilt += e.movementY * 0.009;
    knot(model, angle, tilt);
  }
};
model.onkeydown = (e) => {
  if (e.key.startsWith("Arrow")) {
    e.preventDefault();
    angle += e.key === "ArrowRight" ? 0.1 : e.key === "ArrowLeft" ? -0.1 : 0;
    tilt += e.key === "ArrowDown" ? 0.1 : e.key === "ArrowUp" ? -0.1 : 0;
    knot(model, angle, tilt);
  }
};

const studioCanvas = $("#material-stage");
const progress = $("#material-progress");
const studioMotion = $("#material-motion");
let studioVisible = false;
let study = 0;
let studyPhase = 0.38;
let studyPlaying = !paused;
let studioX = 0.5;
let studioY = 0.5;

function drawStudy(value = Number(progress.value) / 100) {
  material(studioCanvas, study, value, studioX, studioY);
  progress.value = Math.round(value * 100);
}
function updateStudyControl() {
  studioMotion.innerHTML = icon(studyPlaying ? "pause" : "play");
  studioMotion.setAttribute(
    "aria-label",
    studyPlaying ? "Pause study" : "Play study",
  );
}
function selectStudy(mode) {
  study = mode;
  $$(".studio-choices button").forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      Number(button.dataset.material) === mode,
    );
  });
  $("#material-caption").textContent = terms[78 + mode].meaning;
  drawStudy();
}
$$(".studio-choices button").forEach((button) => {
  button.onclick = () => {
    const change = () => selectStudy(Number(button.dataset.material));
    if (paused || !document.startViewTransition) {
      change();
    } else {
      document.startViewTransition(change);
    }
  };
});
studioMotion.onclick = () => {
  studyPlaying = !studyPlaying;
  studyPhase = Number(progress.value) / 100;
  updateStudyControl();
};
progress.oninput = () => {
  studyPlaying = false;
  updateStudyControl();
  drawStudy();
};
studioCanvas.onpointermove = (event) => {
  const box = studioCanvas.getBoundingClientRect();
  studioX = clamp((event.clientX - box.left) / box.width);
  studioY = clamp((event.clientY - box.top) / box.height);
  if (!studyPlaying) drawStudy();
};
$("#material-term").onclick = () => show(terms[78 + study]);
new IntersectionObserver(([entry]) => {
  studioVisible = entry.isIntersecting;
  if (studioVisible) drawStudy();
}).observe(studioCanvas);
updateStudyControl();
$("#material-caption").textContent = terms[78].meaning;

let last = 0;
function animate(now) {
  requestAnimationFrame(animate);
  if (now - last < 33) return;
  frame += min(now - last, 50);
  last = now;
  if (dialog.open) {
    if (detail && (!paused || detail.play) && !detail.manual) {
      draw(detail);
      $("#range").value = (frame / 30) % 100;
    } else if (!paused && detail?.imageTrail?.length) {
      draw(detail);
    }
    return;
  }
  if (studioVisible && studyPlaying && !$("#studio").hidden) {
    studyPhase = (studyPhase + 0.006) % 2;
    drawStudy(1 - Math.abs(1 - studyPhase));
  }
  if (paused) return;
  if (!hero.hidden && !rotating && scrollY < hero.offsetHeight + 85)
    knot(
      model,
      angle + sin(frame / 4900) * 0.18,
      tilt + sin(frame / 3800) * 0.13,
    );
  visible.forEach((c) => {
    if (c.hover) draw(c);
  });
}
window.addEventListener("scroll", scrollStory, { passive: true });
window.onresize = () => {
  knot(model, angle, tilt);
  visible.forEach(draw);
  if (detail) draw(detail);
  scrollStory();
  drawStudy();
};
filters();
render();
control();
knot(model, angle, tilt);
requestAnimationFrame(animate);
