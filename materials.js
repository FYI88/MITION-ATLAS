// One WebGL context supplies the live stage and the three gallery previews.
const materialShader = `
precision highp float;
uniform vec2 resolution, pointer;
uniform float time, mode;

mat2 rot(float angle) {
  float c = cos(angle), s = sin(angle);
  return mat2(c, -s, s, c);
}
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float torus(vec3 p) {
  p.xz *= rot(time * .38 + pointer.x);
  p.yz *= rot(.9 + pointer.y * .65);
  float angle = atan(p.y, p.x);
  float r = .88 + .12 * sin(3. * angle);
  vec2 tube = vec2(length(p.xy) - r, p.z);
  tube *= rot(3. * angle + .2 * sin(time));
  return length(tube * vec2(.83, 1.32)) - .33
    + .012 * sin(45. * angle) * cos(tube.y * 13.);
}
vec3 chrome(vec2 uv) {
  vec3 eye = vec3(0., 0., 4.2);
  vec3 ray = normalize(vec3(uv, -2.45));
  float distance = 0.;
  for (int i = 0; i < 72; i++) {
    vec3 p = eye + distance * ray;
    float stepSize = torus(p);
    if (stepSize < .001) {
      vec2 e = vec2(.0012, 0.);
      vec3 normal = normalize(vec3(torus(p + e.xyy), torus(p + e.yxy),
                                   torus(p + e.yyx)) - stepSize);
      vec3 reflection = reflect(ray, normal);
      float facing = max(0., dot(-ray, normal));
      float light = max(0., dot(normal, normalize(vec3(-1., 2., 2.))));
      vec3 film = .58 + .34 * cos(vec3(0.5, 2.7, 4.7) + 7. * facing + p.y);
      float strip = pow(1. - abs(reflection.x), 12.);
      float glint = pow(max(0., reflection.y), 19.);
      return film * (.24 + .66 * light) + strip * .29 + glint * .85;
    }
    distance += stepSize * .62;
    if (distance > 7.5) break;
  }
  return vec3(.035, .037, .061) + .12 * exp(-1.8 * dot(uv, uv)) * vec3(.46, .5, 1.);
}
vec3 topo(vec2 uv) {
  vec2 q = uv * 2.6 + pointer * .55;
  q *= rot(.1 + time * .04);
  float height = sin(q.x + cos(q.y * 1.45)) * .6 +
    cos(q.y + sin(q.x * 1.7 - time * .5)) * .55 +
    .22 * sin(length(q + 1.1) * 4.8) + .28 * cos(q.x * 2.9 + q.y);
  float level = height * 13.;
  float width = fwidth(level);
  float contour = 1. - smoothstep(width * .3, width * .95 + .045, abs(fract(level + .5) - .5));
  vec3 low = vec3(.10, .20, .12), high = vec3(.39, .45, .17);
  vec3 sand = vec3(.83, .90, .49);
  vec3 field = mix(low, high, clamp(height * .31 + .5, 0., 1.));
  vec2 grid = abs(fract(uv * 4. + .5) - .5);
  float line = max(1. - smoothstep(0., .016, grid.x), 1. - smoothstep(0., .016, grid.y));
  return mix(field + .055 * line, sand, contour * (.6 + .23 * sin(floor(level) * 3.)));
}
float cellLight(vec2 q, float speed) {
  vec2 point = floor(q), local = fract(q);
  float first = 12., second = 12.;
  for (int x = -1; x < 2; x++) {
    for (int y = -1; y < 2; y++) {
      vec2 neighbor = vec2(float(x), float(y));
      vec2 id = point + neighbor;
      vec2 offset = .5 + .41 * sin(speed + 6.28 * vec2(hash(id), hash(id + 9.)));
      vec2 v = neighbor + offset - local;
      float d = dot(v, v);
      if (d < first) { second = first; first = d; }
      else if (d < second) second = d;
    }
  }
  return exp(-21. * (second - first));
}
vec3 caustics(vec2 uv) {
  vec2 q = uv * 4.1 + pointer * .7;
  q += .23 * sin(q.yx * 1.7 + time * .52);
  float ray = cellLight(q, time * .85);
  float reflected = cellLight(rot(.6) * q * 1.3, -time * .57);
  vec3 sea = mix(vec3(.012, .07, .14), vec3(.026, .36, .38), exp(-1.4 * dot(uv, uv)));
  return sea + (.66 * ray + .33 * reflected) * vec3(.48, .91, .82);
}
void main() {
  vec2 uv = (2. * gl_FragCoord.xy - resolution) / resolution.y;
  vec3 color = mode < .5 ? chrome(uv) : mode < 1.5 ? topo(uv) : caustics(uv);
  color += (hash(gl_FragCoord.xy) - .5) * .045;
  gl_FragColor = vec4(color, 1.);
}
`;

let materialRenderer;
function createMaterialRenderer() {
  const surface = document.createElement("canvas");
  const gl = surface.getContext("webgl", {
    antialias: false,
    alpha: false,
    preserveDrawingBuffer: true,
  });
  if (!gl || !gl.getExtension("OES_standard_derivatives")) return null;
  const program = gl.createProgram();
  const sources = [
    [
      gl.VERTEX_SHADER,
      "attribute vec2 position; void main(){gl_Position=vec4(position,0.,1.);}",
    ],
    [
      gl.FRAGMENT_SHADER,
      "#extension GL_OES_standard_derivatives : enable\n" + materialShader,
    ],
  ];
  for (const [kind, source] of sources) {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return null;
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  const position = gl.getAttribLocation(program, "position");
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const uniforms = Object.fromEntries(
    ["resolution", "pointer", "time", "mode"].map((name) => [
      name,
      gl.getUniformLocation(program, name),
    ]),
  );
  surface.addEventListener("webglcontextlost", () => {
    materialRenderer = null;
  });
  return (target, mode, seconds, x, y) => {
    const width = Math.min(target.clientWidth, 900);
    const height = Math.round(
      (width * target.clientHeight) / target.clientWidth,
    );
    if (!width || !height) return;
    if (surface.width !== width || surface.height !== height) {
      surface.width = width;
      surface.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.uniform2f(uniforms.resolution, width, height);
    gl.uniform2f(uniforms.pointer, x - 0.5, y - 0.5);
    gl.uniform1f(uniforms.time, seconds);
    gl.uniform1f(uniforms.mode, mode);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (target.width !== width || target.height !== height) {
      target.width = width;
      target.height = height;
    }
    target.getContext("2d").drawImage(surface, 0, 0);
  };
}
function material(target, mode, progress, x = 0.5, y = 0.5) {
  if (materialRenderer === undefined)
    materialRenderer = createMaterialRenderer();
  if (materialRenderer) {
    materialRenderer(target, mode, progress * 8, x, y);
    return;
  }
  // Canvas previews remain available when WebGL is disabled or lost.
  art(target, 90 + mode, progress, x, y);
}
