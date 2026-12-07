// Hero light adapted from Hallmark Refract (MIT, see LICENSE).
(() => {
  const VERT = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }';
  const FRAG = `
precision highp float;
uniform vec2 uRes; uniform float uDpr; uniform float uTime;
uniform vec3 uShade; uniform vec3 uDeep; uniform vec3 uLight; uniform vec3 uGrout;

float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h1(i), h1(i + vec2(1.0, 0.0)), u.x), mix(h1(i + vec2(0.0, 1.0)), h1(i + vec2(1.0, 1.0)), u.x), u.y);
}
vec2 warp(vec2 p, float t){
  return vec2(vnoise(p * 0.32 + vec2(t * 0.05, 0.0)), vnoise(p * 0.32 + vec2(5.2, t * 0.043))) - 0.5;
}
// sun through a moving surface: the light folds into a fine web, brightest where the folds cross
float web(vec2 p, float t){
  vec2 q = p * 1.7 - 250.0; vec2 i = q; float c = 1.0; float inten = 0.0048;
  for (int n = 0; n < 5; n++) {
    float tt = t * (1.0 - 3.5 / float(n + 1));
    i = q + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1.0 / length(vec2(q.x / (sin(i.x + tt) / inten), q.y / (cos(i.y + tt) / inten)));
  }
  c /= 5.0; c = 1.17 - pow(c, 1.4);
  return pow(abs(c), 9.0);
}
float caustic(vec2 p, float t){
  p += warp(p, t) * 0.6;
  float lit = 0.55 + 0.6 * smoothstep(0.1, 0.9, vnoise(p * 0.8 + vec2(t * 0.05, -t * 0.04)));
  return min(web(p, t * 0.42 + 23.0) * 1.5, 1.7) * lit;
}
void main(){
  vec2 px = gl_FragCoord.xy / uDpr;
  vec2 size = uRes / uDpr;
  float t = uTime;
  vec2 p = px / 118.0;
  vec2 sun = vec2(0.62, 0.38) * 0.045;
  vec3 c = vec3(caustic(p + sun, t), caustic(p, t), caustic(p - sun, t));
  // the floor: tiles seen through the moving surface
  vec2 q = px + warp(p * 1.6, t) * 9.0;
  vec2 g = abs(fract(q / 30.0) - 0.5);
  float grout = smoothstep(0.465, 0.492, max(g.x, g.y));
  float depth = vnoise(px / 420.0 + vec2(t * 0.006, 0.0));
  vec3 base = mix(uDeep, uShade, 0.55 + 0.45 * depth);
  base = mix(base, uGrout, grout * 0.28);
  // sunlit toward the top right, the light taken from the dark between seams
  float sunlit = 0.82 + 0.28 * (px.x / size.x) * 0.5 + 0.28 * (px.y / size.y) * 0.5;
  vec3 col = base * (0.94 + 0.06 * c.g) + uLight * c * 0.72 * sunlit;
  gl_FragColor = vec4(min(col, vec3(1.0)), 1.0);
}`;

  const canvas = document.getElementById('water');
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return;
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const uniform = name => gl.getUniformLocation(program, name);
  const resolution = uniform('uRes');
  const pixelRatio = uniform('uDpr');
  const time = uniform('uTime');
  gl.uniform3f(uniform('uShade'), 0.68, 0.86, 0.90);
  gl.uniform3f(uniform('uDeep'), 0.46, 0.71, 0.79);
  gl.uniform3f(uniform('uLight'), 1, 1, 1);
  gl.uniform3f(uniform('uGrout'), 0.90, 0.97, 0.99);

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let frame = 0;
  let lastDraw = 0;
  let phase = 0;

  function draw(now) {
    frame = 0;
    if (!visible || document.hidden) return;
    if (!lastDraw || now - lastDraw >= 32) {
      if (!reduced.matches && lastDraw) phase += Math.min(now - lastDraw, 100) * 0.00024;
      gl.uniform1f(time, phase);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.style.opacity = '1';
      lastDraw = now;
    }
    if (!reduced.matches) frame = requestAnimationFrame(draw);
  }

  function refresh() {
    cancelAnimationFrame(frame);
    lastDraw = 0;
    if (visible && !document.hidden) frame = requestAnimationFrame(draw);
  }

  new ResizeObserver(() => {
    const ratio = Math.min(devicePixelRatio, 1);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(resolution, canvas.width, canvas.height);
    gl.uniform1f(pixelRatio, ratio);
    refresh();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  }).observe(canvas);
  reduced.addEventListener('change', refresh);
  document.addEventListener('visibilitychange', refresh);
  canvas.addEventListener('webglcontextlost', () => {
    visible = false;
    cancelAnimationFrame(frame);
    canvas.style.opacity = '0';
  });
})();
