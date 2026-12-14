/**
 * A very small WebGL renderer for one thing: sheets of paper and thin rods in soft daylight.
 * Written by hand so the pages carry no animation library. If the browser has no WebGL 2, `createPaper` returns null
 * and the hero is simply plain.
 */

export type Vec = [number, number, number];
/** x, y, z, w */
export type Quat = [number, number, number, number];

export interface Piece {
  /** Width, thickness, depth. A sheet lies flat until it is turned. */
  size: Vec;
  color: Vec;
  /** Ruled like a form, from 0 (blank) to 1. */
  ruled?: number;
  /** A drawn tick, from 0 to 1. */
  tick?: number;
  at: Vec;
  turn: Quat;
  /** How far the middle of the sheet sags. */
  bend?: number;
}

export interface View {
  /** Radians around and above the subject. */
  yaw: number;
  pitch: number;
  /** The point in the scene that stays put. */
  target: Vec;
  /** Where that point lands in the canvas, 0 to 1 from the top left. */
  place: [number, number];
  /** CSS pixels for one unit of the scene. */
  scale: number;
}

const FLOATS = 17;
const DISTANCE = 17;
const SHADOW = 1536;

export const spin = (x: number, y: number, z: number, angle: number): Quat => {
  const l = Math.hypot(x, y, z) || 1;
  const s = Math.sin(angle / 2) / l;
  return [x * s, y * s, z * s, Math.cos(angle / 2)];
};
export const combine = (a: Quat, b: Quat): Quat => [
  a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
  a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
  a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
  a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2],
];

const place = `
layout(location=0) in vec3 corner;
layout(location=1) in vec3 face;
layout(location=2) in vec4 atBend;
layout(location=3) in vec4 turn;
layout(location=4) in vec4 sizeRuled;
layout(location=5) in vec4 colorTick;
layout(location=6) in float seed;
vec3 rotate(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 world() {
  vec3 p = corner * sizeRuled.xyz;
  p.y += atBend.w * (4.0 * corner.x * corner.x - 1.0);
  return rotate(turn, p) + atBend.xyz;
}`;

const sceneVertex = `#version 300 es
${place}
uniform mat4 view;
uniform mat4 sun;
out vec3 vNormal;
out vec3 vWorld;
out vec4 vSun;
out vec2 vPaper;
out vec3 vSize;
out float vTop;
out vec3 vColor;
out float vRuled;
out float vTick;
out float vSeed;
void main() {
  vec3 w = world();
  vec3 n = face;
  if (abs(face.y) > 0.5) n = normalize(vec3(-8.0 * corner.x * atBend.w / sizeRuled.x, 1.0, 0.0)) * sign(face.y);
  vNormal = rotate(turn, n);
  vWorld = w;
  vSun = sun * vec4(w + vNormal * 0.012, 1.0);
  vPaper = corner.xz * sizeRuled.xz;
  vSize = sizeRuled.xyz;
  vTop = face.y;
  vColor = colorTick.rgb;
  vTick = colorTick.a;
  vRuled = sizeRuled.a;
  vSeed = seed;
  gl_Position = view * vec4(w, 1.0);
}`;

const shade = `
uniform highp sampler2DShadow shadowMap;
float daylight(vec4 s, float spread) {
  vec3 p = s.xyz / s.w * 0.5 + 0.5;
  if (p.x < 0.0 || p.x > 1.0 || p.y < 0.0 || p.y > 1.0) return 1.0;
  float a = 0.0;
  for (int i = 0; i < 16; i++) {
    float r = sqrt((float(i) + 0.5) / 16.0) * spread;
    float t = float(i) * 2.39996;
    a += texture(shadowMap, vec3(p.xy + r * vec2(cos(t), sin(t)), p.z - 0.0012));
  }
  return a / 16.0;
}`;

const sceneFragment = `#version 300 es
precision highp float;
${shade}
uniform vec3 light;
in vec3 vNormal;
in vec3 vWorld;
in vec4 vSun;
in vec2 vPaper;
in vec3 vSize;
in float vTop;
in vec3 vColor;
in float vRuled;
in float vTick;
in float vSeed;
out vec4 color;
float hash(float n) { return fract(sin(n * 78.233) * 43758.5453); }
float segment(vec2 p, vec2 a, vec2 b) {
  vec2 d = b - a;
  return length(p - a - d * clamp(dot(p - a, d) / dot(d, d), 0.0, 1.0));
}
void main() {
  vec3 n = normalize(vNormal);
  float facing = clamp(dot(n, light), 0.0, 1.0);
  float sun = facing * daylight(vSun, 0.0035);
  /* Thin paper lets some light through from behind. */
  float through = clamp(-dot(n, light), 0.0, 1.0) * 0.22;
  vec3 base = vColor;
  if (abs(vTop) > 0.5 && vRuled > 0.0) {
    /* Lines of writing: a short heading, then rows of different lengths. */
    vec2 margin = vSize.xz * 0.5 - vec2(0.13, 0.12);
    float row = (vPaper.y + margin.y) / 0.115;
    float i = floor(row);
    float end = mix(-0.1, 0.95, hash(i + vSeed * 13.0)) * margin.x;
    float thick = 0.15;
    if (i < 0.5) { end = -0.25 * margin.x; thick = 0.3; }
    float w = fwidth(row);
    float ink = 1.0 - smoothstep(thick - w, thick + w, abs(fract(row) - 0.5));
    ink *= smoothstep(-margin.x - 0.01, -margin.x + 0.01, vPaper.x) * (1.0 - smoothstep(end - 0.01, end + 0.01, vPaper.x));
    ink *= step(0.0, row) * step(vPaper.y, margin.y);
    base = mix(base, i < 0.5 ? vec3(0.45, 0.55, 0.86) : vec3(0.72, 0.77, 0.87), ink * vRuled);
  }
  if (vTop > 0.5 && vTick > 0.0) {
    vec2 q = vPaper / min(vSize.x, vSize.z);
    float first = clamp(vTick * 3.0, 0.0, 1.0);
    float second = clamp(vTick * 1.5 - 0.5, 0.0, 1.0);
    vec2 a = vec2(-0.2, 0.02), b = vec2(-0.05, 0.17), c = vec2(0.24, -0.18);
    float d = segment(q, a, mix(a, b, first));
    if (second > 0.0) d = min(d, segment(q, b, mix(b, c, second)));
    float w = fwidth(d);
    base = mix(base, vec3(0.141, 0.314, 0.878), 1.0 - smoothstep(0.045 - w, 0.045 + w, d));
  }
  vec3 sky = mix(vec3(0.66, 0.71, 0.84), vec3(0.78, 0.81, 0.89), n.y * 0.5 + 0.5);
  vec3 lit = base * (sky + vec3(0.33, 0.29, 0.19) * (sun + through));
  color = vec4(min(lit, 1.0), 1.0);
}`;

const groundVertex = `#version 300 es
uniform mat4 view;
uniform mat4 sun;
out vec3 vWorld;
out vec4 vSun;
void main() {
  vec2 c = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0 - 1.0;
  vWorld = vec3(c.x * 12.0, 0.0, c.y * 12.0);
  vSun = sun * vec4(vWorld, 1.0);
  gl_Position = view * vec4(vWorld, 1.0);
}`;

const groundFragment = `#version 300 es
precision highp float;
${shade}
in vec3 vWorld;
in vec4 vSun;
out vec4 color;
void main() {
  float dark = (1.0 - daylight(vSun, 0.011)) * 0.2 * (1.0 - smoothstep(5.0, 7.5, length(vWorld.xz)));
  color = vec4(vec3(0.16, 0.24, 0.5) * dark, dark);
}`;

const shadowVertex = `#version 300 es
${place}
uniform mat4 sun;
void main() { gl_Position = sun * vec4(world(), 1.0); }`;
const shadowFragment = `#version 300 es
precision mediump float;
void main() {}`;

/** A box cut into strips along its width, so a sheet can bend. Corner then facing, 6 numbers a point. */
function sheet() {
  const strips = 10;
  const out: number[] = [];
  const quad = (a: Vec, b: Vec, c: Vec, d: Vec, n: Vec) => [a, b, c, a, c, d].forEach((p) => out.push(...p, ...n));
  for (let i = 0; i < strips; i++) {
    const x = i / strips - 0.5;
    const X = (i + 1) / strips - 0.5;
    quad([x, 0.5, 0.5], [X, 0.5, 0.5], [X, 0.5, -0.5], [x, 0.5, -0.5], [0, 1, 0]);
    quad([x, -0.5, -0.5], [X, -0.5, -0.5], [X, -0.5, 0.5], [x, -0.5, 0.5], [0, -1, 0]);
    quad([x, -0.5, 0.5], [X, -0.5, 0.5], [X, 0.5, 0.5], [x, 0.5, 0.5], [0, 0, 1]);
    quad([X, -0.5, -0.5], [x, -0.5, -0.5], [x, 0.5, -0.5], [X, 0.5, -0.5], [0, 0, -1]);
  }
  quad([0.5, -0.5, 0.5], [0.5, -0.5, -0.5], [0.5, 0.5, -0.5], [0.5, 0.5, 0.5], [1, 0, 0]);
  quad([-0.5, -0.5, -0.5], [-0.5, -0.5, 0.5], [-0.5, 0.5, 0.5], [-0.5, 0.5, -0.5], [-1, 0, 0]);
  return new Float32Array(out);
}

type Mat = number[];
const times = (a: Mat, b: Mat): Mat => Array.from({ length: 16 }, (_, i) => [0, 1, 2, 3].reduce((sum, k) => sum + a[(i % 4) + k * 4] * b[(i >> 2) * 4 + k], 0));
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** Looks at `target` from `distance` away. */
function look(yaw: number, pitch: number, target: Vec, distance: number): Mat {
  const back: Vec = [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)];
  const right: Vec = [Math.cos(yaw), 0, -Math.sin(yaw)];
  const up: Vec = [back[1] * right[2] - back[2] * right[1], back[2] * right[0] - back[0] * right[2], back[0] * right[1] - back[1] * right[0]];
  return [right[0], up[0], back[0], 0, right[1], up[1], back[1], 0, right[2], up[2], back[2], 0, -dot(right, target), -dot(up, target), -dot(back, target) - distance, 1];
}

export interface Paper {
  draw(pieces: Piece[], view: View): void;
  resize(): void;
  dispose(): void;
}

export function createPaper(canvas: HTMLCanvasElement): Paper | null {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: "low-power" });
  if (!gl) return null;

  const program = (vertex: string, fragment: string) => {
    const p = gl.createProgram()!;
    for (const [type, text] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, text);
      gl.compileShader(s);
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    return p;
  };
  const scene = program(sceneVertex, sceneFragment);
  const ground = program(groundVertex, groundFragment);
  const shadow = program(shadowVertex, shadowFragment);
  if ([scene, ground, shadow].some((p) => !gl.getProgramParameter(p, gl.LINK_STATUS))) return null;
  const set = (p: WebGLProgram, name: string, m: Mat) => gl.uniformMatrix4fv(gl.getUniformLocation(p, name), false, m);

  const points = sheet();
  const shape = gl.createVertexArray();
  gl.bindVertexArray(shape);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
  [0, 1].forEach((i) => {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, i * 12);
  });
  const pieceBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, pieceBuffer);
  [4, 4, 4, 4, 1].forEach((n, i) => {
    gl.enableVertexAttribArray(i + 2);
    gl.vertexAttribPointer(i + 2, n, gl.FLOAT, false, FLOATS * 4, i * 16);
    gl.vertexAttribDivisor(i + 2, 1);
  });
  const empty = gl.createVertexArray();

  const map = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, map);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SHADOW, SHADOW);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const target = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, target);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, map, 0);
  gl.drawBuffers([gl.NONE]);

  /* Late morning, over the reader's left shoulder. */
  const sunYaw = -0.72;
  const sunPitch = 0.74;
  const light: Vec = [Math.sin(sunYaw) * Math.cos(sunPitch), Math.sin(sunPitch), Math.cos(sunYaw) * Math.cos(sunPitch)];
  const reach = 6;
  const sun = times([1 / reach, 0, 0, 0, 0, 1 / reach, 0, 0, 0, 0, -1 / 12, 0, 0, 0, -1, 1], look(sunYaw, sunPitch, [0, 1.6, 0], 12));

  gl.enable(gl.DEPTH_TEST);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  let data = new Float32Array(0);

  return {
    resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
    },
    draw(pieces, v) {
      if (data.length !== pieces.length * FLOATS) data = new Float32Array(pieces.length * FLOATS);
      pieces.forEach((p, i) => {
        data.set([...p.at, p.bend ?? 0, ...p.turn, ...p.size, p.ruled ?? 0, ...p.color, p.tick ?? 0, i], i * FLOATS);
      });
      const w = canvas.clientWidth || 1;
      const h = canvas.clientHeight || 1;
      /* The lens is shifted, not the scene, so the subject sits beside the headline without leaning. */
      const near = 4;
      const far = 40;
      const fx = (2 * v.scale * DISTANCE) / w;
      const fy = (2 * v.scale * DISTANCE) / h;
      const lens = [fx, 0, 0, 0, 0, fy, 0, 0, 1 - 2 * v.place[0], 2 * v.place[1] - 1, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0];
      const view = times(lens, look(v.yaw, v.pitch, v.target, DISTANCE));

      gl.bindVertexArray(shape);
      gl.bindBuffer(gl.ARRAY_BUFFER, pieceBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);

      gl.bindFramebuffer(gl.FRAMEBUFFER, target);
      gl.viewport(0, 0, SHADOW, SHADOW);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.useProgram(shadow);
      set(shadow, "sun", sun);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, points.length / 6, pieces.length);

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(scene);
      set(scene, "view", view);
      set(scene, "sun", sun);
      gl.uniform3fv(gl.getUniformLocation(scene, "light"), light);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, points.length / 6, pieces.length);

      gl.enable(gl.BLEND);
      gl.useProgram(ground);
      set(ground, "view", view);
      set(ground, "sun", sun);
      gl.bindVertexArray(empty);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.disable(gl.BLEND);
    },
    dispose() {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
