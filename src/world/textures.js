import * as THREE from 'three';
import { tileableFbm, mulberry32, clamp } from './noise.js';

function createCanvasTexture(size, drawFn, isColor = true, repeat = true) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.anisotropy = 8;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function generateHeightField(size, fn) {
  const data = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      data[y * size + x] = fn(x / size, y / size);
    }
  }
  return data;
}

function heightToNormalTexture(heights, size, strength = 3.4) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const d = img.data;

  for (let y = 0; y < size; y++) {
    const ym = (y - 1 + size) % size;
    const yp = (y + 1) % size;
    for (let x = 0; x < size; x++) {
      const xm = (x - 1 + size) % size;
      const xp = (x + 1) % size;
      const dx = (heights[y * size + xp] - heights[y * size + xm]) * strength;
      const dy = (heights[yp * size + x] - heights[ym * size + x]) * strength;
      const nx = -dx;
      const ny = -dy;
      const nz = 1.0;
      const invLen = 1.0 / Math.sqrt(nx * nx + ny * ny + nz * nz);
      const idx = (y * size + x) * 4;
      d[idx] = Math.round((nx * invLen * 0.5 + 0.5) * 255);
      d[idx + 1] = Math.round((ny * invLen * 0.5 + 0.5) * 255);
      d[idx + 2] = Math.round((nz * invLen * 0.5 + 0.5) * 255);
      d[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createProceduralTextures() {
  const SIZE = 512;
  const rand = mulberry32(99123);

  // 1. Mars Iron-Oxide Dust, Deep Wind-Carved Dune Ripples & Basalt Gravel
  const marsHeights = generateHeightField(SIZE, (u, v) => {
    const warp = tileableFbm(u, v, 4, 3) * 3.1;
    const primaryRipple = Math.pow(Math.sin((u * 9 + v * 2.5) * Math.PI * 2 + warp) * 0.5 + 0.5, 1.35) * 0.42;
    const subRipple = Math.sin((u * 18 - v * 4.0) * Math.PI * 2 + warp * 1.4) * 0.08;
    const macro = tileableFbm(u, v, 6, 4) * 0.45;
    const grit = tileableFbm(u, v, 32, 2) * 0.28;
    return primaryRipple + subRipple + macro + grit;
  });

  const marsAlbedo = createCanvasTexture(SIZE, (ctx, s) => {
    const img = ctx.createImageData(s, s);
    for (let y = 0; y < s; y++) {
      for (let x = 0; x < s; x++) {
        const h = marsHeights[y * s + x];
        const detail = tileableFbm(x / s, y / s, 16, 3);
        const ironBand = tileableFbm(x / s, y / s, 4, 2);
        const r = clamp(152 + h * 72 - detail * 34 + ironBand * 22, 68, 232);
        const g = clamp(82 + h * 46 - detail * 24 + ironBand * 10, 38, 152);
        const b = clamp(50 + h * 26 - detail * 15, 22, 98);
        const idx = (y * s + x) * 4;
        img.data[idx] = r;
        img.data[idx + 1] = g;
        img.data[idx + 2] = b;
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    // Scatter crisp dark basaltic pebbles & sunlit ochre chips
    for (let i = 0; i < 2400; i++) {
      const px = rand() * s;
      const py = rand() * s;
      const rad = 0.6 + rand() * 2.4;
      ctx.fillStyle = rand() > 0.32
        ? `rgba(62, 34, 24, ${0.24 + rand() * 0.42})`
        : `rgba(228, 150, 96, ${0.20 + rand() * 0.28})`;
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      ctx.fill();
    }
  }, true);
  const marsNormal = heightToNormalTexture(marsHeights, SIZE, 4.8);

  // 2. Dark Damp Volcanic Basalt Subsoil / Fertile Earth
  const soilHeights = generateHeightField(SIZE, (u, v) => {
    const clods = tileableFbm(u, v, 10, 4) * 0.65;
    const fine = tileableFbm(u, v, 36, 3) * 0.4;
    const crack = Math.abs(tileableFbm(u + 0.3, v + 0.7, 14, 2) - 0.5) < 0.03 ? -0.18 : 0;
    return clods + fine + crack;
  });

  const soilAlbedo = createCanvasTexture(SIZE, (ctx, s) => {
    const img = ctx.createImageData(s, s);
    for (let y = 0; y < s; y++) {
      for (let x = 0; x < s; x++) {
        const h = soilHeights[y * s + x];
        const m = tileableFbm(x / s, y / s, 12, 3);
        const r = clamp(46 + h * 42 + (m - 0.5) * 20, 22, 104);
        const g = clamp(40 + h * 36 + (m - 0.5) * 16, 20, 90);
        const b = clamp(36 + h * 28 + (m - 0.5) * 12, 18, 78);
        const idx = (y * s + x) * 4;
        img.data[idx] = r;
        img.data[idx + 1] = g;
        img.data[idx + 2] = b;
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    for (let i = 0; i < 1200; i++) {
      const px = rand() * s;
      const py = rand() * s;
      ctx.fillStyle = rand() > 0.45 ? 'rgba(24,20,18,0.34)' : 'rgba(98,84,72,0.24)';
      ctx.beginPath();
      ctx.arc(px, py, 0.8 + rand() * 2.1, 0, Math.PI * 2);
      ctx.fill();
    }
  }, true);
  const soilNormal = heightToNormalTexture(soilHeights, SIZE, 4.2);

  // 3. Natural Multi-tone Alpine Moss, Tundra & Meadow Grass
  const grassHeights = generateHeightField(SIZE, (u, v) => {
    return tileableFbm(u, v, 10, 4) * 0.55 + tileableFbm(u, v, 32, 3) * 0.45;
  });

  const grassAlbedo = createCanvasTexture(SIZE, (ctx, s) => {
    const img = ctx.createImageData(s, s);
    for (let y = 0; y < s; y++) {
      for (let x = 0; x < s; x++) {
        const h = grassHeights[y * s + x];
        const patch = tileableFbm(x / s, y / s, 5, 3);
        const r = clamp(50 + patch * 44 + (h - 0.5) * 34, 30, 126);
        const g = clamp(88 + patch * 54 + (h - 0.5) * 38, 56, 162);
        const b = clamp(38 + patch * 20 + (h - 0.5) * 18, 22, 80);
        const idx = (y * s + x) * 4;
        img.data[idx] = r;
        img.data[idx + 1] = g;
        img.data[idx + 2] = b;
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    for (let i = 0; i < 4200; i++) {
      const px = rand() * s;
      const py = rand() * s;
      const len = 2.5 + rand() * 6.5;
      const ang = rand() * Math.PI * 2;
      ctx.strokeStyle = rand() > 0.38
        ? `rgba(${64 + Math.floor(rand() * 38)}, ${114 + Math.floor(rand() * 48)}, ${42 + Math.floor(rand() * 24)}, 0.42)`
        : `rgba(128, 146, 68, 0.30)`;
      ctx.lineWidth = 0.8 + rand() * 0.9;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + Math.cos(ang) * len, py + Math.sin(ang) * len);
      ctx.stroke();
    }
  }, true);
  const grassNormal = heightToNormalTexture(grassHeights, SIZE, 3.6);

  // 4. Stratified Jezero/Gale Sandstone-Basalt Cliff Rock
  const rockHeights = generateHeightField(SIZE, (u, v) => {
    const warp = tileableFbm(u, v, 6, 3) * 1.5;
    const strata = Math.sin((v * 14 + warp) * Math.PI * 2) * 0.45 + 0.5;
    const crags = tileableFbm(u, v, 14, 4) * 0.45;
    const crack = Math.abs(Math.sin((u * 6 + v * 2 + warp * 0.5) * Math.PI)) < 0.08 ? -0.22 : 0;
    return strata + crags + crack;
  });

  const rockAlbedo = createCanvasTexture(SIZE, (ctx, s) => {
    const img = ctx.createImageData(s, s);
    for (let y = 0; y < s; y++) {
      const v = y / s;
      const band = Math.sin(v * Math.PI * 16) * 0.5 + 0.5;
      for (let x = 0; x < s; x++) {
        const h = rockHeights[y * s + x];
        const n = tileableFbm(x / s, v, 8, 3);
        const mix = h * 0.65 + band * 0.2 + n * 0.15;
        const r = clamp(82 + mix * 74 + (n - 0.5) * 32, 46, 192);
        const g = clamp(48 + mix * 44 + (n - 0.5) * 20, 28, 124);
        const b = clamp(36 + mix * 28 + (n - 0.5) * 16, 22, 92);
        const idx = (y * s + x) * 4;
        img.data[idx] = r;
        img.data[idx + 1] = g;
        img.data[idx + 2] = b;
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, true);
  const rockNormal = heightToNormalTexture(rockHeights, SIZE, 5.2);

  // 5. Aerospace Riveted Metal Panel Texture (256x256)
  const MP_SIZE = 256;
  const mpHeights = generateHeightField(MP_SIZE, (u, v) => {
    const gx = (u * 2) % 1;
    const gy = (v * 2) % 1;
    const seam = gx < 0.03 || gx > 0.97 || gy < 0.03 || gy > 0.97 ? -0.45 : 0;
    const brush = tileableFbm(u, v * 0.25, 16, 2) * 0.12;
    return 0.5 + seam + brush;
  });

  const metalPanelAlbedo = createCanvasTexture(MP_SIZE, (ctx, s) => {
    ctx.fillStyle = '#d4dbe2';
    ctx.fillRect(0, 0, s, s);
    // Brushed metallic micro variation
    for (let y = 0; y < s; y += 2) {
      const v = 205 + Math.floor((rand() - 0.5) * 18);
      ctx.fillStyle = `rgba(${v},${v + 4},${v + 8},0.22)`;
      ctx.fillRect(0, y, s, 2);
    }
    // Panel seams
    ctx.strokeStyle = 'rgba(42, 50, 62, 0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, s / 2 - 4, s / 2 - 4);
    ctx.strokeRect(s / 2 + 2, 2, s / 2 - 4, s / 2 - 4);
    ctx.strokeRect(2, s / 2 + 2, s / 2 - 4, s / 2 - 4);
    ctx.strokeRect(s / 2 + 2, s / 2 + 2, s / 2 - 4, s / 2 - 4);

    // Subtle rivets & grime corners
    ctx.fillStyle = 'rgba(55, 64, 78, 0.65)';
    [0, s / 2].forEach((ox) => {
      [0, s / 2].forEach((oy) => {
        for (let r = 14; r < s / 2 - 8; r += 26) {
          ctx.beginPath(); ctx.arc(ox + r, oy + 11, 2.2, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(ox + r, oy + s / 2 - 11, 2.2, 0, Math.PI * 2); ctx.fill();
        }
      });
    });
    // Subtle Martian dust weathering along lower seams
    const grad = ctx.createLinearGradient(0, s * 0.65, 0, s);
    grad.addColorStop(0, 'rgba(176, 98, 60, 0)');
    grad.addColorStop(1, 'rgba(176, 98, 60, 0.16)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, s * 0.65, s, s * 0.35);
  }, true);
  const metalPanelNormal = heightToNormalTexture(mpHeights, MP_SIZE, 3.0);

  // 6. Crisp Photovoltaic Solar Panel Texture
  const solarTex = createCanvasTexture(256, (ctx, s) => {
    ctx.fillStyle = '#0c1a33';
    ctx.fillRect(0, 0, s, s);
    const cols = 4;
    const rows = 8;
    const cw = s / cols;
    const rh = s / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? '#142f59' : '#0f2547';
        ctx.fillRect(c * cw + 2, r * rh + 2, cw - 4, rh - 4);
        ctx.fillStyle = 'rgba(185,215,250,0.26)';
        ctx.fillRect(c * cw + cw * 0.33, r * rh + 2, 1.5, rh - 4);
        ctx.fillRect(c * cw + cw * 0.66, r * rh + 2, 1.5, rh - 4);
      }
    }
    ctx.strokeStyle = '#a8bed4';
    ctx.lineWidth = 4;
    ctx.strokeRect(0, 0, s, s);
  }, true);

  // 7. Smooth Volumetric Soft Glow / Cloud Sprite (eliminates harsh square pixels!)
  const softParticleTex = createCanvasTexture(128, (ctx, s) => {
    const grad = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    grad.addColorStop(0.0, 'rgba(255,255,255,1.0)');
    grad.addColorStop(0.28, 'rgba(255,255,255,0.72)');
    grad.addColorStop(0.62, 'rgba(255,255,255,0.22)');
    grad.addColorStop(1.0, 'rgba(255,255,255,0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);
  }, true, false);

  return {
    marsAlbedo,
    marsNormal,
    soilAlbedo,
    soilNormal,
    grassAlbedo,
    grassNormal,
    rockAlbedo,
    rockNormal,
    metalPanelAlbedo,
    metalPanelNormal,
    solarTex,
    softParticleTex,
  };
}
