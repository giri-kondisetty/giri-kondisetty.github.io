import * as THREE from 'three';
import { buildRandom, buildShapes } from './shapes';
import { PARTICLE_FRAG, PARTICLE_THEMES, PARTICLE_VERT } from './particleShader';

const clamp01 = (x) => Math.min(Math.max(x, 0), 1);
const smooth = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lerp = (a, b, t) => a + (b - a) * t;

const STAGES = [
  { form: 'sphere', shift: 0.7, o: 0.5, oLight: 0.25, tilt: 0, radius: 5.1, pad: 0, wide: 0 },
  { form: 'cosmos', shift: 0, o: 0.18, oLight: 0.065, tilt: 0.88, radius: 9.5, pad: 0, wide: 1 },
];

export class Scene {
  constructor(canvas, { count }) {
    this.target = 0;
    this.g = 0;
    this.primed = false;
    this.time = 0;
    this.last = 0;
    this.running = false;
    this.frame = 0;
    this.sizeKey = '';
    this.compact = false;
    this.pointer = new THREE.Vector2();
    this.pointerSmooth = new THREE.Vector2();
    this.pointerOn = 0;
    this.pointerActive = false;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setClearColor(0x000000, 0);
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.1, 120);
    this.scene = new THREE.Scene();
    this.plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    this.ray = new THREE.Raycaster();
    this.hit = new THREE.Vector3();

    this.themeName = 'light';
    this.form = new THREE.Group();
    this.scene.add(this.form);
    this.buildParticles(count);
    this.setTheme('light');
    this.resize();
    this.tick = this.tick.bind(this);
  }

  buildParticles(count) {
    const shapes = buildShapes(count);
    const from = new THREE.BufferAttribute(shapes[STAGES[0].form], 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', from);
    geometry.setAttribute('aFrom', from);
    geometry.setAttribute('aTo', new THREE.BufferAttribute(shapes[STAGES[1].form], 3));
    geometry.setAttribute('aRand', new THREE.BufferAttribute(buildRandom(count), 4));
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 40);
    const theme = PARTICLE_THEMES.light;
    this.particleMaterial = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: theme.blending,
      uniforms: {
        uTime: { value: 0 },
        uMix: { value: 0 },
        uSize: { value: 44 },
        uPixel: { value: 1 },
        uMouse: { value: new THREE.Vector3(99, 99, 0) },
        uMouseOn: { value: 0 },
        uOpacity: { value: 1 },
        uColA: { value: theme.a.clone() },
        uColB: { value: theme.b.clone() },
        uHot: { value: theme.hot.clone() },
        uBurst: { value: 1 },
        uNear: { value: 14 },
        uFar: { value: 24 },
      },
    });
    this.particles = new THREE.Points(geometry, this.particleMaterial);
    this.particles.frustumCulled = false;
    this.form.add(this.particles);
  }

  setTheme(name) {
    this.themeName = name === 'dark' ? 'dark' : 'light';
    this.particleTheme = PARTICLE_THEMES[this.themeName];
    this.particleMaterial.blending = this.particleTheme.blending;
    this.particleMaterial.needsUpdate = true;
  }

  setProgress(g) {
    this.target = g;
    if (!this.primed || !this.running) {
      this.g = g;
      this.primed = true;
    }
  }

  setPointer(x, y, active) {
    this.pointer.set(x, y);
    this.pointerActive = active;
  }

  resize() {
    const w = this.renderer.domElement.clientWidth || window.innerWidth;
    const h = this.renderer.domElement.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const key = `${w}x${h}@${dpr}`;
    if (key === this.sizeKey) return;
    this.sizeKey = key;
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.particleMaterial.uniforms.uPixel.value = dpr;
    this.compact = w < 1100 || w / h < 0.95;
    const edge = Math.min(Math.max(24, w * 0.04), 72);
    const left = Math.max(edge, (w - 1560) / 2) + 544 + 36;
    const right = w - 100;
    const room = this.compact ? w * 0.5 : Math.max((right - left) / 2, 160);
    this.centre = this.compact ? w / 2 : (left + right) / 2;
    this.room = room;
    this.size = [w, h];
  }

  updateCamera(weight, radius, pad, wide, t) {
    const [w, h] = this.size;
    const lift = this.compact ? -1.2 : 0.1;
    const unit = h * 1.3735;
    const across = (unit * 2 * radius) / (2 * this.room - pad);
    const down = (unit * radius) / (h / 2 - 110);
    const reach = (unit * radius) / (w * 0.54);
    const dz = lerp(Math.min(Math.max(across, down, 15), 34), Math.min(reach, 70), wide);
    const x = this.compact ? 0 : (-weight * (this.centre - w / 2)) / ((h * 1.3735) / dz);
    const sway = Math.sin(t * 0.15) * 0.1 + this.pointerSmooth.x * 0.08;
    const drop = this.compact ? 0 : (38 * dz) / unit;
    this.camera.position.set(x + Math.sin(sway) * dz + this.pointerSmooth.x * 0.2, 0.8 - lift + drop + this.pointerSmooth.y * 0.15, Math.cos(sway) * dz);
    this.camera.lookAt(x, -lift + drop, 0);
    this.camera.updateMatrixWorld();
  }

  step(dt) {
    this.g += (this.target - this.g) * (1 - Math.exp(-dt * 3.4));
    const t = this.time;
    const [from, to] = STAGES;
    const blend = smooth(0.05, 0.9, this.g);

    this.pointerSmooth.lerp(this.pointer, 1 - Math.exp(-dt * 5));
    this.pointerOn += ((this.pointerActive ? 1 : 0) - this.pointerOn) * (1 - Math.exp(-dt * 6));

    const u = this.particleMaterial.uniforms;
    u.uTime.value = t;
    u.uMix.value = blend;
    const stageO = (stage) => (this.compact && stage === from ? 0 : this.themeName === 'light' && stage.oLight !== undefined ? stage.oLight : stage.o);
    u.uOpacity.value = lerp(stageO(from), stageO(to), blend);
    u.uMouseOn.value = this.pointerOn * 0.7;
    u.uColA.value.lerp(this.particleTheme.a, 1 - Math.exp(-dt * 5));
    u.uColB.value.lerp(this.particleTheme.b, 1 - Math.exp(-dt * 5));
    u.uHot.value.lerp(this.particleTheme.hot, 1 - Math.exp(-dt * 5));
    this.form.rotation.y = t * 0.08 + this.pointerSmooth.x * 0.08;
    this.form.rotation.x = lerp(from.tilt, to.tilt, blend) - this.pointerSmooth.y * 0.15;

    this.updateCamera(lerp(from.shift, to.shift, blend), lerp(from.radius, to.radius, blend), lerp(from.pad, to.pad, blend), lerp(from.wide, to.wide, blend), t);
    this.ray.setFromCamera(this.pointerSmooth, this.camera);
    if (this.ray.ray.intersectPlane(this.plane, this.hit)) u.uMouse.value.copy(this.hit);
  }

  tick() {
    if (!this.running) return;
    const now = performance.now() / 1000;
    const dt = Math.min(now - this.last, 0.05);
    this.last = now;
    this.time += dt;
    this.step(dt);
    this.renderer.render(this.scene, this.camera);
    this.frame = requestAnimationFrame(this.tick);
  }

  start() {
    if (this.running) return;
    this.running = true;
    const u = this.particleMaterial.uniforms;
    u.uColA.value.copy(this.particleTheme.a);
    u.uColB.value.copy(this.particleTheme.b);
    u.uHot.value.copy(this.particleTheme.hot);
    this.last = performance.now() / 1000;
    this.frame = requestAnimationFrame(this.tick);
  }

  stop() {
    this.running = false;
    this.g = this.target;
    cancelAnimationFrame(this.frame);
  }

  dispose() {
    this.stop();
    this.particles.geometry.dispose();
    this.particleMaterial.dispose();
    this.renderer.dispose();
  }
}
