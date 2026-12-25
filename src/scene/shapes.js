function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gauss(r) {
  return (r() + r() + r() - 1.5) * 1.6;
}

function sphere(n) {
  const r = rng(11);
  const out = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const ring = Math.sqrt(1 - y * y);
    const a = golden * i;
    const radius = 2.15 + gauss(r) * 0.035;
    out[i * 3] = Math.cos(a) * ring * radius;
    out[i * 3 + 1] = y * radius;
    out[i * 3 + 2] = Math.sin(a) * ring * radius;
  }
  return out;
}

function scaled(out, factor) {
  for (let i = 0; i < out.length; i++) out[i] *= factor;
  return out;
}

const COSMOS_RADIUS = 9.5;

function cosmos(n) {
  const r = rng(211);
  const out = new Float32Array(n * 3);
  const bulge = Math.floor(n * 0.11);
  const halo = Math.floor(n * 0.05);
  for (let i = 0; i < n; i++) {
    let x;
    let y;
    let z;
    if (i < bulge) {
      x = gauss(r) * 0.7;
      z = gauss(r) * 0.7;
      y = gauss(r) * 0.4;
    } else if (i < bulge + halo) {
      x = gauss(r) * 3.8;
      z = gauss(r) * 3.8;
      y = gauss(r) * 1.2;
    } else {
      const radius = Math.min(0.9 + Math.pow(r(), 0.72) * (COSMOS_RADIUS - 0.9), COSMOS_RADIUS);
      const inArm = r() < 0.86;
      const arm = (i % 2) * Math.PI;
      const angle = inArm ? arm + radius * 0.7 + gauss(r) * (0.1 + radius * 0.022) : r() * Math.PI * 2;
      x = Math.cos(angle) * radius;
      z = Math.sin(angle) * radius;
      y = gauss(r) * 0.2 * (1 - (radius / COSMOS_RADIUS) * 0.6);
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
  }
  return out;
}

export function buildShapes(n) {
  return {
    sphere: scaled(sphere(n), 2.1),
    cosmos: cosmos(n),
  };
}

export function buildRandom(n) {
  const r = rng(97);
  const out = new Float32Array(n * 4);
  for (let i = 0; i < out.length; i++) out[i] = r();
  return out;
}
