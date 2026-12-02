// 3D versions of the Inti, Tricapi and Vision logos (Three.js / WebGL).
// If WebGL or the CDN is unavailable, each stage keeps showing its flat logo.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const BLUE = 0x1e9bf0;
const ACCENT = 0x74acdf;

// Inti mark: [x, y, char, isBlue] taken from the ASCII sun on labs.tricapi.com (viewBox 750×750)
const INTI_POINTS = [[351,9,"=",0],[369,9,"@",0],[387,9,"+",0],[369,27,"@",0],[387,27,"@",0],[369,45,"%",0],[387,45,"@",0],[369,63,"@",0],[387,63,"@",0],[351,81,":",0],[369,81,"@",0],[387,81,"#",0],[99,99,".",1],[117,99,"+",1],[135,99,".",1],[621,99,"+",1],[639,99,".",1],[351,99,"*",0],[369,99,"@",0],[387,99,"=",0],[99,117,"*",1],[117,117,"@",1],[135,117,"@",1],[153,117,"+",1],[603,117,"=",1],[621,117,"@",1],[639,117,"*",1],[351,117,"@",0],[369,117,"@",0],[117,135,"-",1],[135,135,"@",1],[153,135,"@",1],[171,135,"+",1],[603,135,"@",1],[621,135,"@",1],[639,135,".",1],[333,135,".",0],[351,135,"@",0],[369,135,"#",0],[153,153,"@",1],[171,153,"@",1],[189,153,":",1],[567,153,"=",1],[585,153,"@",1],[603,153,"@",1],[621,153,"*",1],[333,153,".",0],[351,153,"@",0],[369,153,"@",0],[153,171,"-",1],[171,171,"@",1],[189,171,"*",1],[531,171,"=",1],[549,171,"@",1],[567,171,"@",1],[585,171,"@",1],[603,171,"+",1],[351,171,"#",0],[369,171,"@",0],[387,171,"-",0],[171,189,"@",1],[189,189,"@",1],[207,189,".",1],[513,189,"#",1],[531,189,"@",1],[549,189,"@",1],[567,189,"*",1],[585,189,".",1],[369,189,"+",0],[171,207,"=",1],[189,207,"@",1],[207,207,"#",1],[225,207,":",1],[495,207,"=",1],[513,207,"@",1],[531,207,"*",1],[549,207,".",1],[189,225,"#",1],[207,225,"@",1],[225,225,"@",1],[243,225,"*",1],[495,225,"#",1],[513,225,"@",1],[531,225,".",1],[315,225,"+",0],[333,225,"%",0],[351,225,"@",0],[369,225,"@",0],[387,225,"@",0],[405,225,"%",0],[423,225,"+",0],[441,225,".",0],[207,243,"+",1],[225,243,"*",1],[243,243,"-",1],[495,243,"-",1],[513,243,"#",1],[279,243,"+",0],[297,243,"@",0],[315,243,"@",0],[333,243,"@",0],[351,243,"%",0],[369,243,"#",0],[387,243,"@",0],[405,243,"@",0],[423,243,"@",0],[441,243,"@",0],[459,243,"=",0],[261,261,"+",0],[279,261,"@",0],[297,261,"@",0],[315,261,"=",0],[405,261,".",0],[423,261,"=",0],[441,261,"@",0],[459,261,"@",0],[477,261,"*",0],[243,279,"=",0],[261,279,"@",0],[279,279,"@",0],[297,279,".",0],[441,279,".",0],[459,279,"@",0],[477,279,"@",0],[495,279,"+",0],[243,297,"@",0],[261,297,"@",0],[279,297,".",0],[459,297,".",0],[477,297,"@",0],[495,297,"@",0],[513,297,".",0],[225,315,"+",0],[243,315,"@",0],[261,315,"+",0],[477,315,"=",0],[495,315,"@",0],[513,315,"+",0],[225,333,"%",0],[243,333,"@",0],[477,333,".",0],[495,333,"@",0],[513,333,"%",0],[585,333,".",0],[603,333,".",0],[9,351,"+",0],[27,351,"%",0],[45,351,"@",0],[63,351,"@",0],[81,351,"#",0],[99,351,"-",0],[171,351,"-",0],[225,351,"@",0],[243,351,"@",0],[495,351,"@",0],[513,351,"@",0],[567,351,"#",0],[585,351,"@",0],[603,351,"@",0],[621,351,"@",0],[639,351,"+",0],[657,351,".",0],[711,351,".",0],[729,351,"=",0],[9,369,"@",0],[27,369,"@",0],[45,369,"%",0],[63,369,"%",0],[81,369,"@",0],[99,369,"@",0],[117,369,"@",0],[135,369,"#",0],[153,369,"%",0],[171,369,"@",0],[189,369,"=",0],[225,369,"@",0],[243,369,"#",0],[495,369,"%",0],[513,369,"@",0],[549,369,"+",0],[567,369,"@",0],[585,369,"#",0],[603,369,"#",0],[621,369,"@",0],[639,369,"@",0],[657,369,"@",0],[675,369,"@",0],[693,369,"%",0],[711,369,"@",0],[729,369,"@",0],[9,387,"=",0],[27,387,".",0],[81,387,".",0],[99,387,"+",0],[117,387,"@",0],[135,387,"@",0],[153,387,"@",0],[171,387,"#",0],[225,387,"@",0],[243,387,"%",0],[495,387,"@",0],[513,387,"@",0],[567,387,"=",0],[639,387,"=",0],[657,387,"#",0],[675,387,"@",0],[693,387,"@",0],[711,387,"%",0],[729,387,"+",0],[225,405,"%",0],[243,405,"@",0],[495,405,"@",0],[513,405,"@",0],[225,423,"+",0],[243,423,"@",0],[261,423,"+",0],[477,423,"+",0],[495,423,"@",0],[513,423,"+",0],[243,441,"@",0],[261,441,"@",0],[279,441,":",0],[459,441,".",0],[477,441,"@",0],[495,441,"@",0],[513,441,".",0],[243,459,"+",0],[261,459,"@",0],[279,459,"%",0],[297,459,".",0],[441,459,".",0],[459,459,"%",0],[477,459,"@",0],[495,459,"=",0],[261,477,"*",0],[279,477,"@",0],[297,477,"@",0],[315,477,"+",0],[423,477,"+",0],[441,477,"@",0],[459,477,"@",0],[477,477,"*",0],[225,495,"*",1],[243,495,"-",1],[495,495,"=",1],[513,495,"*",1],[531,495,"=",1],[279,495,"+",0],[297,495,"@",0],[315,495,"@",0],[333,495,"@",0],[351,495,"%",0],[369,495,"#",0],[387,495,"@",0],[405,495,"@",0],[423,495,"@",0],[441,495,"@",0],[459,495,"=",0],[207,513,".",1],[225,513,"@",1],[243,513,"*",1],[495,513,"*",1],[513,513,"@",1],[531,513,"@",1],[549,513,"#",1],[315,513,"+",0],[333,513,"@",0],[351,513,"@",0],[369,513,"@",0],[387,513,"@",0],[405,513,"%",0],[423,513,"+",0],[441,513,".",0],[207,531,"#",1],[225,531,"@",1],[243,531,"=",1],[513,531,".",1],[531,531,"#",1],[549,531,"@",1],[567,531,"+",1],[153,549,".",1],[171,549,"*",1],[189,549,"@",1],[207,549,"@",1],[225,549,"#",1],[531,549,".",1],[549,549,"@",1],[567,549,"@",1],[369,549,"+",0],[135,567,"+",1],[153,567,"@",1],[171,567,"@",1],[189,567,"@",1],[207,567,"=",1],[549,567,"#",1],[567,567,"@",1],[585,567,"-",1],[351,567,"-",0],[369,567,"@",0],[387,567,"#",0],[117,585,"*",1],[135,585,"@",1],[153,585,"@",1],[171,585,"-",1],[549,585,":",1],[567,585,"@",1],[585,585,"@",1],[603,585,".",1],[369,585,"%",0],[387,585,"@",0],[99,603,":",1],[117,603,"@",1],[135,603,"@",1],[153,603,".",1],[567,603,"+",1],[585,603,"@",1],[603,603,"@",1],[621,603,"=",1],[369,603,"#",0],[387,603,"@",0],[405,603,".",0],[99,621,"+",1],[117,621,"@",1],[135,621,"=",1],[585,621,"*",1],[603,621,"@",1],[621,621,"@",1],[639,621,"+",1],[369,621,"@",0],[387,621,"@",0],[99,639,".",1],[117,639,"=",1],[603,639,":",1],[621,639,"+",1],[639,639,".",1],[351,639,"=",0],[369,639,"@",0],[387,639,"+",0],[351,657,"%",0],[369,657,"@",0],[387,657,".",0],[351,675,"@",0],[369,675,"@",0],[351,693,"@",0],[369,693,"%",0],[351,711,"@",0],[369,711,"@",0],[351,729,"=",0],[369,729,"@",0],[387,729,"=",0]];

function glowTexture(color = "116,172,223") {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, `rgba(${color},1)`);
  grad.addColorStop(0.35, `rgba(${color},.35)`);
  grad.addColorStop(1, `rgba(${color},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function glowSprite(scale, opacity, color) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTexture(color), transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  s.scale.setScalar(scale);
  return s;
}

/* ---------------- Inti: ASCII sun as breathing voxels ---------------- */
function buildInti(pivot) {
  const weight = { "@": 1, "%": 0.92, "#": 0.86, "*": 0.72, "+": 0.62, "=": 0.56, "-": 0.42, ":": 0.36, ".": 0.26 };
  const S = 1 / 160;
  const xs = INTI_POINTS.map((p) => p[0]);
  const ys = INTI_POINTS.map((p) => p[1]);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2;

  const voxels = [];
  for (const [x, y, ch, blue] of INTI_POINTS) {
    const w = weight[ch] ?? 0.5;
    const px = (x - cx) * S;
    const py = -(y - cy) * S;
    const layers = w > 0.5 ? 3 : 1;
    for (let k = 0; k < layers; k++) {
      const z = layers === 1 ? 0 : (k - 1) * 0.11;
      voxels.push({ px, py, z, size: (0.06 + 0.085 * w) * 0.7, blue, r: Math.hypot(px, py), phase: Math.random() * Math.PI * 2 });
    }
  }

  const geo = new THREE.BoxGeometry(1, 1, 1);
  const mat = new THREE.MeshStandardMaterial({ metalness: 0.35, roughness: 0.3, emissive: 0x0b1a2a, emissiveIntensity: 0.6 });
  const mesh = new THREE.InstancedMesh(geo, mat, voxels.length);
  const white = new THREE.Color(0xe9eff6);
  const blue = new THREE.Color(BLUE);
  voxels.forEach((v, i) => mesh.setColorAt(i, v.blue ? blue : white));
  pivot.add(mesh);

  const glow = glowSprite(5.4, 0.35, "30,155,240");
  glow.position.z = -0.6;
  pivot.add(glow);

  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const pos = new THREE.Vector3();
  const scl = new THREE.Vector3();
  return (t, st) => {
    const motion = reduceMotion ? 0 : 1;
    const expand = 1 + st.hover * 0.12;
    voxels.forEach((v, i) => {
      const rayBoost = v.r > 0.85 ? expand : 1;
      const wave = Math.sin(t * 2.2 - v.r * 3.6) * 0.12 * motion;
      pos.set(v.px * rayBoost, v.py * rayBoost, v.z + wave);
      const s = v.size * (1 + 0.12 * Math.sin(t * 3 + v.phase) * motion);
      scl.set(s, s, s);
      m.compose(pos, q, scl);
      mesh.setMatrixAt(i, m);
    });
    mesh.instanceMatrix.needsUpdate = true;
    glow.material.opacity = 0.28 + 0.1 * Math.sin(t * 1.5) * motion + st.hover * 0.15;
  };
}

/* ---------------- Tricapi: extruded hexagon medal ---------------- */
async function buildTricapi(pivot, renderer) {
  const tex = await new THREE.TextureLoader().loadAsync("assets/logos/tricapi-hd.png");
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const W = 4.3;
  const H = (W * 650) / 679;
  const toXY = (px, py) => [(px / 679 - 0.5) * W, -(py / 650 - 0.5) * H];

  // Stacked alpha-tested planes read as a solid extrusion of the line art
  const N = 16;
  const D = 0.32;
  const plane = new THREE.PlaneGeometry(W, H);
  const back = new THREE.Color(0x2b3644);
  const front = new THREE.Color(0xc8d6e5);
  for (let i = 0; i < N; i++) {
    const last = i === N - 1;
    const color = last ? new THREE.Color(0xffffff) : back.clone().lerp(front, i / (N - 1));
    const mat = new THREE.MeshStandardMaterial({
      map: tex, color, alphaTest: 0.5, side: THREE.DoubleSide,
      metalness: last ? 0.2 : 0.7, roughness: last ? 0.35 : 0.4,
      emissive: last ? 0x16222f : 0x000000,
    });
    const mesh = new THREE.Mesh(plane, mat);
    mesh.position.z = -D / 2 + (D * i) / (N - 1);
    pivot.add(mesh);
  }

  // Backplate following the outer hexagon of the badge
  const hex = [[340, 30], [672, 150], [664, 480], [340, 648], [16, 480], [8, 150]].map(([x, y]) => toXY(x, y));
  const shape = new THREE.Shape();
  hex.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
  shape.closePath();
  const plateGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 4 });
  plateGeo.translate(0, 0, -D / 2 - 0.34);
  const plate = new THREE.Mesh(plateGeo, new THREE.MeshPhysicalMaterial({
    color: 0x0d1621, metalness: 0.85, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.15,
  }));
  pivot.add(plate);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(plateGeo, 30), new THREE.LineBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.45 }));
  pivot.add(edges);

  const glow = glowSprite(7.5, 0.22);
  glow.position.z = -1;
  pivot.add(glow);

  return (t, st) => {
    pivot.position.y = reduceMotion ? 0 : Math.sin(t * 1.1) * 0.08;
    edges.material.opacity = 0.35 + st.hover * 0.45;
  };
}

/* ---------------- Vision: chrome infinity with a travelling light ---------------- */
class Lemniscate extends THREE.Curve {
  getPoint(t, target = new THREE.Vector3()) {
    const u = t * Math.PI * 2;
    const d = 1 + Math.sin(u) ** 2;
    const a = 2.35;
    // z offset lifts one loop over the other at the crossing
    return target.set((a * Math.cos(u)) / d, (a * Math.sin(u) * Math.cos(u)) / d, 0.5 * Math.sin(u));
  }
}

function buildVision(pivot) {
  const curve = new Lemniscate();
  const tube = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 600, 0.21, 40, true),
    new THREE.MeshPhysicalMaterial({ color: 0xece9e2, metalness: 1, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.08 })
  );
  pivot.add(tube);

  const orb = new THREE.Group();
  orb.add(new THREE.Mesh(new THREE.SphereGeometry(0.12, 24, 24), new THREE.MeshBasicMaterial({ color: 0xcfe6ff })));
  orb.add(glowSprite(1.6, 0.9));
  const light = new THREE.PointLight(ACCENT, 8, 4, 1.6);
  orb.add(light);
  pivot.add(orb);

  const TRAIL = 40;
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(TRAIL * 3), 3));
  const trail = new THREE.Points(trailGeo, new THREE.PointsMaterial({
    map: glowTexture(), size: 0.45, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  pivot.add(trail);

  const p = new THREE.Vector3();
  return (t, st) => {
    const head = reduceMotion ? 0.12 : (t * (0.1 + st.hover * 0.08)) % 1;
    curve.getPoint(head, orb.position);
    orb.position.z += 0.24;
    const arr = trailGeo.attributes.position.array;
    for (let i = 0; i < TRAIL; i++) {
      curve.getPoint((head - i * 0.0035 + 1) % 1, p);
      arr[i * 3] = p.x;
      arr[i * 3 + 1] = p.y;
      arr[i * 3 + 2] = p.z + 0.24;
    }
    trailGeo.attributes.position.needsUpdate = true;
  };
}

/* ---------------- shared stage ---------------- */
const builders = { inti: buildInti, tricapi: buildTricapi, vision: buildVision };

async function createStage(stage) {
  const canvas = stage.querySelector(".stage__canvas");
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(3, 4, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(ACCENT, 2.5);
  rim.position.set(-5, -2, -4);
  scene.add(rim);

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const pivot = new THREE.Group();
  scene.add(pivot);
  const update = await builders[stage.dataset.logo3d](pivot, renderer);

  const st = { rx: 0, ry: 0, tx: 0, ty: 0, spin: 0, vel: 0, hover: 0, hoverT: 0, drag: false, lastX: 0 };
  stage.addEventListener("pointerdown", (e) => {
    st.drag = true;
    st.lastX = e.clientX;
    stage.setPointerCapture(e.pointerId);
    stage.classList.add("is-grabbing");
  });
  stage.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    st.tx = ((e.clientY - r.top) / r.height - 0.5) * 0.5;
    st.ty = ((e.clientX - r.left) / r.width - 0.5) * 0.8;
    st.hoverT = 1;
    if (st.drag) {
      const dx = e.clientX - st.lastX;
      st.lastX = e.clientX;
      st.spin += dx * 0.012;
      st.vel = dx * 0.012;
    }
  });
  const release = () => {
    st.drag = false;
    stage.classList.remove("is-grabbing");
  };
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);
  stage.addEventListener("pointerleave", () => {
    st.tx = st.ty = st.hoverT = 0;
  });

  const resize = () => {
    const { width, height } = stage.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.z = camera.aspect < 1 ? 10.5 / camera.aspect : 10.5;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(stage);
  resize();

  let visible = false;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(stage);

  const clock = new THREE.Clock();
  const frame = () => {
    requestAnimationFrame(frame);
    if (!visible) return;
    const t = clock.getElapsedTime();
    if (!st.drag) st.vel *= 0.95;
    if (!st.drag) st.spin += st.vel;
    st.rx += (st.tx - st.rx) * 0.06;
    st.ry += (st.ty - st.ry) * 0.06;
    st.hover += (st.hoverT - st.hover) * 0.08;
    const idle = reduceMotion ? 0 : Math.sin(t * 0.5) * 0.38;
    pivot.rotation.x = st.rx + (reduceMotion ? 0 : Math.sin(t * 0.37) * 0.08);
    pivot.rotation.y = st.ry + st.spin + idle;
    update(t, st);
    renderer.render(scene, camera);
  };
  frame();
  stage.classList.add("is-3d");
}

document.querySelectorAll("[data-logo3d]").forEach((stage) => {
  createStage(stage).catch(() => {});
});
