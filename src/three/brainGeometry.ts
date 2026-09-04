/**
 * Procedural point-cloud targets for the hero object.
 * Every particle carries two positions (sphere / brain) and the GPU
 * interpolates between them, so the morph is free at runtime.
 */

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Cheap smooth 3D value noise (enough for wrinkle modulation). */
function hash3(x: number, y: number, z: number) {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return s - Math.floor(s);
}
function smooth(t: number) {
  return t * t * (3 - 2 * t);
}
function noise3(x: number, y: number, z: number) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const xf = smooth(x - xi), yf = smooth(y - yi), zf = smooth(z - zi);
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const c = (dx: number, dy: number, dz: number) => hash3(xi + dx, yi + dy, zi + dz);
  const x00 = lerp(c(0, 0, 0), c(1, 0, 0), xf);
  const x10 = lerp(c(0, 1, 0), c(1, 1, 0), xf);
  const x01 = lerp(c(0, 0, 1), c(1, 0, 1), xf);
  const x11 = lerp(c(0, 1, 1), c(1, 1, 1), xf);
  const y0 = lerp(x00, x10, yf);
  const y1 = lerp(x01, x11, yf);
  return lerp(y0, y1, zf);
}

export type BrainCloud = {
  sphere: Float32Array;
  brain: Float32Array;
  seeds: Float32Array;
  /** index pairs of neighbouring particles in brain-space, used for synapse lines */
  links: Uint16Array;
};

export function buildBrainCloud(count = 6500, linkCount = 520): BrainCloud {
  const rand = mulberry32(20251201);
  const sphere = new Float32Array(count * 3);
  const brain = new Float32Array(count * 3);
  const seeds = new Float32Array(count);

  const golden = Math.PI * (3 - Math.sqrt(5));
  const cerebellumShare = 0.09;
  const cerebellumStart = Math.floor(count * (1 - cerebellumShare));

  for (let i = 0; i < count; i++) {
    // Fibonacci sphere with a little jitter so it does not look like a lattice
    const t = (i + 0.5) / count;
    const y = 1 - 2 * t;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const phi = golden * i + (rand() - 0.5) * 0.08;
    const sx = Math.cos(phi) * r;
    const sz = Math.sin(phi) * r;
    const jitter = 1 + (rand() - 0.5) * 0.05;
    sphere[i * 3] = sx * jitter;
    sphere[i * 3 + 1] = y * jitter;
    sphere[i * 3 + 2] = sz * jitter;
    seeds[i] = rand();

    let bx: number, by: number, bz: number;

    if (i >= cerebellumStart) {
      // Cerebellum: a small, denser ellipsoid tucked under the back of the cerebrum
      const u = rand() * 2 - 1;
      const th = rand() * Math.PI * 2;
      const rr = Math.sqrt(1 - u * u);
      const radial = 0.82 + rand() * 0.18;
      bx = Math.cos(th) * rr * 0.42 * radial;
      by = u * 0.26 * radial - 0.58;
      bz = Math.sin(th) * rr * 0.34 * radial - 0.62;
      const ripple = 1 + 0.06 * Math.sin(by * 60);
      bx *= ripple;
      bz *= ripple;
    } else {
      // Cerebrum: stretched ellipsoid, flattened bottom, split by a longitudinal fissure,
      // surface folded by layered sine bands + noise to suggest gyri/sulci.
      const dx = sx, dy = y, dz = sz;
      const lat = Math.asin(dy);
      const lon = Math.atan2(dz, dx);

      let fold =
        0.055 * Math.sin(lon * 7 + Math.sin(lat * 4) * 2.2) +
        0.045 * Math.sin(lat * 9 + Math.cos(lon * 3) * 1.6) +
        0.05 * (noise3(dx * 4.2 + 3, dy * 4.2, dz * 4.2) - 0.5) * 2;
      // sharpen sulci into narrow grooves
      fold = fold - 0.03 * Math.pow(Math.abs(Math.sin(lon * 5 + lat * 3)), 8);

      let radius = 1 + fold;
      // longitudinal fissure between hemispheres
      const fissure = Math.exp(-(dx * dx) / 0.012);
      radius *= 1 - 0.22 * fissure * (dy > -0.35 ? 1 : 0.3);

      bx = dx * radius * 0.86;
      by = dy * radius * 0.78;
      bz = dz * radius * 1.12;

      // hemispheres apart, flat underside, temporal lobe bulge, frontal taper
      bx += Math.sign(dx) * 0.06;
      if (by < -0.3) by = -0.3 + (by + 0.3) * 0.45;
      if (by < -0.05 && Math.abs(bx) > 0.35) bx *= 1.08;
      if (bz > 0.55) by *= 0.9;
      bz -= 0.04;
    }

    brain[i * 3] = bx;
    brain[i * 3 + 1] = by;
    brain[i * 3 + 2] = bz;
  }

  // Synapse links: connect pairs that are close in brain-space
  const links: number[] = [];
  const maxDist2 = 0.13 * 0.13;
  let attempts = 0;
  while (links.length < linkCount * 2 && attempts < linkCount * 60) {
    attempts++;
    const a = Math.floor(rand() * count);
    const b = Math.floor(rand() * count);
    if (a === b) continue;
    const ddx = brain[a * 3] - brain[b * 3];
    const ddy = brain[a * 3 + 1] - brain[b * 3 + 1];
    const ddz = brain[a * 3 + 2] - brain[b * 3 + 2];
    const d2 = ddx * ddx + ddy * ddy + ddz * ddz;
    if (d2 < maxDist2 && d2 > 0.03 * 0.03) links.push(a, b);
  }

  return { sphere, brain, seeds, links: new Uint16Array(links) };
}
