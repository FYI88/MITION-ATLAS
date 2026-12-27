const { sin, cos, PI, abs, sqrt, floor, min, max, pow, exp, hypot } = Math,
  tau = 2 * PI;
const clamp = (x, a = 0, b = 1) => max(a, min(b, x));
const knotFinishes = {
  copper: [
    "#631300",
    "#b32200",
    "#ff4003",
    "#ff955b",
    "#420900",
    "#6b0e00",
    "#b31b00aa",
    "#ff4a0900",
    "#ff6226",
  ],
  silver: [
    "#252529",
    "#605e66",
    "#c3c3cf",
    "#fff9ef",
    "#16151a",
    "#302d39",
    "#77737eaa",
    "#c4bfbd00",
    "#fff5de",
  ],
  cobalt: [
    "#12174b",
    "#2436a8",
    "#5988ff",
    "#becdff",
    "#080932",
    "#17245e",
    "#253ad6aa",
    "#315cff00",
    "#91aeff",
  ],
};
function knot(canvas, angle, tilt, options = {}) {
  const w = canvas.clientWidth,
    h = canvas.clientHeight,
    d = min(2, devicePixelRatio);
  if (
    canvas.width !== Math.round(w * d) ||
    canvas.height !== Math.round(h * d)
  ) {
    canvas.width = w * d;
    canvas.height = h * d;
  }
  const g = canvas.getContext("2d");
  g.setTransform(d, 0, 0, d, 0, 0);
  g.clearRect(0, 0, w, h);
  function point(t) {
    let x = sin(t) + 2 * sin(2 * t),
      y = cos(t) - 2 * cos(2 * t),
      z = -1.22 * sin(3 * t);
    let a = x * cos(angle) + z * sin(angle),
      b = z * cos(angle) - x * sin(angle);
    let c = y * cos(tilt) - b * sin(tilt);
    return [
      a * 0.91 - c * 0.415,
      a * 0.415 + c * 0.91,
      b * cos(tilt) + y * sin(tilt),
    ];
  }
  const N = 188,
    parts = [];
  for (let i = 0; i < N; i++) {
    const t = (tau * i) / N,
      [x, y, z] = point(t),
      [u, v, f] = point(t + 0.001);
    let r = Math.atan2(v - y, u - x),
      k = (f - z) / hypot(u - x, v - y, f - z);
    const segment = floor((i * 3) / N);
    const travel = options.spread ?? 0;
    const direction = [
      [-2.5, -1.1],
      [0.2, 2.4],
      [2.8, -0.75],
    ][segment];
    parts.push({
      x: x + direction[0] * travel,
      y: y + direction[1] * travel,
      z,
      r,
      k,
      segment,
    });
  }
  const s = min(w / 8.15, h / 8.65) * (options.zoom ?? 1);
  g.translate(w * (options.centerX ?? 0.5), h * (options.centerY ?? 0.49));
  g.scale(s, s);
  for (const { x, y, r, k, segment } of parts.sort((a, b) => a.z - b.z)) {
    g.save();
    g.globalAlpha = options.part != null && options.part !== segment ? 0.2 : 1;
    const color = knotFinishes[options.finish ?? "copper"];
    g.translate(x, y);
    g.rotate(r);
    let rad = 0.855,
      rx = rad * abs(k) + 0.035;
    g.scale(rx, rad);
    const grad = g.createLinearGradient(
      -0.6 * cos(r),
      sin(r),
      0.6 * cos(r),
      -sin(r),
    );
    grad.addColorStop(0, color[0]);
    grad.addColorStop(0.28, color[1]);
    grad.addColorStop(0.67, color[2]);
    grad.addColorStop(1, color[3]);
    g.beginPath();
    g.arc(0, 0, 1, 0, tau);
    g.fillStyle = grad;
    g.fill();
    const shade = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    shade.addColorStop(0, color[4]);
    shade.addColorStop(0.69, color[5]);
    shade.addColorStop(0.91, color[6]);
    shade.addColorStop(0.98, color[7]);
    shade.addColorStop(1, color[8]);
    g.fillStyle = shade;
    g.fill();
    g.restore();
  }
}
const ink = "#151513",
  paper = "#fffbee",
  orange = "#ff4d14";
const colors = [
  "#a5c7ff",
  "#c9baff",
  "#ff6228",
  "#f4d86a",
  "#abc5b0",
  "#ffaece",
  "#a5c7ff",
  "#d0bffa",
  "#ff9461",
  "#f2d770",
  "#b7dacf",
  "#f9beda",
];
function art(canvas, id, p, x = 0.5, y = 0.5, active = false) {
  const g = canvas.getContext("2d"),
    d = min(2, devicePixelRatio),
    W = Math.round(canvas.clientWidth * d),
    H = Math.round(canvas.clientHeight * d);
  if (!W || !H) return;
  if (canvas.width !== W || canvas.height !== H) {
    canvas.width = W;
    canvas.height = H;
  }
  const h = 320,
    w = (h * W) / H;
  g.save();
  g.setTransform(H / h, 0, 0, H / h, W / 2, H / 2);
  const t = p * tau,
    a = (1 - cos(t)) / 2,
    X = (x - 0.5) * w,
    Y = (y - 0.5) * h;
  const rect = (x, y, w, h, c = ink, r = 0) => {
    g.fillStyle = c;
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    g.fill();
  };
  const disk = (x, y, r, c = ink) => {
    g.fillStyle = c;
    g.beginPath();
    g.arc(x, y, r, 0, tau);
    g.fill();
  };
  const line = (x, y, u, v, c = ink, b = 2) => {
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(u, v);
    g.strokeStyle = c;
    g.lineWidth = b;
    g.stroke();
  };
  const type = (s, x, y, size, c = ink, b = 700, font = "Inter") => {
    g.font = b + " " + size + "px " + font;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = c;
    g.fillText(s, x, y);
  };
  const loop = (n, f) => {
    for (let i = 0; i < n; i++) f(i);
  };
  const bg = (c) => rect(-w / 2 - 1, -161, w + 2, 322, c);
  const grid = (c, step = 24) => {
    for (let j = -480; j < 480; j += step) {
      line(j, -200, j, 200, c, 1);
      line(-480, j, 480, j, c, 1);
    }
  };
  const sky = (c, b) => {
    let l = g.createLinearGradient(0, -160, 0, 160);
    l.addColorStop(0, c);
    l.addColorStop(1, b);
    bg(l);
  };
  const landscape = (p, night = false) => {
    sky(night ? "#252057" : "#7fadff", night ? "#faa177" : "#e5eeff");
    disk(63, -70 + p * 38, 40, paper);
    ["#7099ed", "#4973db", "#204aca", "#112989", "#07154c"].forEach((c, i) => {
      g.beginPath();
      g.moveTo(-w / 2, 170);
      for (let j = -w / 2; j <= w / 2 + 2; j += 1) {
        const u = j + i * 151 + p * 35 * (i + 1);
        const ridge =
          cos(u * 0.015) * 34 +
          sin(u * 0.032) * 10 +
          cos(u * 0.074) * 5 +
          sin(u * 0.19) * 2 +
          sin(u * 0.58) * 1.4 +
          sin(u * 1.684) * 0.8 +
          cos(u * 2.553) * 0.46;
        g.lineTo(j, -38 + i * 44 + ridge - p * i * 9);
      }
      g.lineTo(w / 2 + 2, 170);
      g.fillStyle = night
        ? ["#9a6d99", "#755789", "#422f6c", "#241850", "#0e0b2d"][i]
        : c;
      g.fill();
    });
  };
  const card = (x, y, c, n) => {
    rect(x - 62, y - 81, 124, 162, c, 6);
    type(n, x, y, 57, ink);
  };
  const orbit = (r, b) => {
    g.beginPath();
    g.ellipse(0, 0, r, b, 0, 0, tau);
    g.strokeStyle = ink;
    g.lineWidth = 2;
    g.stroke();
  };
  const lens = (x, y, r) => {
    for (let j = 0; j < 12; j++)
      disk(x, y, r * (1 - j / 13), j % 2 ? "#202024" : "#505055");
    disk(x, y, r * 0.35, ink);
    disk(x - r * 0.11, y - r * 0.13, r * 0.08, paper);
  };
  const pointer = (x, y) => {
    g.save();
    g.translate(x, y);
    g.rotate(-0.36);
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0, 55);
    g.lineTo(14, 43);
    g.lineTo(22, 63);
    g.lineTo(32, 59);
    g.lineTo(24, 39);
    g.lineTo(43, 38);
    g.closePath();
    g.fillStyle = ink;
    g.fill();
    g.strokeStyle = "white";
    g.lineWidth = 3;
    g.stroke();
    g.restore();
  };
  bg(colors[Math.floor(id / 6)] ?? paper);
  switch (id) {
    case 0:
      landscape(p);
      break;
    case 1:
      landscape(1 - p, true);
      g.globalAlpha = clamp((p - 0.15) / 0.68);
      landscape(1 - p);
      g.globalAlpha = 1;
      break;
    case 2:
      g.rotate(t);
      loop(18, (i) => {
        g.rotate(tau / 18);
        rect(36, -11, 92, 21, ink, 9);
      });
      break;
    case 17:
      g.rotate(t);
      loop(14, (i) => {
        g.rotate(0.18);
        orbit(112, 22 + i * 3);
      });
      break;
    case 3:
      rect(-165, -96, 123, 192, orange);
      type("01", -103, 0, 61);
      loop(9, (i) => rect(-20, 55 * i - 220 * p - 90, 166, 34, ink, 4));
      break;
    case 4:
    case 5:
      loop(7, (i) =>
        card(
          138 * (i - (id === 5 ? Math.round(p * 4) : p * 4) - 1),
          0,
          [paper, orange, "#859af8"][i % 3],
          i + 1,
        ),
      );
      break;
    case 6:
      g.scale(0.86 + 0.19 * a, 1.12 - 0.25 * a);
      g.letterSpacing = "-9px";
      for (let i = 6; i >= 0; i--) {
        g.font = "760 145px Inter";
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.lineWidth = 1.5;
        g.strokeStyle = ink;
        g.strokeText("Move", -11 + i * 3, -24 + i * 10);
        if (!i) {
          g.fillStyle = ink;
          g.fillText("Move", -11, -24);
        }
      }
      g.letterSpacing = "0px";
      break;
    case 7:
      loop(5, (i) =>
        type("SPLIT"[i], (i - 2) * 66, 48 * sin(t - 0.65 * i), 100),
      );
      break;
    case 8:
      type(
        "DECODE"
          .split("")
          .map((v, i) => (i <= p * 8 ? v : "&?*#/!$"[(i + floor(12 * p)) % 7]))
          .join(""),
        0,
        0,
        76,
      );
      break;
    case 9:
      type("Axis", 0, 0, 136, ink, Math.round(180 + x * 720));
      break;
    case 10:
      for (let j = -2; j < 4; j++) type("STUDIO ✳", 330 * (j - p), 0, 67);
      break;
    case 11:
      let l = g.createLinearGradient(-120, -80, 120, 80);
      loop(15, (i) =>
        l.addColorStop(i / 14, "hsl(" + (t * 43 + i * 15) + ",90%,47%)"),
      );
      type("Aa", 0, 0, 216, l, 850);
      break;
    case 12:
      {
        let u = active ? X * 0.32 : 0,
          v = active ? Y * 0.32 : 0;
        for (let i = 4; i >= 1; i--) {
          g.beginPath();
          g.roundRect(
            u - 93 - i * 20,
            v - 37 - i * 20,
            186 + i * 40,
            74 + i * 40,
            100,
          );
          g.lineWidth = 1.2;
          g.strokeStyle = "#40140060";
          g.stroke();
        }
        rect(u - 102, v - 44, 204, 88, ink, 55);
        type("Hover me", u, v, 26, paper, 530);
        pointer(active ? X : 55, active ? Y : 16);
      }
      break;
    case 13:
      loop(10, (i) =>
        disk(
          X - 7 * i + sin(t - 0.35 * i) * 75,
          Y + cos(t - 0.35 * i) * 60,
          3 + i * 2,
        ),
      );
      break;
    case 14:
      bg(ink);
      disk(X, Y, 91, paper);
      g.clip();
      grid(orange);
      type("LOOK", 0, 0, 88);
      break;
    case 15:
      bg("#ffe178");
      g.transform(1, (x - 0.5) * 0.6, (y - 0.5) * 0.55, 1, 0, 0);
      card(0, 0, paper, "A");
      break;
    case 16:
      disk(0, 0, 88, paper);
      type(p > 0.5 ? "★" : "☆", 0, 0, 109 + 10 * sin(t), orange, 500, "Arial");
      break;
    case 18:
      landscape(0, true);
      g.globalAlpha = a;
      landscape(0);
      g.globalAlpha = 1;
      break;
    case 19:
      disk(-125 + 145 * a, 65 - 70 * a, 32 + 103 * a);
      break;
    case 20:
      bg(ink);
      disk(0, 0, 15 + 300 * p, paper);
      g.clip();
      landscape(0.4);
      break;
    case 21:
      g.beginPath();
      loop(181, (i) => {
        let r = 96 + 43 * a * cos((i * 8 * PI) / 180);
        g.lineTo(r * cos((i * PI) / 90), r * sin((i * PI) / 90));
      });
      g.fillStyle = ink;
      g.fill();
      break;
    case 22:
      loop(3, (i) => {
        let q = i - 1;
        let u = q * 123;
        rect(
          u * cos(t) - 54,
          q * sin(t) * 60 - 54,
          108,
          108,
          [orange, paper, "#9581ef"][i],
          10,
        );
        type(i + 1, u * cos(t), q * sin(t) * 60, 43);
      });
      break;
    case 23:
      landscape(0.35, p < 0.5);
      rect((p * 2 - 1.5) * w, -160, w, 320);
      break;
    case 24:
    case 39:
      {
        let b = id === 24 ? 180 : 85 + 170 * a;
        rect(-168, -107, b, 214, ink, 15);
        loop(2, (i) =>
          rect(b - 158, -107 + i * 112, 326 - b, 102, i ? orange : paper, 15),
        );
      }
      break;
    case 25:
      loop(3, (i) =>
        loop(3, (j) =>
          rect(
            -161 + i * 110,
            -235 + j * 156 + i * 47 + 20 * a,
            100,
            146,
            [orange, paper, ink][(i + j) % 3],
            8,
          ),
        ),
      );
      break;
    case 26:
    case 36:
      loop(3, (i) => {
        g.save();
        if (id === 26) g.rotate((i - 1) * (0.22 + a * 0.48));
        card(
          id === 26 ? (i - 1) * 42 : 0,
          id === 26 ? 0 : -40 + i * 39 + max(0, i - p * 3) * 170,
          [orange, "#a594ee", paper][i],
          i + 1,
        );
        g.restore();
      });
      break;
    case 61:
      disk(0, -15, 88, ink);
      type(p > 0.5 ? "42 mm" : "+", 0, -15, p > 0.5 ? 30 : 60, paper);
      break;
    case 27:
      rect(-148, -76, 296, 66 + 90 * a, paper, 8);
      type("Details", -84, -43, 22);
      type(a > 0.5 ? "−" : "+", 109, -43, 32);
      loop(3, (i) => rect(-124, -5 + 23 * i * a, 192 - 35 * i, 8 * a));
      break;
    case 28:
      disk(55 * cos(t), 30, 89, orange);
      disk(-90, 52, 66, "#5352ff");
      g.filter = "blur(16px)";
      g.save();
      g.beginPath();
      g.roundRect(-136, -79, 272, 158, 18);
      g.clip();
      g.drawImage(canvas, -w / 2, -160, w, h);
      g.restore();
      g.filter = "none";
      rect(-136, -79, 272, 158, "#ffffff65", 18);
      type("Glass", 0, 0, 31);
      break;
    case 29:
      loop(3, (i) => {
        let u = sin(t + i * 2) * 142,
          v = cos(t + i * 2) * 91,
          l = g.createRadialGradient(u, v, 0, u, v, 250);
        l.addColorStop(0, ["#ff3800", "#5836ff", "#fff940"][i]);
        l.addColorStop(1, "transparent");
        bg(l);
      });
      break;
    case 30:
      loop(12, (i) =>
        rect(i * 25 - 148, -60 + 51 * sin(t - i * 0.45), 18, 120, ink, 10),
      );
      break;
    case 31:
      loop(2, (i) => {
        line(-150, i * 80 - 40, 150, i * 80 - 40);
        disk(
          (i ? 1 - (1 - p) ** 4 : p) * 300 - 150,
          i * 80 - 40,
          24,
          i ? ink : orange,
        );
      });
      break;
    case 32:
      disk(130 - 260 * cos(15 * p) * exp(-5 * p), 0, 41);
      break;
    case 33:
    case 35:
      orbit(145, 91);
      disk(145 * cos(t), 91 * sin(t), 20);
      if (id === 35) {
        disk(0, 0, 47, orange);
        disk(145 * cos(-2 * t), 91 * sin(-2 * t), 14);
      }
      break;
    case 34:
      loop(120, (i) => {
        const r = (p + (i % 7) * 0.04) * 154;
        disk(
          r * cos(i * 7),
          r * sin(i * 7),
          2 + (1 - p) * 6,
          i % 3 ? ink : orange,
        );
      });
      break;
    case 67:
      bg(ink);
      loop(230, (i) => {
        let r = ((p + i * 0.618) % 1) ** 2 * 290;
        disk(
          r * cos(i * 7),
          r * sin(i * 7),
          1 + r / 68,
          i % 3 ? paper : orange,
        );
      });
      break;
    case 37:
      bg(ink);
      loop(15, (i) => {
        let r = 5 * pow(70, ((i + p * 4) % 15) / 15);
        g.rotate(0.08);
        g.strokeStyle = orange;
        g.lineWidth = 1 + r * 0.05;
        g.strokeRect(-r, -r, 2 * r, 2 * r);
      });
      break;
    case 38:
      g.transform(1, 0, (x - 0.5) * 1.7, 1, 0, 0);
      rect(-110, -113, 220, 226, orange);
      type("Fast", 0, 0, 92);
      break;
    case 40:
      type("Ridge", 0, 0, 85);
      g.translate(X, Y);
      g.scale(0.37, 0.37);
      g.beginPath();
      g.rect(-215, -160, 430, 320);
      g.clip();
      landscape(0.4);
      break;
    case 41:
      loop(6, (i) =>
        loop(6, (j) => {
          let u = (i - 2.5) * 118 + X * 0.6,
            v = (j - 2.5) * 95 + Y * 0.65;
          rect(u - 55, v - 43, 110, 86, [ink, paper, orange][(i + j) % 3]);
          disk(u, v, 23, "#a184ff");
        }),
      );
      break;
    case 42:
      bg(ink);
      for (let i = -18; i < 19; i++)
        for (let j = -14; j < 15; j++) {
          let u = i * 9,
            v = j * 10,
            b = 0.52 + 0.36 * cos(t),
            r = hypot(u, v / b),
            q = hypot(r - 102, v * 0.14);
          if (q < 30)
            type(
              q > 23 ? (u * v > 0 ? "/" : "\\") : "@#*+."[floor(q / 5)],
              u,
              v,
              11,
              paper,
              500,
              "monospace",
            );
        }
      break;
    case 43:
      bg(paper);
      for (let u = -125; u <= 125; u += 9)
        for (let v = -125; v <= 125; v += 9)
          if (hypot(u, v) < 125)
            disk(u, v, 3.3 + (u * cos(t) + v * sin(t)) / 50);
      break;
    case 44:
      bg(paper);
      {
        let b = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
        g.fillStyle = ink;
        loop(130, (i) =>
          loop(65, (j) => {
            if (
              b[(i % 4) + 4 * (j % 4)] <
              8 + 8 * sin(i * 0.075 + t + j * 0.03)
            )
              g.fillRect(i * 5 - 325, j * 5 - 161, 5, 5);
          }),
        );
      }
      break;
    case 45:
    case 46:
      for (let j = -180; j < 180; j += 19) {
        g.beginPath();
        for (let i = -350; i < 355; i += 5) {
          let r = hypot(i - X, j - Y),
            k =
              id === 45
                ? 50 * cos(r * 0.046 - t) * exp(-r / 112)
                : 24 * sin(t + i * 0.027 + j * 0.015);
          g.lineTo(i, j + k);
        }
        g.strokeStyle = ink;
        g.lineWidth = 8;
        g.stroke();
      }
      break;
    case 47:
      reaction(g, canvas, w, p);
      break;
    case 48:
      bg("#eeeada");
      loop(350, (i) => {
        g.beginPath();
        g.arc(
          0,
          0,
          85 + 19 * sin(332 * i) + 3 * cos(i),
          0.43 + (i % 10) * 0.08,
          4.8 + sin(i * 82) * 0.9,
        );
        g.lineWidth = 1;
        g.strokeStyle = "#11100e32";
        g.stroke();
      });
      rect(75, 62, 25, 25, "#ce2010");
      type("ink", 3, 3, 40, ink, 400, "serif");
      break;
    case 49:
      bg(paper);
      grid("#20202040", 48);
      rect(-144, -96, 96, 144, orange);
      type("Grid", 43, 21, 75);
      break;
    case 50:
      type("Big", 0, 4, min(270, w * 0.58), ink, 830);
      break;
    case 51:
      disk(-65, 28, 102);
      rect(99, -108, 61, 61, orange);
      break;
    case 52:
      disk(0, 0, 21);
      break;
    case 53:
      rect(-103, -39, 234, 109);
      rect(-118 + 10 * a, -54 + 10 * a, 234, 109, ink);
      rect(-112 + 10 * a, -48 + 10 * a, 222, 97, "#fbee39");
      type("PRESS", 10 * a, 10 * a, 46);
      break;
    case 54:
      bg("#bed5ff");
      loop(7, (i) =>
        disk(-149 + 50 * i, 0, 74, "hsl(223,80%," + (72 - i * 8) + "%)"),
      );
      break;
    case 55:
      bg("#f1e5cb");
      disk(0, 0, 105, orange);
      loop(19000, (i) => {
        g.fillStyle = i % 2 ? "#0002" : "#fff5";
        g.fillRect(sin(i * 453.32) * 290, cos(i * 41.498) * 197, 1.5, 1.5);
      });
      break;
    case 56:
      bg("#edece6");
      rect(-400, 99, 800, 61, "#c0bfbc");
      loop(3, (i) => {
        let u = (i - 1) * 149 + 30 * sin(t);
        rect(u - 60, -78, 120, 141);
        rect(u - 56, -74, 112, 133, paper);
        disk(u, -8, 41, [ink, orange, "#644ace"][i]);
      });
      break;
    case 57:
      landscape(0.4);
      rect(X, -160, 500, 320);
      g.clip();
      landscape(0.4, true);
      line(X, -160, X, 160, paper, 5);
      break;
    case 58:
      g.scale(2.3 - 1.3 * p, 2.3 - 1.3 * p);
      rect(-149, -86, 298, 172, ink, 22);
      rect(72, -104, 48, 18, orange);
      lens(0, 0, 82);
      break;
    case 59:
      g.transform(1, -0.3, 0.4, 0.8, 0, 0);
      grid("#0003");
      rect(-127, -70, 230, 170, ink, 13);
      rect(-82, -99, 220, 168, paper, 13);
      disk(25, -15, 47, orange);
      break;
    case 60:
      landscape(p);
      rect(-111, 49, 222, 64, paper, 36);
      type("◀     Ⅱ     ▶", 0, 82, 25, ink, 500, "Arial");
      break;
    case 62:
      bg(ink);
      grid("#fff2");
      line(X, -160, X, 160, paper, 1);
      line(-400, Y, 400, Y, paper, 1);
      disk(X, Y, 9, orange);
      type(
        Math.round(X) + " / " + Math.round(Y),
        clamp(X, -125, 125),
        clamp(Y - 34, -121, 121),
        19,
        paper,
      );
      break;
    case 63:
      bg("#2345cb");
      grid("#fff4");
      loop(4, (i) => {
        orbit(100 - 18 * i, 100 - 18 * i);
        g.strokeStyle = paper;
        g.stroke();
      });
      line(-140, 0, 140, 0, paper);
      line(0, -135, 0, 135, paper);
      type("Ø 200", 149, -28, 18, paper);
      break;
    case 64:
    case 65:
      loop(4, (i) => {
        let y = (1.5 - i) * (16 + 43 * a);
        rect(-110, y, 220, 14, ink);
        g.save();
        g.translate(0, y + 14);
        g.scale(1, 0.27);
        disk(0, 0, 110);
        g.translate(0, -51);
        disk(0, 0, 110, i === 3 ? orange : "#888");
        disk(0, 0, 50);
        g.restore();
      });
      if (id === 65) {
        line(75, -(16 + 43 * a) * 1.5, 145, -101);
        type("Rim", 150, -116, 21);
      }
      break;
    case 66:
      loop(28, (i) => {
        g.rotate(0.06 + 0.075 * x);
        orbit(132, 44);
      });
      break;
    case 68:
      rect(-106, -55, 212, 110, p > 0.5 ? "#228952" : ink, 60);
      disk(p > 0.5 ? 51 : -51, 0, 45, paper);
      type(p > 0.5 ? "ON" : "OFF", p > 0.5 ? -45 : 45, 21, paper);
      break;
    case 69:
      disk(0, 0, 30 + p * 103, ink);
      disk(0, 0, 26 + p * 103, colors[11]);
      disk(0, 0, 25);
      break;
    case 70:
      disk(-140 + 280 * (1 - (1 - p) ** 4), 0, 39);
      break;
    case 72:
      bg("#dde8ec");
      disk(-52, 0, 130, orange);
      disk(85, 18, 93, ink);
      for (let j = -140; j < 175; j++) {
        const u = j + 20 * sin(j * 0.27 + t);
        for (const [cx, cy, r, c] of [
          [-52, 0, 130, orange],
          [85, 18, 93, ink],
        ]) {
          if (cx === -52) rect(j, -160, 1.2, 320, "#dde8ec");
          if (abs(u - cx) < r) {
            const v = sqrt(r * r - (u - cx) ** 2);
            rect(j, cy - v, 1.3, v * 2, c);
          }
        }
        rect(
          j,
          -160,
          1.2,
          320,
          "rgba(255,255,255," + (0.15 + 0.13 * cos(j * 0.27 + t)) + ")",
        );
      }
      break;
    case 73:
      bg("#e5ff66");
      g.fillStyle = ink;
      for (let i = -245; i <= 245; i += 2)
        for (let j = -150; j <= 150; j += 2) {
          const r = (i - 107 * cos(t)) ** 2 + (j - 49 * sin(t)) ** 2,
            s = (i + 107 * cos(t)) ** 2 + (j + 49 * sin(t)) ** 2;
          if (4100 / r + 3900 / s + 2025 / ((i - 30) ** 2 + (j + 55) ** 2) > 1)
            g.fillRect(i, j, 2, 2);
        }
      break;
    case 74:
      bg(ink);
      g.globalCompositeOperation = "lighter";
      ["#df0000", "#00dd00", "#0000df"].forEach((c, i) =>
        type("Flux", (i - 1) * a * 13, 0, 137, c, 760),
      );
      break;
    case 75:
      bg("#172222");
      g.translate(108 * sin(t), -126);
      loop(55, (i) => {
        g.rotate(0.107);
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(510, 0);
        g.lineTo(510, (i % 4) * 19);
        g.closePath();
        g.fillStyle = "rgba(255,237,180," + (0.14 + 0.13 * sin(i * 139)) + ")";
        g.fill();
      });
      disk(0, 0, 29, "#fff2b7");
      break;
    case 76:
      bg("#090614");
      g.shadowColor = "#ff5411";
      loop(5, (i) => {
        g.shadowBlur = 10 + i * 16;
        g.beginPath();
        g.arc(0, 0, 93, t, t + 4.7);
        g.strokeStyle = i === 4 ? "#fff6dd" : orange;
        g.lineWidth = 7;
        g.stroke();
      });
      break;
    case 77:
      bg("#c0b5ff");
      for (let i = -340; i < 340; i += 16)
        for (let k = 0; k < 2; k++) {
          g.beginPath();
          for (let j = -340; j < 340; j += 4) {
            let u = k ? i : j,
              v = k ? j : i,
              r = hypot(u - X, v - Y),
              b = 1 + 0.9 * exp((-r * r) / 5500);
            g.lineTo(X + (u - X) * b, Y + (v - Y) * b);
          }
          g.lineWidth = 2;
          g.strokeStyle = ink;
          g.stroke();
        }
      break;
    case 81: {
      bg("#f1e3cc");
      rect(-142, -104, 284, 208, "#dfdec8");
      for (let j = -98; j < 103; j += 5) {
        for (let i = -137; i < 140; i += 5) {
          if (hypot(i + 35, j + 15) < 78) disk(i, j, 2.1, "#ec4e33");
        }
      }
      g.globalCompositeOperation = "multiply";
      const offset = 27 * (p - 0.5);
      g.rotate(-0.42);
      for (let j = -65; j < 66; j += 6)
        rect(-33 + offset, j, 142, 3.5, "#204cce");
      break;
    }
    case 82: {
      bg("#ebe5ff");
      for (let i = -w / 2 - 40; i < w / 2 + 40; i += 19) {
        g.beginPath();
        for (let j = -172; j <= 172; j += 3) {
          const strength = exp(-((i - X) ** 2 + (j - Y) ** 2) / 9400);
          g.lineTo(i + 43 * strength * sin(j * 0.021 + t), j);
        }
        g.strokeStyle = ink;
        g.lineWidth = 7;
        g.stroke();
      }
      break;
    }
    case 83: {
      bg("#18122d");
      const step = 4;
      for (let i = -w / 2; i < w / 2; i += step) {
        const time = t - 3.8 * (i / w);
        const dx = i - 84 * sin(time);
        const y = 58 * cos(time);
        for (let j = 0; j < 3; j++) {
          const radius = 73 - j * 12;
          if (abs(dx) >= radius) continue;
          const length = sqrt(radius ** 2 - dx ** 2);
          rect(
            i,
            y - length + j * 7,
            step + 1,
            2 * length,
            ["#e64b64", "#f98c38", "#fbcd69"][j],
          );
        }
      }
      break;
    }
    case 84: {
      bg("#eee6db");
      const cell = 11;
      for (let y = -165; y < 170; y += cell) {
        for (let x = -w / 2; x < w / 2; x += cell) {
          const edge = -200 + 365 * p + 20 * sin(0.026 * x);
          const threshold = sin(x * 133.71 + y * 412.1);
          if (y > edge + 48 * threshold) continue;
          const radius = hypot(x, y + 45);
          const color =
            radius < 100 ? "#e7f670" : radius < 131 ? "#d9adff" : "#201834";
          rect(
            x,
            y,
            cell + (y < edge - 49 ? 1 : -2),
            cell + (y < edge - 49 ? 1 : -2),
            color,
          );
        }
      }
      break;
    }
    case 85: {
      bg("#13131e");
      const column = min(w / 4, 102);
      for (let i = -1; i <= 1; i++) {
        const offset = 114 * p + i * sin(PI * p) * 78;
        for (let j = -2; j < 4; j++) {
          const left = (i - 0.5) * column;
          const top = j * 98 - offset;
          rect(
            left + 3,
            top + 3,
            column - 6,
            89,
            ["#b4fdab", "#c1b5ff", "#ff6a3d"][(j + 3 + i) % 3],
            4,
          );
          disk(left + column / 2, top + 47, 22, "#13131e");
        }
      }
      break;
    }
    case 86: {
      bg("#eee8d9");
      const trail = canvas.imageTrail ?? [];
      const renderPrint = (x, y, index, size, fade) => {
        g.save();
        g.globalAlpha = fade;
        g.translate(x, y);
        g.rotate(0.19 * sin(index));
        rect(
          -size / 2,
          -size / 2,
          size,
          size,
          ["#fbbd43", "#bdc5ff", "#f76f43"][index % 3],
          4,
        );
        disk(0, 0, size * 0.34, ink);
        g.rotate(index * 0.4);
        rect(-size * 0.27, -6, size * 0.54, 12, paper);
        g.restore();
      };
      if (trail.length) {
        for (const print of trail) {
          const age = (performance.now() - print.time) / 760;
          if (age < 1)
            renderPrint(
              (print.x - 0.5) * w,
              (print.y - 0.5) * h,
              print.index,
              104 * (1 - 0.3 * age),
              1 - age,
            );
        }
      } else {
        loop(6, (i) =>
          renderPrint(
            sin(t - 0.3 * (6 - i)) * w * 0.31,
            cos(t * 0.7 - 0.4 * (6 - i)) * 86,
            i,
            58 + 9 * i,
            0.38 + 0.12 * i,
          ),
        );
      }
      break;
    }
    case 87: {
      bg("#efb5fc");
      const left = clamp(X, -w * 0.36, w * 0.36),
        top = clamp(Y, -125, 125);
      g.fillStyle = ink;
      for (let yy = -146; yy < 147; yy += 3) {
        for (let xx = -w * 0.48; xx < w * 0.49; xx += 3) {
          const base = max(0, abs(xx) - 68) ** 2 + (yy + 15) ** 2;
          const drop = (xx - left) ** 2 + (yy - top) ** 2;
          if (1150 / max(1, base) + 760 / max(1, drop) > 1)
            g.fillRect(xx, yy, 3, 3);
        }
      }
      type("Menu", -11, -15, 24, paper, 600);
      break;
    }
    case 88: {
      bg("#182348");
      const posters = Array.from({ length: 5 }, (_, i) => {
        const angle = (tau * i) / 5 + t;
        return { i, x: sin(angle), depth: cos(angle) };
      }).sort((a, b) => a.depth - b.depth);
      for (const item of posters) {
        g.save();
        g.translate(item.x * w * 0.31, -item.depth * 18);
        const size = 1 + 0.34 * item.depth;
        g.scale(size * (0.53 + 0.47 * abs(item.depth)), size);
        rect(
          -57,
          -75,
          114,
          150,
          ["#fba48a", "#fee17b", "#b3d6ff", "#c7c0ff", "#bef4b1"][item.i],
          5,
        );
        disk(0, -15, 35, "#182348");
        type("0" + (item.i + 1), 0, 48, 19);
        g.restore();
      }
      break;
    }
    case 89: {
      bg("#272038");
      disk(0, 2, 94, "#ffc06b");
      for (let i = -77; i < 90; i += 18) line(-108, i, 108, i, "#272038", 4);
      const vertices = Array.from({ length: 10 }, (_, i) => {
        const angle = (tau * i) / 10;
        return [cos(angle) * w, sin(angle) * 300];
      });
      for (let i = 0; i < 10; i++) {
        const [x1, y1] = vertices[i],
          [x2, y2] = vertices[(i + 1) % 10];
        const progress = clamp((p - 0.009 * i) * 1.2);
        g.save();
        g.translate(
          (x1 + x2) * 0.36 * progress,
          (y1 + y2) * 0.42 * progress + 155 * progress ** 2,
        );
        g.rotate(progress * (0.45 * cos(i * 11) + 0.15));
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(x1, y1);
        g.lineTo(x2, y2);
        g.closePath();
        g.clip();
        g.globalAlpha = 1 - progress * 0.56;
        bg(i % 2 ? "#9fb7e2" : "#b8d3ed");
        disk(-22, -30, 90, "#6386c4");
        g.restore();
        if (p > 0.05)
          line(x1 * 0.26, y1 * 0.27, x1 * 0.29, y1 * 0.3, "#f9e6d1", 1);
      }
      break;
    }
    case 90:
      sky("#0d1020", "#242344");
      for (let i = 0; i < 24; i++) {
        g.beginPath();
        g.ellipse(0, 0, 119 - i * 2.05, 91 - i * 2.05, 0.45 * sin(t), 0, tau);
        g.strokeStyle =
          "hsl(" +
          (196 + 5.4 * i + 17 * sin(t)) +
          ", 65%, " +
          (49 + 16 * sin(i * 0.46)) +
          "%)";
        g.lineWidth = 2.5;
        g.stroke();
      }
      break;
    case 91:
      bg("#29361b");
      for (let i = 0; i < 22; i++) {
        g.beginPath();
        for (let j = 0; j <= 180; j++) {
          const angle = (j * tau) / 180;
          const radius = 6 + i * 11 + 16 * sin(3 * angle + t + i * 0.09);
          g.lineTo(
            radius * cos(angle) + X * 0.1,
            radius * 0.72 * sin(angle) + Y * 0.1,
          );
        }
        g.strokeStyle = "#acb982";
        g.lineWidth = 1.15;
        g.stroke();
      }
      break;
    case 92:
      sky("#083f52", "#142640");
      for (let i = -14; i <= 14; i++) {
        g.beginPath();
        for (let j = -300; j <= 300; j += 4)
          g.lineTo(j, i * 14 + 12 * sin(j * 0.032 + t + i));
        g.strokeStyle = "#6cdcc5aa";
        g.lineWidth = 1.8;
        g.stroke();
      }
      break;
    case 71:
      bg(ink);
      for (let j = -170; j < 170; j += 14) rect(-400, j, 800, 6, paper);
      for (let j = -170; j < 170; j += 16)
        for (let i = -350; i < 350; i += 16)
          if (i < w * (p * 1.4 - 0.7) + 53 * sin(j * 357 + i * 41)) {
            rect(i, j, 17, 17, orange);
            disk(i + 8, j + 8, 5);
          }
      break;
  }
  g.restore();
}
function reaction(g, c, w, p) {
  const n = 96,
    N = n * n;
  if (!c.field) {
    let u = new Float32Array(N).fill(1),
      v = new Float32Array(N);
    for (let j = 0; j < N; j++)
      if ((j % n) % 23 < 5 && floor(j / n) % 21 < 5) v[j] = 1;
    c.field = [u, v, u.slice(), v.slice()];
  }
  let [u, v, b, d] = c.field;
  for (let k = 0; k < (c.lastP === undefined ? 65 : 5); k++) {
    for (let i = 0; i < N; i++) {
      let l = (i + N - 1) % N,
        r = (i + 1) % N,
        a = (i + N - n) % N,
        z = (i + n) % N,
        m = u[i] * v[i] * v[i];
      b[i] =
        u[i] +
        0.2 * (u[l] + u[r] + u[a] + u[z] - 4 * u[i]) -
        m +
        0.034 * (1 - u[i]);
      d[i] =
        v[i] + 0.1 * (v[l] + v[r] + v[a] + v[z] - 4 * v[i]) + m - 0.094 * v[i];
    }
    [u, b] = [b, u];
    [v, d] = [d, v];
  }
  c.field = [u, v, b, d];
  c.lastP = p;
  g.fillStyle = ink;
  for (let i = 0; i < N; i++)
    if (v[i] > 0.17)
      g.fillRect(
        (((i % n) - 48) * w) / n,
        ((floor(i / n) - 48) * 320) / n,
        w / n + 1,
        320 / n + 1,
      );
}
