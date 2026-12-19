import {
  Mesh, OrthographicCamera, RingGeometry, Scene, ShaderMaterial,
  TextureLoader, WebGLRenderer,
} from "three";

// Low frequencies in the bundled preview, sampled at 16 Hz. No microphone,
// extra audio download or Web Audio session is needed for the highlights.
const bass = "02frykmugrlmqlqwofdljljnnjnsxhjfggeb8b6tpalsjjdkmniqsfgjikkikjlrtiejgihghfgsqhfdefdb9bbrqasubfa8676pnimjjhighgfoldefhiffgefsnb9ccjcb8a8qqbvj9hhikilpq8965f85452sq8855d74342vr8855c75342qq9qk7d75555ysioilomknnmurfgmknmkmnlwqilghhfeab8tm9qqlhdlljjvrghghmiijjjxmhfigkffighwjfhdeecbacauhasoada8788wlglghihgggerkdeggghghhgtocaddibda9bpo9tjbihikliwngjklkijjllxnffhfldfiifuttmssojkmqnwmwxlnmonjgjzqdroknlpmmoxdfjmmmlmnlmzpiifggdcb89vhaxjkdfkkkkvfgiglji0000";

const vertexShader = `
  varying vec2 vDisc;
  varying vec2 vLight;
  void main() {
    vDisc = position.xy;
    vec4 p = modelViewMatrix * vec4(position, 1.);
    vLight = p.xy;
    gl_Position = projectionMatrix * p;
  }
`;

const fragmentShader = `
  varying vec2 vDisc;
  varying vec2 vLight;
  uniform sampler2D label;
  uniform float pulse;
  uniform float shine;
  void main() {
    float r = length(vDisc);
    vec2 dir = normalize(vLight);
    float angle = .72 + shine * .45;
    float beam = abs(dot(dir, vec2(cos(angle),sin(angle))));
    float soft = pow(beam,8.);
    float sharp = pow(beam,76.);
    float warm = pow(abs(dot(dir,vec2(-.42,.91))),34.);
    float wave = sin(r*465. + 0.18*sin(atan(vDisc.y,vDisc.x)*3.));
    float track = smoothstep(.035,.06,abs(fract((r-.36)*5.2)-.5));
    float cut = smoothstep(.39,.42,r) * (1.-smoothstep(.961,.969,r));
    float grooves = (wave*.5+.5)*cut*track;
    vec3 ink = vec3(.026,.036,.04) + vec3(.048)*grooves;
    ink += vec3(.74,.88,.96) * (soft*.10 + sharp*.27) * (.44+.7*grooves) * (1.+pulse*.62);
    ink += vec3(1.,.69,.36)*warm*(.06+.14*grooves);
    ink += vec3(.3,.3,.27)*smoothstep(.984,1.,r);
    ink += vec3(.18)*smoothstep(.99,1.,cos(135.*(r-.375))) * (1.-smoothstep(.37,.399,r));
    if (r < .34) {
      ink = texture2D(label, vDisc / .68 + .5).rgb * (.97 + .035*shine + .08*pulse);
    }
    gl_FragColor = vec4(ink,1.);
  }
`;

export function createTurntable(canvas: HTMLCanvasElement, audio: HTMLAudioElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  const camera = new OrthographicCamera(-1.01, 1.01, 1.01, -1.01, .1, 10);
  camera.position.z = 3;
  const scene = new Scene();
  const geometry = new RingGeometry(.018, 1, 180);
  let ready = false;
  let disposed = false;
  let visible = true;
  let frame = 0;
  let last = 0;
  let speed = 0;
  let targetX = 0;
  let targetY = 0;
  let x = 0;
  let y = 0;
  const label = new TextureLoader().load("/vinyl-label.svg", () => {
    ready = true;
    schedule();
  });
  const uniforms = { label: { value: label }, pulse: { value: 0 }, shine: { value: 0 } };
  const material = new ShaderMaterial({ uniforms, vertexShader, fragmentShader });
  const disc = new Mesh(geometry, material);
  scene.add(disc);

  function schedule() {
    if (!frame && !disposed && ready && visible && !document.hidden) {
      frame = requestAnimationFrame(draw);
    }
  }

  function draw(time: number) {
    frame = 0;
    if (disposed || !visible || document.hidden) return;
    const dt = Math.min(.05, (time - last) / 1000);
    last = time;
    const moving = !audio.paused && !audio.ended && audio.readyState >= 2;
    const blend = 1 - Math.exp(-dt * 10);
    x += (targetX - x) * blend;
    y += (targetY - y) * blend;
    speed += ((moving ? 1 : 0) - speed) * blend;
    // Spin at 33 1/3 rpm with gentle acceleration and braking.
    disc.rotation.z -= speed * dt * Math.PI * 10 / 9;
    disc.rotation.y = x * .22;
    disc.rotation.x = y * .18;
    uniforms.shine.value = x - y * .45;
    const beat = parseInt(bass[Math.floor(audio.currentTime * 16)] ?? "0", 36) / 35;
    uniforms.pulse.value = speed * beat;
    renderer.render(scene, camera);
    canvas.dataset.rendered = "true";
    if (moving || speed > .005 || Math.abs(x - targetX) + Math.abs(y - targetY) > .002) schedule();
  }

  const resize = new ResizeObserver(([entry]) => {
    const side = Math.min(900, Math.round(entry.contentRect.width * Math.min(devicePixelRatio, 2)));
    if (side < 1) return;
    renderer.setSize(side, side, false);
    schedule();
  });
  resize.observe(canvas);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
  });
  observer.observe(canvas);
  const lost = () => { ready = false; delete canvas.dataset.rendered; };
  const restored = () => { ready = true; schedule(); };
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", restored);
  document.addEventListener("visibilitychange", schedule);
  audio.addEventListener("playing", schedule);
  audio.addEventListener("canplay", schedule);
  audio.addEventListener("seeked", schedule);
  return {
    tilt(horizontal: number, vertical: number) {
      targetX = horizontal;
      targetY = vertical;
      schedule();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      document.removeEventListener("visibilitychange", schedule);
      audio.removeEventListener("playing", schedule);
      audio.removeEventListener("canplay", schedule);
      audio.removeEventListener("seeked", schedule);
      delete canvas.dataset.rendered;
      geometry.dispose();
      material.dispose();
      label.dispose();
      renderer.dispose();
    },
  };
}
