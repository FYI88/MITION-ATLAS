// One GPU context renders the stage, gallery thumbnails and term previews.
const spatialVertex = `
precision highp float;
attribute vec2 position;
varying vec2 uv;
void main() {
  uv = position;
  gl_Position = vec4(position, 0., 1.);
}
`;

const spatialWorld = `
precision highp float;
varying vec2 uv;
uniform float progress, aspect, study;

float box(vec3 p, vec3 bounds) {
  vec3 q = abs(p) - bounds;
  return length(max(q, 0.)) + min(max(q.x, max(q.y, q.z)), 0.);
}
mat3 camera(vec3 origin, vec3 target) {
  vec3 forward = normalize(target - origin);
  vec3 right = normalize(cross(vec3(0., 1., 0.), forward));
  return mat3(right, cross(forward, right), forward);
}
float grain(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}
vec2 hall(vec3 p) {
  float bay = floor((p.z + 3.2) / 6.4);
  vec3 q = vec3(p.x - 1.1 * sin(bay * .65), p.y - .65, mod(p.z + 3.2, 6.4) - 3.2);
  float pillar = box(vec3(abs(q.x) - 4.4, q.y + .3, q.z), vec3(.42, 3.85, .52));
  float beam = box(q - vec3(0., 3.32, 0.), vec3(4.8, .43, .52));
  float ground = p.y + 3.48;
  float frame = min(pillar, beam);
  return ground < frame ? vec2(ground, 1.) : vec2(frame, 2. + step(.5, cos(bay * 2.)));
}
vec3 hallNormal(vec3 p) {
  vec2 e = vec2(.004, 0.);
  return normalize(vec3(hall(p + e.xyy).x - hall(p - e.xyy).x,
                        hall(p + e.yxy).x - hall(p - e.yxy).x,
                        hall(p + e.yyx).x - hall(p - e.yyx).x));
}
vec3 lightwell(vec2 screen) {
  float z = 2. + progress * 71.;
  vec3 eye = vec3(.15 + .7 * sin(progress * 6.28), -.05 + .45 * sin(progress * 3.14), z);
  vec3 ray = camera(eye, eye + vec3(.75 * cos(progress * 6.28), .1, 9.)) *
             normalize(vec3(screen + vec2(-.19, .04), 1.36));
  vec3 fog = mix(vec3(.018, .036, .069), vec3(.24, .43, .60), .55 + ray.y * .52);
  float distance = .06;
  vec2 surface;
  for (int i = 0; i < 72; i++) {
    surface = hall(eye + ray * distance);
    if (surface.x < .004 || distance > 105.) break;
    distance += max(.025, surface.x * .85);
  }
  if (distance > 105. || surface.x > .01) return fog;
  vec3 p = eye + ray * distance;
  vec3 normal = hallNormal(p);
  vec3 light = normalize(vec3(-.65, .8, -.58));
  float diffuse = max(0., dot(normal, light));
  float rim = pow(max(0., dot(normal, normalize(vec3(.4, .7, 1.)))), 2.);
  float shadow = smoothstep(.02, .37, hall(p + light * .55).x);
  float occlusion = clamp(hall(p + normal * .48).x * 2.8, .23, 1.);
  vec3 base = surface.y < 1.5 ? vec3(.24, .29, .31) :
              surface.y > 2.5 ? vec3(.58, .34, .21) : vec3(.69, .66, .57);
  float shafts = smoothstep(.22, .76, fract((p.z + p.x * .65) / 6.4));
  vec3 warm = vec3(1., .78, .55) * diffuse * (.39 + .55 * shadow);
  vec3 cool = vec3(.31, .52, .84) * (.29 + rim * .31);
  vec3 color = base * (warm + cool) * occlusion;
  if (surface.y < 1.5) color += rim * shafts * vec3(.105, .145, .21);
  return mix(color, fog, 1. - exp(-distance * .031));
}

float ridges(vec2 xz) {
  return .7 * sin(xz.x * .47 + cos(xz.y * .19)) +
    .48 * sin(xz.x * .82 - xz.y * .43) + .31 * cos(xz.y * .26);
}
vec3 world(vec2 pixel, float p) {
  vec3 eye = vec3(-2. + 4.1 * p, 3.35 + .4 * sin(p * 3.14), -5. + p * 3.);
  vec3 ray = camera(eye, eye + vec3(.26 * sin(4. * p), -.17, 3.)) *
             normalize(vec3(pixel, 1.55));
  vec3 sunDir = normalize(vec3(.39, .25, 1.));
  float sun = max(0., dot(ray, sunDir));
  vec3 mist = vec3(.40, .31, .54);
  vec3 sky = mix(mist, vec3(.025, .045, .17), clamp(ray.y * 1.75 + .25, 0., 1.));
  sky += vec3(.75, .29, .08) * pow(sun, 15.);
  sky += vec3(.98, .76, .44) * smoothstep(.985, .988, sun);
  float stars = step(.9983, grain(floor(ray.xy * 420.))) * smoothstep(.05, .4, ray.y);
  float distance = .4;
  float height = 0.;
  vec3 point;
  for (int i = 0; i < 62; i++) {
    point = eye + ray * distance;
    height = point.y - ridges(point.xz);
    if (height < .018 || distance > 78.) break;
    distance += max(.12, height * .65);
  }
  if (distance > 78. || height > .035) return sky + stars * .46;
  vec2 e = vec2(.06, 0.);
  vec3 n = normalize(vec3(ridges(point.xz - e.xy) - ridges(point.xz + e.xy),
                          .12, ridges(point.xz - e.yx) - ridges(point.xz + e.yx)));
  float diffuse = max(0., dot(n, sunDir));
  float glint = pow(max(0., dot(reflect(-sunDir, n), -ray)), 17.);
  vec3 terrain = vec3(.075, .095, .22) + vec3(.27, .17, .31) * diffuse;
  terrain += vec3(.55, .35, .25) * glint;
  return mix(terrain, mist + vec3(.09, .016, 0.) * sun, 1. - exp(-distance * .042));
}
vec3 threshold(vec2 screen) {
  // Intersect the outer camera ray with the gate plane. The interior uses
  // its own viewpoint, so the scenery can continue moving behind the edge.
  float gateDepth = mix(6.3, .83, progress);
  vec3 eye = vec3(.36 * cos(progress * 3.), .12, 0.);
  vec3 ray = normalize(vec3(screen, 1.52));
  vec3 hit = eye + ray * gateDepth / ray.z;
  vec2 gate = vec2((hit.x - .11) / 1.59, (hit.y - .12) / 1.89);
  float radius = length(gate);
  if (radius < .987) return world(screen + vec2(.095 * sin(progress * 3.14), .03), progress);
  float ring = exp(-abs(radius - 1.) * 37.);
  float bloom = exp(-abs(radius - 1.) * 9.);
  vec3 outer = mix(vec3(.042, .018, .071), vec3(.18, .063, .14), max(0., .63 - ray.y));
  if (ray.y < -.035) {
    vec3 floorPoint = eye + ray * (-1.73 / ray.y);
    vec2 cell = abs(fract(floorPoint.xz / 1.35 + .5) - .5);
    float grid = 1. - smoothstep(.008, .028 + .0017 * floorPoint.z, min(cell.x, cell.y));
    float pool = exp(-length((floorPoint.xz - vec2(.12, gateDepth)) * vec2(.49, .16)));
    outer += vec3(.29, .10, .14) * pool + vec3(.15, .10, .18) * grid * exp(-floorPoint.z * .06);
  }
  return outer + vec3(1., .54, .26) * (ring * 1.07 + bloom * .25);
}
void main() {
  vec2 screen = vec2(uv.x * aspect, uv.y);
  vec3 color = study < .5 ? lightwell(screen) : threshold(screen);
  color *= 1. - .16 * clamp(dot(uv, uv) * .52, 0., 1.);
  color += (grain(gl_FragCoord.xy) - .5) * .017;
  gl_FragColor = vec4(sqrt(clamp(color, 0., 1.)), 1.);
}
`;

const spatialPointsVertex = `
precision highp float;
attribute vec2 destination;
attribute vec3 orbit;
uniform float progress, aspect, pixelHeight;
varying float brightness;
void main() {
  float form = smoothstep(.07, .68, progress);
  float turn = (1. - form) * .66 + smoothstep(.77, 1., progress) * .54;
  float sweep = progress * 2.4;
  vec2 spin = mat2(cos(sweep), -sin(sweep), sin(sweep), cos(sweep)) * orbit.xy;
  vec3 point = mix(vec3(spin, orbit.z), vec3(destination.x, -destination.y, orbit.z * .14), form);
  vec2 rotated = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * point.xz;
  float distance = 18. - rotated.y - progress * 1.3;
  float scale = min(.133, aspect * .126);
  vec2 pos = vec2(rotated.x / aspect, point.y - .44) * scale * 18. / distance;
  gl_Position = vec4(pos * distance, 0., distance);
  gl_PointSize = max(2.2, pixelHeight * scale * .058 * 18. / distance);
  brightness = .56 + .37 * clamp(.5 + rotated.y * .12, 0., 1.);
}
`;

const spatialPointsFragment = `
precision mediump float;
varying float brightness;
void main() {
  vec2 point = gl_PointCoord * 2. - 1.;
  float r = dot(point, point);
  if (r >= 1.) discard;
  vec3 normal = vec3(point, sqrt(1. - r));
  float light = max(0., dot(normal, normalize(vec3(-.4, -.57, 1.))));
  float spark = pow(max(0., dot(normal, normalize(vec3(-.4, -.47, 1.)))), 11.);
  vec3 color = brightness * (vec3(.38, .60, .15) * (.55 + .64 * light) + vec3(.80, 1., .37) * spark);
  gl_FragColor = vec4(color, 1. - smoothstep(.57, 1., r));
}
`;

let spatialGpu;
function createSpatialRenderer() {
  const surface = document.createElement("canvas");
  const gl = surface.getContext("webgl", {
    alpha: false,
    antialias: false,
    powerPreference: "low-power",
    preserveDrawingBuffer: true,
  });
  if (!gl) return null;
  // Some WebGL 1 mobile GPUs lack fragment highp; use the Canvas fallback.
  if (
    !gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT)?.precision
  )
    return null;
  function program(vertex, fragment) {
    const stages = [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ];
    const shaders = stages.map(([type, source]) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    });
    const result = gl.createProgram();
    shaders.forEach((shader) => gl.attachShader(result, shader));
    gl.linkProgram(result);
    shaders.forEach((shader) => gl.deleteShader(shader));
    if (!gl.getProgramParameter(result, gl.LINK_STATUS)) {
      gl.deleteProgram(result);
      return null;
    }
    return result;
  }
  const world = program(spatialVertex, spatialWorld);
  const points = program(spatialPointsVertex, spatialPointsFragment);
  if (!world || !points) return null;
  const triangle = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, triangle);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  const pointBuffer = gl.createBuffer();
  const uniforms = (shader, names) =>
    names.map((name) => gl.getUniformLocation(shader, name));
  const [worldProgress, worldAspect, worldStudy] = uniforms(world, [
    "progress",
    "aspect",
    "study",
  ]);
  const [pointProgress, pointAspect, pointHeight] = uniforms(points, [
    "progress",
    "aspect",
    "pixelHeight",
  ]);
  const position = gl.getAttribLocation(world, "position");
  const destination = gl.getAttribLocation(points, "destination");
  const orbit = gl.getAttribLocation(points, "orbit");
  let pointCount = 0;
  function uploadPoints() {
    const targets = getSignalTargets();
    const data = new Float32Array(targets.length * 5);
    targets.forEach(([x, y], i) => {
      const angle = i * 2.399963;
      const radius = 2.2 + 3.65 * sin(i * 0.61) ** 2;
      data.set(
        [
          x,
          y,
          radius * cos(angle),
          radius * sin(angle) * 0.69,
          4 * sin(i * 127.7),
        ],
        i * 5,
      );
    });
    gl.bindBuffer(gl.ARRAY_BUFFER, pointBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    pointCount = targets.length;
  }
  surface.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    spatialGpu = null;
  });
  surface.addEventListener("webglcontextrestored", () => {
    spatialGpu = undefined;
  });
  return (target, study, progress) => {
    const width = target.clientWidth;
    const height = target.clientHeight;
    if (!width || !height) return false;
    if (gl.isContextLost()) return false;
    const scale = min(devicePixelRatio, sqrt(390000 / (width * height)), 1.4);
    const w = max(1, Math.round(width * scale));
    const h = max(1, Math.round(height * scale));
    if (surface.width !== w || surface.height !== h) {
      surface.width = w;
      surface.height = h;
    }
    gl.viewport(0, 0, w, h);
    if (study === 1) {
      if (!pointCount) uploadPoints();
      gl.clearColor(0.038, 0.053, 0.028, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      gl.useProgram(points);
      gl.bindBuffer(gl.ARRAY_BUFFER, pointBuffer);
      gl.enableVertexAttribArray(destination);
      gl.enableVertexAttribArray(orbit);
      gl.vertexAttribPointer(destination, 2, gl.FLOAT, false, 20, 0);
      gl.vertexAttribPointer(orbit, 3, gl.FLOAT, false, 20, 8);
      gl.uniform1f(pointProgress, progress);
      gl.uniform1f(pointAspect, w / h);
      gl.uniform1f(pointHeight, h);
      gl.drawArrays(gl.POINTS, 0, pointCount);
      gl.disableVertexAttribArray(destination);
      gl.disableVertexAttribArray(orbit);
      gl.disable(gl.BLEND);
    } else {
      gl.useProgram(world);
      gl.bindBuffer(gl.ARRAY_BUFFER, triangle);
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
      gl.uniform1f(worldProgress, progress);
      gl.uniform1f(worldAspect, w / h);
      gl.uniform1f(worldStudy, study);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.disableVertexAttribArray(position);
    }
    if (target.width !== w || target.height !== h) {
      target.width = w;
      target.height = h;
    }
    target.getContext("2d").drawImage(surface, 0, 0);
    return true;
  };
}

function drawSpatialWebGL(canvas, study, progress) {
  if (spatialGpu === undefined) spatialGpu = createSpatialRenderer();
  return spatialGpu ? spatialGpu(canvas, study, progress) : false;
}
