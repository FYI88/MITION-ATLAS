const spatialStudies = [
  {
    name: "Lightwell",
    heading: "Through the lightwell",
    description:
      "Follow a camera through a sequence of concrete frames. Distant surfaces dissolve into blue haze.",
    terms: [96, 97],
  },
  {
    name: "Afterimage",
    heading: "A field becomes a word",
    description:
      "A cloud of points settles into a word, then turns to reveal its depth.",
    terms: [98, 99],
  },
  {
    name: "Threshold",
    heading: "A window into another scene",
    description:
      "Push through the opening. The landscape inside follows a different camera from the chamber around it.",
    terms: [100, 101],
  },
];

function spatialEase(start, end, value) {
  const fraction = clamp((value - start) / (end - start));
  return fraction * fraction * (3 - 2 * fraction);
}

function drawLightwell(g, w, h, p) {
  const horizon = g.createLinearGradient(0, 0, 0, h);
  horizon.addColorStop(0, "#101f36");
  horizon.addColorStop(0.58, "#5d7998");
  horizon.addColorStop(1, "#bcd4df");
  g.fillStyle = horizon;
  g.fillRect(0, 0, w, h);

  const cameraZ = p * 65;
  const lens = h * 0.86;
  const vanishingX = w * 0.54 + h * 0.22 * sin(p * 5 - 0.6);
  const vanishingY = h * (0.43 + 0.12 * sin(p * 4));
  const project = (x, y, z) => {
    const scale = lens / max(1, z - cameraZ);
    return [vanishingX + x * scale, vanishingY + y * scale];
  };
  const slab = (vertices, color) => {
    g.beginPath();
    vertices.forEach(([x, y, z], i) => {
      if (!i) g.moveTo(...project(x, y, z));
      else g.lineTo(...project(x, y, z));
    });
    g.closePath();
    g.fillStyle = color;
    g.fill();
  };
  for (let i = 26; i >= 0; i--) {
    const z = 10 + i * 5.3;
    const d = z - cameraZ;
    if (d < 1) continue;
    const offset = 1.35 * sin(i * 0.67);
    const left = offset - 4,
      right = offset + 4;
    const top = -3.5 - 0.44 * cos(i * 0.52),
      bottom = 4.1;
    const light = i % 4 === 0;
    const fog = 1 - exp(-d * 0.024);
    g.globalAlpha = 1 - fog * 0.88;
    slab(
      [
        [left, bottom - 0.3, z],
        [right, bottom - 0.3, z],
        [right, bottom, z + 3.9],
        [left, bottom, z + 3.9],
      ],
      "#97a3a7",
    );
    slab(
      [
        [left, top, z],
        [left + 0.58, top, z],
        [left + 0.58, bottom, z],
        [left, bottom, z],
      ],
      light ? "#d67a49" : "#ddd9c9",
    );
    slab(
      [
        [left + 0.58, top, z],
        [left + 0.58, top, z + 2],
        [left + 0.58, bottom, z + 2],
        [left + 0.58, bottom, z],
      ],
      "#465874",
    );
    slab(
      [
        [right - 0.58, top, z],
        [right, top, z],
        [right, bottom, z],
        [right - 0.58, bottom, z],
      ],
      light ? "#e59558" : "#c3c9c6",
    );
    slab(
      [
        [left, top, z],
        [right, top, z],
        [right, top + 0.49, z],
        [left, top + 0.49, z],
      ],
      light ? "#f5bc81" : "#e8dfcf",
    );
    slab(
      [
        [left, top + 0.49, z],
        [right, top + 0.49, z],
        [right, top + 0.49, z + 1.3],
        [left, top + 0.49, z + 1.3],
      ],
      "#344563",
    );
  }
  g.globalAlpha = 1;
  const glow = g.createRadialGradient(
    vanishingX,
    vanishingY,
    4,
    vanishingX,
    vanishingY,
    h * 0.47,
  );
  glow.addColorStop(0, "#d8f5ff74");
  glow.addColorStop(1, "#a1caff00");
  g.fillStyle = glow;
  g.fillRect(0, 0, w, h);
}

let signalTargets;
function getSignalTargets() {
  if (signalTargets) return signalTargets;
  const mask = document.createElement("canvas");
  mask.width = 480;
  mask.height = 124;
  const context = mask.getContext("2d");
  context.font = "900 108px Inter, Arial, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("SIGNAL", 240, 64, 462);
  const pixels = context.getImageData(0, 0, 480, 124).data;
  signalTargets = [];
  for (let y = 0; y < 124; y += 3) {
    for (let x = 0; x < 480; x += 3) {
      if (pixels[(y * 480 + x) * 4 + 3] > 128)
        signalTargets.push([(x - 240) / 34, (y - 64) / 34]);
    }
  }
  return signalTargets;
}

function drawAfterimage(g, w, h, p) {
  g.fillStyle = "#171b13";
  g.fillRect(0, 0, w, h);
  g.strokeStyle = "#d7ff6617";
  g.lineWidth = 1;
  for (let x = (w * 0.5) % 35; x < w; x += 35) {
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x, h);
    g.stroke();
  }
  for (let y = (h * 0.5) % 35; y < h; y += 35) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(w, y);
    g.stroke();
  }
  const targets = getSignalTargets();
  const morph = spatialEase(0.08, 0.71, p);
  const turn = (1 - morph) * 0.8 + spatialEase(0.77, 1, p) * 0.58;
  const lens = min(w / 18, h / 10);
  for (let i = 0; i < targets.length; i++) {
    const [targetX, targetY] = targets[(i * 93 + (i % 17)) % targets.length];
    const angle = i * 2.399963;
    const noise = sin(i * 127.7);
    const amplitude = 2.5 + 2.3 * sin(i * 0.61) ** 2;
    const x = targetX * morph + cos(angle + p * 3) * amplitude * (1 - morph);
    const y =
      targetY * morph + sin(angle + p * 3) * amplitude * 0.69 * (1 - morph);
    const depth =
      (1 - morph) * noise * 4 + noise * spatialEase(0.76, 1, p) * 0.8;
    const rotatedX = x * cos(turn) + depth * sin(turn);
    const rotatedZ = depth * cos(turn) - x * sin(turn);
    const scale = (lens * 16) / (16 - rotatedZ);
    g.globalAlpha = 0.48 + 0.49 * clamp((rotatedZ + 4) / 8);
    g.fillStyle = i % 5 ? "#d1fb62" : "#f4ffcf";
    const size = max(1.1, scale * 0.067);
    g.fillRect(w * 0.5 + rotatedX * scale, h * 0.56 + y * scale, size, size);
  }
  g.globalAlpha = 1;
}

function drawThreshold(g, w, h, p) {
  const sky = g.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#171029");
  sky.addColorStop(0.63, "#873b62");
  sky.addColorStop(1, "#dc8872");
  g.fillStyle = sky;
  g.fillRect(0, 0, w, h);
  const centerX = w * 0.53 + h * 0.06 * sin(p * 3);
  const centerY = h * 0.48;
  const radius =
    min(w * 0.32, h * 0.39) * (0.63 + 4.25 * spatialEase(0.04, 1, p));
  for (let i = 0; i < 17; i++) {
    const fraction = i / 16;
    const y = h * (0.57 + fraction ** 2 * 0.43);
    g.strokeStyle = "#f6b1ac3c";
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(w, y);
    g.stroke();
  }
  for (let i = -12; i <= 12; i++) {
    g.beginPath();
    g.moveTo(centerX + i * 16, h * 0.57);
    g.lineTo(centerX + i * h * 0.23, h);
    g.stroke();
  }
  g.save();
  g.beginPath();
  g.ellipse(centerX, centerY, radius * 0.77, radius, -0.2, 0, tau);
  g.clip();
  const interior = g.createLinearGradient(0, 0, 0, h);
  interior.addColorStop(0, "#101e40");
  interior.addColorStop(1, "#414c8a");
  g.fillStyle = interior;
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 100; i++) {
    g.fillStyle = i % 3 ? "#b4c7fa" : "#f9ebd9";
    g.fillRect(
      (((i * 357.61) % 601) / 601) * w,
      (((i * 133.73) % 541) / 541) * h * 0.66,
      i % 5 ? 1 : 2.3,
      i % 5 ? 1 : 2.3,
    );
  }
  g.beginPath();
  g.arc(w * (0.63 - 0.12 * p), h * 0.37, h * 0.11, 0, tau);
  g.fillStyle = "#ffdcb6";
  g.fill();
  for (let layer = 0; layer < 4; layer++) {
    g.beginPath();
    g.moveTo(0, h);
    for (let x = 0; x <= w + 4; x += 4) {
      const phase = (x / h) * 5 + layer * 2.25 + p * (layer + 1);
      const y =
        h *
        (0.6 + layer * 0.087 + sin(phase) * 0.065 + cos(phase * 1.71) * 0.032);
      g.lineTo(x, y);
    }
    g.lineTo(w, h);
    g.fillStyle = ["#6f78b3", "#4f558d", "#352e62", "#1e193c"][layer];
    g.fill();
  }
  g.restore();
  g.beginPath();
  g.ellipse(centerX, centerY, radius * 0.77, radius, -0.2, 0, tau);
  g.shadowColor = "#ffd299";
  g.shadowBlur = 22;
  g.strokeStyle = "#ffe3b8";
  g.lineWidth = max(2, h * 0.008);
  g.stroke();
  g.shadowBlur = 0;
}

function drawSpatial(canvas, study, progress) {
  if (drawSpatialWebGL(canvas, study, progress)) {
    canvas.dataset.renderer = "webgl";
    return;
  }
  canvas.dataset.renderer = "canvas";
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  if (!w || !h) return;
  const dpr = min(devicePixelRatio, 1.7);
  if (
    canvas.width !== Math.round(w * dpr) ||
    canvas.height !== Math.round(h * dpr)
  ) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const g = canvas.getContext("2d");
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  [drawLightwell, drawAfterimage, drawThreshold][study](g, w, h, progress);
}

function spatialPreview(canvas, id, progress) {
  const study = floor((id - 96) / 2);
  drawSpatial(canvas, study, study === 1 ? 0.35 + progress * 0.65 : progress);
}

const spatialSection = document.getElementById("spatial");
const spatialTrack = spatialSection.querySelector(".spatial-track");
const spatialStage = spatialSection.querySelector(".spatial-stage");
const spatialCanvas = document.getElementById("spatial-canvas");
const spatialProgress = document.getElementById("spatial-progress");
const spatialChoiceButtons = [
  ...spatialSection.querySelectorAll("[data-study-choice]"),
];
const spatialTermButtons = [
  ...spatialSection.querySelectorAll(".spatial-terms button"),
];
const spatialReducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let spatialSelection = 0;
let spatialValue = 0;
let spatialFramePending = false;
let renderedProgress = 0;
let cameraFrame = 0;
let cameraTime = 0;

function renderSpatialCamera(time) {
  cameraFrame = 0;
  const elapsed = cameraTime ? Math.min(time - cameraTime, 65) : 16;
  cameraTime = time;
  renderedProgress +=
    (spatialValue - renderedProgress) * (1 - Math.exp(-elapsed / 68));
  const settled = Math.abs(renderedProgress - spatialValue) < 0.0015;
  if (settled) renderedProgress = spatialValue;
  drawSpatial(spatialCanvas, spatialSelection, renderedProgress);
  if (!settled && !spatialSection.hidden) {
    cameraFrame = requestAnimationFrame(renderSpatialCamera);
  } else {
    cameraTime = 0;
  }
}

function paintSpatial(progress, smooth = false) {
  spatialValue = clamp(progress);
  spatialProgress.value = Math.round(spatialValue * 1000);
  spatialStage.style.setProperty(
    "--spatial-progress",
    100 * spatialValue + "%",
  );
  if (smooth && !spatialReducedMotion.matches) {
    if (!cameraFrame) cameraFrame = requestAnimationFrame(renderSpatialCamera);
    return;
  }
  cancelAnimationFrame(cameraFrame);
  cameraFrame = 0;
  cameraTime = 0;
  renderedProgress = spatialValue;
  drawSpatial(spatialCanvas, spatialSelection, renderedProgress);
}

function selectSpatial(study) {
  spatialSelection = study;
  spatialStage.dataset.study = study;
  const entry = spatialStudies[study];
  document.getElementById("spatial-scene-title").textContent = entry.heading;
  document.getElementById("spatial-scene-description").textContent =
    entry.description;
  spatialChoiceButtons.forEach((button, index) =>
    button.setAttribute("aria-pressed", index === study),
  );
  spatialTermButtons.forEach((button, index) => {
    const term = terms[entry.terms[index]];
    button.textContent = term.name;
    button.onclick = () => show(term);
  });
  paintSpatial(spatialValue);
}

function spatialTrackMetrics() {
  return {
    offset: parseFloat(getComputedStyle(spatialStage).top) || 0,
    distance: max(1, spatialTrack.offsetHeight - spatialStage.offsetHeight),
  };
}

function seekSpatial(progress) {
  paintSpatial(progress);
  if (!spatialReducedMotion.matches) {
    const { offset, distance } = spatialTrackMetrics();
    const top = window.scrollY + spatialTrack.getBoundingClientRect().top;
    window.scrollTo({
      top: top - offset + distance * spatialValue,
      behavior: "instant",
    });
  }
}

function updateSpatialScroll() {
  if (
    spatialFramePending ||
    spatialSection.hidden ||
    spatialReducedMotion.matches
  )
    return;
  const bounds = spatialTrack.getBoundingClientRect();
  if (bounds.bottom < 0 || bounds.top > innerHeight) return;
  spatialFramePending = true;
  requestAnimationFrame(() => {
    spatialFramePending = false;
    const { offset, distance } = spatialTrackMetrics();
    const progress = clamp(
      (offset - spatialTrack.getBoundingClientRect().top) / distance,
    );
    if (abs(progress - spatialValue) > 0.0005) paintSpatial(progress, true);
  });
}

spatialChoiceButtons.forEach((button, index) => {
  button.onclick = () => selectSpatial(index);
});
spatialProgress.oninput = () =>
  seekSpatial(Number(spatialProgress.value) / 1000);
document.getElementById("spatial-reset").onclick = () => seekSpatial(0);
window.addEventListener("scroll", updateSpatialScroll, { passive: true });
new ResizeObserver(() => {
  if (!spatialSection.hidden) paintSpatial(spatialValue);
}).observe(spatialCanvas);
spatialReducedMotion.addEventListener("change", () => {
  paintSpatial(spatialValue);
  updateSpatialScroll();
});
selectSpatial(0);
