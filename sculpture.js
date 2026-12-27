const sculpture = document.getElementById("sculpture");
const sculptureTrack = sculpture.querySelector(".sculpture-track");
const sculptureStage = sculpture.querySelector(".sculpture-stage");
const sculptureModel = document.getElementById("sculpture-model");
const sculptureProgress = document.getElementById("sculpture-progress");
const sculptureFinish = document.getElementById("sculpture-finish");
const chapterButtons = [...sculpture.querySelectorAll("[data-chapter]")];
const partButtons = [...sculpture.querySelectorAll("[data-part]")];
const sculptureChapters = [
  [
    "Surface",
    "Light finds the edge.",
    "A tight crop reveals how each rib catches the light.",
  ],
  [
    "Form",
    "Three turns. One shape.",
    "Pull back to see the ribbon cross and return on itself.",
  ],
  [
    "Assembly",
    "Follow each arc.",
    "Separate the three sections. Select a part to see where it sits.",
  ],
];
const chapterStops = [0, 0.48, 1];
const reducedSculptureMotion = matchMedia("(prefers-reduced-motion: reduce)");
let currentChapter = -1;
let selectedPart = null;
let sculptureFrame = 0;
let storyProgress = 0;
let lastSculptureScroll = window.scrollY;

function smoothRange(a, b, p) {
  const u = clamp((p - a) / (b - a));
  return u * u * (3 - 2 * u);
}

function renderSculpture(canvas, p, finish, part, narrow = false) {
  const pullback = smoothRange(0.04, 0.49, p);
  const separation = smoothRange(0.61, 0.98, p);
  knot(
    canvas,
    0.05 + 1.08 * pullback - 0.46 * separation,
    0.12 + 0.25 * pullback,
    {
      finish,
      part,
      spread: separation,
      zoom: 2.72 - 1.41 * pullback - 0.49 * separation,
      centerX: narrow
        ? 0.52 + 0.12 * (1 - pullback)
        : 0.64 + 0.17 * (1 - pullback),
      centerY: 0.53 + 0.08 * (1 - pullback),
    },
  );
}

function sculpturePreview(canvas, id, p) {
  if (id === 90) renderSculpture(canvas, 0.31 * p, "copper", null, true);
  if (id === 91) renderSculpture(canvas, p, "silver", null, true);
  if (id === 92)
    renderSculpture(canvas, 0.75 + 0.25 * p, "silver", floor(p * 3) % 3, true);
  if (id === 93)
    renderSculpture(
      canvas,
      0.47,
      ["copper", "silver", "cobalt"][floor(p * 3) % 3],
      null,
      true,
    );
  if (id === 94) renderSculpture(canvas, 0.48 + 0.52 * p, "cobalt", null, true);
  if (id === 95)
    renderSculpture(
      canvas,
      chapterStops[floor(p * 3) % 3],
      "copper",
      null,
      true,
    );
}

function paintSculpture(p) {
  storyProgress = clamp(p);
  const chapter = p < 0.27 ? 0 : p < 0.69 ? 1 : 2;
  if (chapter !== currentChapter) {
    currentChapter = chapter;
    selectedPart = null;
    const [label, title, description] = sculptureChapters[chapter];
    document.getElementById("sculpture-label").textContent = label;
    document.getElementById("sculpture-chapter").textContent = title;
    document.getElementById("sculpture-description").textContent = description;
    sculpture.querySelector(".sculpture-parts").hidden = chapter !== 2;
    partButtons.forEach((button) =>
      button.setAttribute("aria-pressed", "false"),
    );
    chapterButtons.forEach((button, i) =>
      button.setAttribute("aria-pressed", i === chapter),
    );
  }
  sculptureProgress.value = Math.round(p * 1000);
  sculptureStage.style.setProperty("--sculpture-progress", p * 100 + "%");
  renderSculpture(
    sculptureModel,
    reducedSculptureMotion.matches ? chapterStops[chapter] : p,
    sculptureFinish.value,
    selectedPart,
    sculptureStage.clientWidth < 720,
  );
}

function trackLength() {
  return sculptureTrack.offsetHeight - sculptureStage.offsetHeight;
}
function followSculptureScroll() {
  if (sculpture.hidden || sculptureFrame) return;
  const bounds = sculptureTrack.getBoundingClientRect();
  if (
    bounds.bottom < 0 ||
    bounds.top > innerHeight ||
    window.scrollY === lastSculptureScroll
  )
    return;
  lastSculptureScroll = window.scrollY;
  sculptureFrame = requestAnimationFrame(() => {
    sculptureFrame = 0;
    const stickyTop = parseFloat(getComputedStyle(sculptureStage).top) || 0;
    paintSculpture(
      clamp(
        (stickyTop - sculptureTrack.getBoundingClientRect().top) /
          trackLength(),
      ),
    );
  });
}
function seekSculpture(p) {
  paintSculpture(p);
  if (reducedSculptureMotion.matches) return;
  const stickyTop = parseFloat(getComputedStyle(sculptureStage).top) || 0;
  const top = window.scrollY + sculptureTrack.getBoundingClientRect().top;
  window.scrollTo({
    top: top - stickyTop + p * trackLength(),
    behavior: "instant",
  });
  lastSculptureScroll = window.scrollY;
}

chapterButtons.forEach((button, i) => {
  button.onclick = () => seekSculpture(chapterStops[i]);
});
partButtons.forEach((button, i) => {
  button.onclick = () => {
    selectedPart = selectedPart === i ? null : i;
    partButtons.forEach((item, index) =>
      item.setAttribute("aria-pressed", index === selectedPart),
    );
    paintSculpture(storyProgress);
  };
});
sculptureFinish.onchange = () => paintSculpture(storyProgress);
sculptureProgress.oninput = () =>
  seekSculpture(Number(sculptureProgress.value) / 1000);
window.addEventListener("scroll", followSculptureScroll, { passive: true });
new ResizeObserver(() => {
  if (!sculpture.hidden) paintSculpture(storyProgress);
}).observe(sculptureStage);
reducedSculptureMotion.addEventListener("change", () =>
  paintSculpture(storyProgress),
);
