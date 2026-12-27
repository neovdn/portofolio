export const vertexShader = /* glsl */ `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

/**
 * Black hole Schwarzschild. Satuan panjang = radius horizon.
 * Tiap piksel menembakkan satu sinar cahaya yang jalurnya dibelokkan gravitasi, jadi
 * lengkungan cincin di atas dan di bawah lubang muncul dari fisikanya, bukan digambar.
 */
export const fragmentShader = /* glsl */ `#version 300 es
precision highp float;

uniform vec2 uCenter;   // posisi pusat, piksel
uniform float uUnit;    // piksel per radius horizon
uniform float uTime;
uniform float uTilt;    // sudut kamera di atas bidang cincin
uniform float uRoll;    // kemiringan cincin di layar
uniform vec3 uFlare;    // sudut awal, umur 0..1, kekuatan
uniform float uFade;    // 1 = penuh, 0 = hilang
out vec4 outColor;

const float CAMERA = 34.0;
const float BOUND = 15.0;
const float INNER = 2.9;
const float OUTER = 12.5;
const float SHADOW = 2.598; // sinar dengan jarak lintas di bawah ini pasti tertelan

float hash(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}

float noise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x),
        mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x),
        mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}

float streaks(float r, float angle) {
  vec2 dir = vec2(cos(angle), sin(angle));
  float wide = noise(vec3(r * 1.5, dir * 1.7));
  float mid = noise(vec3(r * 4.6 + 9.0, dir * 2.6));
  float fine = noise(vec3(r * 13.0 + 31.0, dir * 3.4));
  return wide * 0.45 + mid * 0.33 + fine * 0.22;
}

// Gas di dalam berputar lebih cepat. Dua fase dicampur supaya guratannya tidak melilit habis
float gas(float r, float angle) {
  float speed = 5.2 / pow(r, 1.5);
  const float CYCLE = 14.0;
  float a = fract(uTime / CYCLE);
  float b = fract(a + 0.5);
  float first = streaks(r, angle + speed * (a - 0.5) * CYCLE);
  float second = streaks(r + 40.0, angle + speed * (b - 0.5) * CYCLE);
  return mix(first, second, abs(a * 2.0 - 1.0));
}

// Monokrom seperti foto hitam putih: gas yang jauh gelap, yang dekat lubang terang
vec3 heat(float t) {
  float g = mix(0.05, 0.25, smoothstep(0.0, 0.42, t));
  g = mix(g, 0.60, smoothstep(0.38, 0.72, t));
  g = mix(g, 0.90, smoothstep(0.66, 1.0, t));
  return vec3(g);
}

vec4 disk(vec3 hit, vec3 ray) {
  float r = length(hit.xz);
  if (r < INNER || r > OUTER) return vec4(0.0);
  float angle = atan(hit.z, hit.x);
  float n = gas(r, angle);
  float body = smoothstep(INNER, INNER + 0.35, r) * (1.0 - smoothstep(5.0, OUTER, r));
  // Sisi yang bergerak ke arah kita lebih terang
  vec3 orbit = vec3(-hit.z, 0.0, hit.x) / r;
  float boost = 1.0 + 0.55 * dot(orbit, ray) * sqrt(INNER / r);
  float falloff = pow(INNER / r, 0.72);
  float light = falloff * boost * (0.36 + 1.15 * n);

  // Gumpalan yang dilempar pengunjung: berputar sambil jatuh ke dalam
  float age = uFlare.y;
  float fr = mix(9.5, INNER, age * age);
  float turn = angle - uFlare.x + 16.0 * age / sqrt(fr) ;
  turn = mod(turn + 3.14159, 6.28318) - 3.14159;
  float tail = turn > 0.0 ? exp(-turn * 1.1) : exp(turn * 9.0);
  float blob = exp(-pow((r - fr - max(turn, 0.0) * 0.35) / 0.42, 2.0)) * tail * uFlare.z;

  float alpha = body * smoothstep(0.24, 0.62, n + 0.34 * falloff + 0.06);
  alpha = clamp(alpha + blob, 0.0, 1.0);
  return vec4(heat(clamp(light + blob * 0.8, 0.0, 1.0)), alpha * 0.96);
}

void main() {
  vec2 q = (gl_FragCoord.xy - uCenter) / uUnit;
  float c = cos(uRoll), s = sin(uRoll);
  q = mat2(c, -s, s, c) * q;

  vec3 back = vec3(0.0, sin(uTilt), cos(uTilt));
  vec3 up = vec3(0.0, cos(uTilt), -sin(uTilt));
  vec3 p = back * CAMERA;
  vec3 v = normalize(-back * CAMERA + vec3(q.x, 0.0, 0.0) + up * q.y);

  float along = dot(p, v);
  float inside = along * along - dot(p, p) + BOUND * BOUND;
  if (inside < 0.0) { outColor = vec4(0.0); return; }
  p += v * (-along - sqrt(inside));

  vec3 momentum = cross(p, v);
  float h2 = dot(momentum, momentum);
  float impact = sqrt(h2);
  float shadow = 1.0 - smoothstep(-0.6, 0.6, (impact - SHADOW) * uUnit);

  vec3 color = vec3(0.0);
  float left = 1.0;
  int crossings = 0;
  for (int i = 0; i < 150; i++) {
    float r2 = dot(p, p);
    float r = sqrt(r2);
    if (r < 1.02) break;
    if (r > BOUND + 0.5 && dot(p, v) > 0.0) break;
    float dt = clamp(0.13 * (r - 0.7), 0.03, 1.1);
    v -= 1.5 * h2 * p / (r2 * r2 * r) * dt;
    vec3 next = p + v * dt;
    if (p.y * next.y < 0.0) {
      vec3 hit = mix(p, next, p.y / (p.y - next.y));
      vec4 d = disk(hit, normalize(v));
      color += left * d.a * d.rgb;
      left *= 1.0 - d.a;
      crossings++;
      // Bayangan ketiga dan seterusnya lebih tipis dari satu piksel, hanya jadi bintik
      if (crossings == 2 || left < 0.02) break;
    }
    p = next;
  }

  // Di belakang cincin: lubangnya hitam pekat, sisanya transparan ke latar halaman
  color += left * shadow * vec3(0.033);
  float alpha = 1.0 - left * (1.0 - shadow);
  outColor = vec4(color, alpha) * uFade;
}
`;
