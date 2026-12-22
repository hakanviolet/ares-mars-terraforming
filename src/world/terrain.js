import * as THREE from 'three';
import { WORLD_CONSTANTS, SECTORS } from '../config/gameData.js';
import { fbm2D, ridgedFbm2D, smoothstep, clamp } from './noise.js';

const { TERRAIN_SIZE, PLAYABLE_RADIUS, MASK_RES, MESH_SEGMENTS, BASE_Y } = WORLD_CONSTANTS;
const HALF_SIZE = TERRAIN_SIZE * 0.5;

const CRATERS = [
  { x: 44, z: 38, r: 28, depth: 6.2, rim: 2.8 },     // Belva Crater
  { x: -14, z: 68, r: 34, depth: 6.8, rim: 3.1 },    // Hellas Basin
  { x: 66, z: -22, r: 16, depth: 2.8, rim: 1.4 },    // Syrtis crater
  { x: -42, z: -48, r: 14, depth: 3.0, rim: 1.3 },   // Small NW crater
  { x: 26, z: -56, r: 11, depth: 2.2, rim: 0.9 },    // Small NE crater
];

export function getTerrainHeight(x, z) {
  const dist = Math.hypot(x, z);

  // Undulating Mars base plains + sculpted wind-carved sand dunes
  let h = fbm2D(x * 0.017 + 3.1, z * 0.017 - 1.7, 4) * 5.2 - 0.8;
  h += fbm2D(x * 0.052, z * 0.052 + 7.2, 3) * 0.95;

  // Macro wind-carved Martian dune ridges
  const dunePhase = x * 0.11 + z * 0.045 + fbm2D(x * 0.03, z * 0.03, 2) * 3.0;
  const duneRidge = Math.pow(Math.sin(dunePhase) * 0.5 + 0.5, 1.8) * 0.65;
  h += duneRidge * smoothstep(14, 28, dist);

  // Craters (bowled depressed floor + raised ejecta rim)
  for (let i = 0; i < CRATERS.length; i++) {
    const c = CRATERS[i];
    const d = Math.hypot(x - c.x, z - c.z);
    const t = d / c.r;
    if (t < 1.6) {
      if (t < 1.0) {
        const bowl = Math.pow(t, 2.25) - 1.0;
        const rimProfile = smoothstep(0.62, 1.0, t) * c.rim;
        h += bowl * c.depth + rimProfile;
      } else {
        const falloff = 1.0 - smoothstep(1.0, 1.6, t);
        h += falloff * c.rim;
      }
    }
  }

  // Winding Neretva Valley river delta channel toward North (0, -65)
  const channelCenter = Math.sin(z * 0.065) * 10.0;
  const channelDist = Math.abs(x - channelCenter);
  const channelZMask = smoothstep(-22, -44, z) * (1.0 - smoothstep(-94, -108, z));
  const channelProfile = 1.0 - smoothstep(5.5, 22.0, channelDist);
  h -= channelProfile * channelZMask * 4.8;

  // Buzul Sirti (West icy highland ridge)
  const polarDist = Math.hypot((x + 68) * 0.9, (z + 8) * 0.68);
  const polarMask = 1.0 - smoothstep(16, 44, polarDist);
  h += polarMask * (6.0 + ridgedFbm2D(x * 0.04, z * 0.04, 3) * 3.4);

  // Tightened central Base plateau (r < 14 flat at BASE_Y, smoothly blended to r = 24)
  // so sculpted dunes and ridges start right outside the Jezero Base deck!
  if (dist < 24) {
    const flatten = 1.0 - smoothstep(14, 24, dist);
    h = h * (1.0 - flatten) + BASE_Y * flatten;
  }

  // Monumental Jezero Crater rim walls & distant canyon mesas beyond playable radius
  if (dist > PLAYABLE_RADIUS - 6) {
    const wallT = smoothstep(PLAYABLE_RADIUS - 6, HALF_SIZE - 2, dist);
    const ridge = ridgedFbm2D(x * 0.024 + 1.2, z * 0.024 - 0.8, 4);
    const mesa = Math.min(1.0, wallT * 1.4);
    h += wallT * wallT * (22.0 + ridge * 24.0) + mesa * 2.5;
  }

  return h;
}

export function getTerrainNormal(x, z, target = new THREE.Vector3()) {
  const eps = 0.45;
  const hL = getTerrainHeight(x - eps, z);
  const hR = getTerrainHeight(x + eps, z);
  const hD = getTerrainHeight(x, z - eps);
  const hU = getTerrainHeight(x, z + eps);
  return target.set(hL - hR, 2 * eps, hD - hU).normalize();
}

export function getSectorAt(x, z) {
  const dist = Math.hypot(x, z);
  if (dist < 34) return 'jezero';
  if (z < -28 && Math.abs(x) < 42) return 'neretva';
  if (x < -30 && z < 36) return 'polar';
  if (x > 22 && z > 8) return 'belva';
  if (x > 24 && z <= 8) return 'syrtis';
  return 'hellas';
}

export function getSectorMeta(sectorId) {
  return SECTORS.find((s) => s.id === sectorId) || SECTORS[0];
}

export class MarsTerrain {
  constructor(textures) {
    this.textures = textures;
    this.size = TERRAIN_SIZE;
    this.maskRes = MASK_RES;

    this.maskData = new Uint8Array(MASK_RES * MASK_RES * 4);
    this.maskTexture = new THREE.DataTexture(
      this.maskData,
      MASK_RES,
      MASK_RES,
      THREE.RGBAFormat,
      THREE.UnsignedByteType
    );
    this.maskTexture.magFilter = THREE.LinearFilter;
    this.maskTexture.minFilter = THREE.LinearFilter;
    this.maskTexture.wrapS = THREE.ClampToEdgeWrapping;
    this.maskTexture.wrapT = THREE.ClampToEdgeWrapping;
    this.maskTexture.generateMipmaps = false;

    this.playableCells = new Uint8Array(MASK_RES * MASK_RES);
    this.maskHeights = new Float32Array(MASK_RES * MASK_RES);
    this.cellSector = new Uint8Array(MASK_RES * MASK_RES);
    this.sectorTotals = new Float64Array(SECTORS.length);
    this.sectorCleaned = new Float64Array(SECTORS.length);
    this.totalPlayable = 0;
    this.totalCleaned = 0;

    this.gridDim = 16;
    this.coarseDirty = new Float32Array(this.gridDim * this.gridDim);
    this.coarseTotal = new Float32Array(this.gridDim * this.gridDim);
    this.bioRow = 0;

    this.uniforms = {
      uMaskTex: { value: this.maskTexture },
      uMaskStep: { value: 1.0 / MASK_RES },
      uMarsTex: { value: textures.marsAlbedo },
      uMarsNormal: { value: textures.marsNormal },
      uSoilTex: { value: textures.soilAlbedo },
      uSoilNormal: { value: textures.soilNormal },
      uGrassTex: { value: textures.grassAlbedo },
      uGrassNormal: { value: textures.grassNormal },
      uRockTex: { value: textures.rockAlbedo },
      uRockNormal: { value: textures.rockNormal },
      uTerrainSize: { value: TERRAIN_SIZE },
      uTerraProgress: { value: 0.0 },
      uWaterLevel: { value: WORLD_CONSTANTS.WATER_MIN_LEVEL },
      uTempNorm: { value: 0.0 },
      uBrushPos: { value: new THREE.Vector3(0, 2, 0) },
      uBrushRadius: { value: 1.85 },
      uBrushActive: { value: 0.0 },
      uBrushColor: { value: new THREE.Color('#ff9d5c') },
      uScanOrigin: { value: new THREE.Vector3(0, 2, 0) },
      uScanRadius: { value: 0.0 },
      uScanAlpha: { value: 0.0 },
      uTime: { value: 0.0 },
    };

    this._initMaskAndStats();
    this.mesh = this._buildMesh();
  }

  _initMaskAndStats() {
    const res = MASK_RES;
    const cellSize = TERRAIN_SIZE / res;
    const normTmp = new THREE.Vector3();
    const sectorIndexMap = {};
    SECTORS.forEach((s, idx) => { sectorIndexMap[s.id] = idx; });

    for (let zIdx = 0; zIdx < res; zIdx++) {
      const wz = -HALF_SIZE + (zIdx + 0.5) * cellSize;
      const gz = Math.floor((zIdx / res) * this.gridDim);
      for (let xIdx = 0; xIdx < res; xIdx++) {
        const wx = -HALF_SIZE + (xIdx + 0.5) * cellSize;
        const gx = Math.floor((xIdx / res) * this.gridDim);
        const pIdx = zIdx * res + xIdx;
        const dIdx = pIdx * 4;

        const dist = Math.hypot(wx, wz);
        this.maskHeights[pIdx] = getTerrainHeight(wx, wz);
        getTerrainNormal(wx, wz, normTmp);
        const slope = 1.0 - normTmp.y;

        const sId = getSectorAt(wx, wz);
        const sIdx = sectorIndexMap[sId];
        this.cellSector[pIdx] = sIdx;

        const inHab = Math.hypot(wx + 10, wz + 9) < 6.4;
        const inDepot = Math.hypot(wx, wz + 10) < 4.5;
        const inSolar = wx > -18.5 && wx < -9.5 && wz > 0.5 && wz < 7.5;
        const inGarage = wx > 9.0 && wx < 17.0 && wz > -9.0 && wz < -1.0;
        const inRocket = Math.hypot(wx - 10.5, wz + 13.5) < 4.2;
        const isBasePreClean = inDepot;
        const isExcluded = inHab || inSolar || inGarage || inRocket;

        const playable = dist <= PLAYABLE_RADIUS && slope < 0.44 && !isExcluded ? 1 : 0;
        this.playableCells[pIdx] = playable;

        const initClean = isBasePreClean ? 255 : 0;
        this.maskData[dIdx] = initClean;
        this.maskData[dIdx + 1] = 0;
        this.maskData[dIdx + 2] = 0;
        this.maskData[dIdx + 3] = 255;

        if (playable) {
          this.sectorTotals[sIdx] += 1;
          this.totalPlayable += 1;
          const cleanFrac = initClean / 255;
          this.sectorCleaned[sIdx] += cleanFrac;
          this.totalCleaned += cleanFrac;
          const cIdx = gz * this.gridDim + gx;
          this.coarseTotal[cIdx] += 1;
          this.coarseDirty[cIdx] += (1 - cleanFrac);
        }
      }
    }
    this.maskTexture.needsUpdate = true;
  }

  _buildMesh() {
    const geom = new THREE.PlaneGeometry(TERRAIN_SIZE, TERRAIN_SIZE, MESH_SEGMENTS, MESH_SEGMENTS);
    geom.rotateX(-Math.PI / 2);

    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      pos.setY(i, getTerrainHeight(x, z));
    }
    geom.computeVertexNormals();

    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.90,
      metalness: 0.04,
    });

    mat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, this.uniforms);

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
           varying vec3 vWorldPos;
           varying vec3 vWorldNormal;`
        )
        .replace(
          '#include <project_vertex>',
          `#include <project_vertex>
           vec4 customWp = modelMatrix * vec4(transformed, 1.0);
           vWorldPos = customWp.xyz;
           vWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
           uniform sampler2D uMaskTex;
           uniform float uMaskStep;
           uniform sampler2D uMarsTex;
           uniform sampler2D uMarsNormal;
           uniform sampler2D uSoilTex;
           uniform sampler2D uSoilNormal;
           uniform sampler2D uGrassTex;
           uniform sampler2D uGrassNormal;
           uniform sampler2D uRockTex;
           uniform sampler2D uRockNormal;
           uniform float uTerrainSize;
           uniform float uTerraProgress;
           uniform float uWaterLevel;
           uniform float uTempNorm;
           uniform vec3 uBrushPos;
           uniform float uBrushRadius;
           uniform float uBrushActive;
           uniform vec3 uBrushColor;
           uniform vec3 uScanOrigin;
           uniform float uScanRadius;
           uniform float uScanAlpha;
           uniform float uTime;
           varying vec3 vWorldPos;
           varying vec3 vWorldNormal;`
        )
        .replace(
          '#include <map_fragment>',
          `#include <map_fragment>
           vec2 mUv = (vWorldPos.xz / uTerrainSize) + 0.5;
           vec4 mask = texture2D(uMaskTex, clamp(mUv, 0.002, 0.998));
           float clean = mask.r;
           float veg = mask.g;

           vec2 uvA = vWorldPos.xz * 0.092;
           vec2 uvB = vWorldPos.xz * 0.025 + vec2(0.37, 0.61);

           vec3 marsCol = mix(texture2D(uMarsTex, uvA).rgb, texture2D(uMarsTex, uvB).rgb, 0.34);
           float macroVar = sin(vWorldPos.x * 0.032) * cos(vWorldPos.z * 0.028) * 0.12;
           marsCol *= (1.0 + macroVar);

           vec3 soilCol = mix(texture2D(uSoilTex, uvA * 1.15).rgb, texture2D(uSoilTex, uvB).rgb, 0.34);
           vec3 grassCol = mix(texture2D(uGrassTex, uvA * 1.35).rgb, texture2D(uGrassTex, uvB * 1.18).rgb, 0.42);
           grassCol = mix(grassCol * vec3(0.84, 0.90, 0.72), grassCol * vec3(0.95, 1.06, 0.88), uTerraProgress);

           vec2 rockUv = vec2((vWorldPos.x + vWorldPos.z) * 0.045, vWorldPos.y * 0.16);
           vec3 rockCol = texture2D(uRockTex, rockUv).rgb;

           float bioMask = clean * smoothstep(0.05, 0.85, max(veg, uTerraProgress * 0.88));
           float aboveWater = smoothstep(uWaterLevel - 0.15, uWaterLevel + 0.65, vWorldPos.y);
           bioMask *= aboveWater;

           // Subtle physical dust-rim highlight & crevice shadow right at the clean/dirty edge!
           float cL = texture2D(uMaskTex, clamp(mUv - vec2(uMaskStep, 0.0), 0.002, 0.998)).r;
           float cR = texture2D(uMaskTex, clamp(mUv + vec2(uMaskStep, 0.0), 0.002, 0.998)).r;
           float cD = texture2D(uMaskTex, clamp(mUv - vec2(0.0, uMaskStep), 0.002, 0.998)).r;
           float cU = texture2D(uMaskTex, clamp(mUv + vec2(0.0, uMaskStep), 0.002, 0.998)).r;
           float edgeGrad = length(vec2(cR - cL, cU - cD));

           vec3 groundCol = mix(marsCol, soilCol, smoothstep(0.08, 0.72, clean));
           // Crevice darkening inside newly carved dust edges
           groundCol *= (1.0 - smoothstep(0.10, 0.55, edgeGrad) * 0.28);

           float cyano = clean * smoothstep(0.3, 0.9, clean) * (1.0 - bioMask) * aboveWater * (0.30 + uTerraProgress * 0.35);
           groundCol = mix(groundCol, vec3(0.18, 0.29, 0.17), cyano);
           groundCol = mix(groundCol, grassCol, bioMask * 0.94);

           // Cavity AO darkening deep in crater bowls & canyon troughs
           float basinAO = smoothstep(-5.8, 2.2, vWorldPos.y);
           groundCol *= (0.76 + 0.24 * basinAO);

           // Wet shoreline darkening & muddy seabed
           float wetBand = 1.0 - smoothstep(uWaterLevel - 0.2, uWaterLevel + 0.95, vWorldPos.y);
           vec3 wetSand = mix(vec3(0.24, 0.19, 0.15), vec3(0.14, 0.12, 0.10), uTerraProgress);
           groundCol = mix(groundCol, mix(groundCol * 0.48, wetSand, 0.48), wetBand * smoothstep(-3.0, 1.0, uWaterLevel + 5.0));

           // Polar ridge frost/ice on Buzul Sirti when cold
           float polarRegion = (1.0 - smoothstep(14.0, 42.0, length(vec2(vWorldPos.x + 68.0, vWorldPos.z + 8.0))));
           float iceAmt = polarRegion * smoothstep(3.8, 7.6, vWorldPos.y) * (1.0 - smoothstep(0.32, 0.68, uTempNorm)) * (1.0 - clean * 0.4);
           groundCol = mix(groundCol, vec3(0.84, 0.90, 0.96), clamp(iceAmt, 0.0, 0.78));

           // Slope-based stratified canyon rock cliffs
           float slope = 1.0 - clamp(vWorldNormal.y, 0.0, 1.0);
           float cliffBlend = smoothstep(0.18, 0.44, slope);
           vec3 rockGreened = mix(rockCol, rockCol * vec3(0.75, 0.80, 0.74), uTerraProgress * 0.55);
           groundCol = mix(groundCol, rockGreened, cliffBlend);

           // Playable basin subtle boundary contour marker
           float radDist = length(vWorldPos.xz);
           float boundLine = smoothstep(106.5, 107.5, radDist) * (1.0 - smoothstep(107.5, 109.0, radDist));
           groundCol = mix(groundCol, vec3(0.85, 0.52, 0.32), boundLine * 0.36);

           // Base Deposit Pad integrated glowing ring
           float padD = length(vWorldPos.xz - vec2(0.0, -4.0));
           if (padD < 6.2) {
             float padRing = smoothstep(5.25, 5.5, padD) * (1.0 - smoothstep(5.75, 6.0, padD));
             float padInner = smoothstep(3.5, 3.65, padD) * (1.0 - smoothstep(3.8, 3.95, padD));
             float padPulse = 0.55 + 0.45 * sin(uTime * 3.0);
             groundCol = mix(groundCol, vec3(0.24, 0.88, 0.72), (padRing + padInner * 0.5) * padPulse * 0.8);
           }

           // Scanner pulse wave highlights remaining uncleaned playable ground
           if (uScanAlpha > 0.01) {
             float sd = abs(length(vWorldPos.xz - uScanOrigin.xz) - uScanRadius);
             float ring = (1.0 - smoothstep(0.0, 6.0, sd)) * uScanAlpha;
             float dirtyHL = (1.0 - smoothstep(0.55, 0.9, clean)) * step(radDist, 108.0) * (1.0 - cliffBlend);
             groundCol += vec3(0.18, 0.80, 0.96) * ring * 0.55;
             groundCol += vec3(1.0, 0.60, 0.16) * dirtyHL * uScanAlpha * 0.30 * (1.0 - smoothstep(uScanRadius, uScanRadius + 16.0, length(vWorldPos.xz - uScanOrigin.xz)));
           }

           // Crisp aerospace dual-ring aiming brush reticle with rotating ticks
           if (uBrushActive > 0.5) {
             vec2 rel = vWorldPos.xz - uBrushPos.xz;
             float bd = length(rel);
             float ang = atan(rel.y, rel.x) + uTime * 1.4;
             float ticks = step(0.55, sin(ang * 8.0));
             float edgeWidth = max(0.10, uBrushRadius * 0.048);
             float outerRing = smoothstep(uBrushRadius - edgeWidth, uBrushRadius, bd) * (1.0 - smoothstep(uBrushRadius, uBrushRadius + edgeWidth, bd));
             float innerRing = smoothstep(uBrushRadius * 0.82 - 0.05, uBrushRadius * 0.82, bd) * (1.0 - smoothstep(uBrushRadius * 0.82, uBrushRadius * 0.82 + 0.05, bd)) * ticks;
             float bFill = (1.0 - smoothstep(0.0, uBrushRadius, bd)) * 0.12;
             groundCol = mix(groundCol, uBrushColor, outerRing * 0.92 + innerRing * 0.65 + bFill);
           }

           diffuseColor.rgb = groundCol;`
        )
        .replace(
          '#include <normal_fragment_maps>',
          `#include <normal_fragment_maps>
           // World-space multi-layer PBR normal mapping + physical 3D dust-edge step bevel!
           vec2 nUv = vWorldPos.xz * 0.092;
           vec2 nMaskUv = (vWorldPos.xz / uTerrainSize) + 0.5;
           vec4 nMask = texture2D(uMaskTex, clamp(nMaskUv, 0.002, 0.998));
           float nClean = nMask.r;
           float nVeg = nMask.g * smoothstep(uWaterLevel - 0.15, uWaterLevel + 0.65, vWorldPos.y);
           float nSlope = 1.0 - clamp(vWorldNormal.y, 0.0, 1.0);
           float nCliff = smoothstep(0.18, 0.44, nSlope);

           vec3 marsN = texture2D(uMarsNormal, nUv).xyz * 2.0 - 1.0;
           vec3 soilN = texture2D(uSoilNormal, nUv * 1.15).xyz * 2.0 - 1.0;
           vec3 grassN = texture2D(uGrassNormal, nUv * 1.35).xyz * 2.0 - 1.0;
           vec2 nRockUv = vec2((vWorldPos.x + vWorldPos.z) * 0.045, vWorldPos.y * 0.16);
           vec3 rockN = texture2D(uRockNormal, nRockUv).xyz * 2.0 - 1.0;

           vec3 detailN = mix(marsN, soilN, smoothstep(0.1, 0.72, nClean));
           detailN = mix(detailN, grassN, nClean * smoothstep(0.08, 0.85, max(nVeg, uTerraProgress * 0.85)) * 0.8);
           detailN = mix(detailN, rockN, nCliff);

           // Compute thick Martian dust-edge bevel gradient from mask neighbors
           float eL = texture2D(uMaskTex, clamp(nMaskUv - vec2(uMaskStep * 1.3, 0.0), 0.002, 0.998)).r;
           float eR = texture2D(uMaskTex, clamp(nMaskUv + vec2(uMaskStep * 1.3, 0.0), 0.002, 0.998)).r;
           float eD = texture2D(uMaskTex, clamp(nMaskUv - vec2(0.0, uMaskStep * 1.3), 0.002, 0.998)).r;
           float eU = texture2D(uMaskTex, clamp(nMaskUv + vec2(0.0, uMaskStep * 1.3), 0.002, 0.998)).r;

           vec3 wn = normalize(vWorldNormal);
           // Perturb world normal with tangent-like horizontal detail (strength scaled smoothly)
           float nStrength = mix(0.88, 0.65, uTerraProgress * 0.25);
           wn = normalize(wn + vec3(detailN.x * nStrength + (eR - eL) * 1.85, 0.0, detailN.y * nStrength + (eU - eD) * 1.85));
           normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);`
        )
        .replace(
          '#include <roughnessmap_fragment>',
          `#include <roughnessmap_fragment>
           float rMaskWet = texture2D(uMaskTex, clamp((vWorldPos.xz / uTerrainSize) + 0.5, 0.002, 0.998)).r;
           float rWetBand = 1.0 - smoothstep(uWaterLevel - 0.1, uWaterLevel + 0.95, vWorldPos.y);
           roughnessFactor = mix(0.92, 0.66, rMaskWet * 0.68);
           roughnessFactor = mix(roughnessFactor, 0.14, rWetBand * smoothstep(-3.0, 1.0, uWaterLevel + 5.0));`
        );
    };

    const mesh = new THREE.Mesh(geom, mat);
    mesh.receiveShadow = true;
    mesh.castShadow = false;
    mesh.name = 'mars-terrain';
    return mesh;
  }

  raymarchHeight(ray, maxDist = 24, out = new THREE.Vector3()) {
    const ox = ray.origin.x;
    const oy = ray.origin.y;
    const oz = ray.origin.z;
    const dx = ray.direction.x;
    const dy = ray.direction.y;
    const dz = ray.direction.z;

    let prevT = 0.4;
    let prevDiff = (oy + dy * prevT) - getTerrainHeight(ox + dx * prevT, oz + dz * prevT);
    const step = 0.65;

    for (let t = prevT + step; t <= maxDist; t += step) {
      const px = ox + dx * t;
      const py = oy + dy * t;
      const pz = oz + dz * t;
      const diff = py - getTerrainHeight(px, pz);
      if (diff <= 0 && prevDiff > 0) {
        let a = prevT;
        let b = t;
        for (let i = 0; i < 6; i++) {
          const mid = (a + b) * 0.5;
          const mDiff = (oy + dy * mid) - getTerrainHeight(ox + dx * mid, oz + dz * mid);
          if (mDiff > 0) a = mid;
          else b = mid;
        }
        const hitT = (a + b) * 0.5;
        return out.set(ox + dx * hitT, getTerrainHeight(ox + dx * hitT, oz + dz * hitT), oz + dz * hitT);
      }
      prevT = t;
      prevDiff = diff;
    }
    return null;
  }

  cleanCircle(worldX, worldZ, radius, power = 1.0, bioBoost = 0.0, dt = 0.016) {
    const res = MASK_RES;
    const cellSize = TERRAIN_SIZE / res;
    const cx = ((worldX + HALF_SIZE) / TERRAIN_SIZE) * res;
    const cz = ((worldZ + HALF_SIZE) / TERRAIN_SIZE) * res;
    const radPx = radius / cellSize;

    const minX = Math.max(0, Math.floor(cx - radPx - 1));
    const maxX = Math.min(res - 1, Math.ceil(cx + radPx + 1));
    const minZ = Math.max(0, Math.floor(cz - radPx - 1));
    const maxZ = Math.min(res - 1, Math.ceil(cz + radPx + 1));

    let cellsDelta = 0;
    let touched = false;
    const stepAmt = power * dt * 2.5;
    const bioStep = bioBoost * dt * 1.15;

    for (let z = minZ; z <= maxZ; z++) {
      const dz = z + 0.5 - cz;
      const gz = Math.floor((z / res) * this.gridDim);
      for (let x = minX; x <= maxX; x++) {
        const dx = x + 0.5 - cx;
        const dist = Math.hypot(dx, dz);
        if (dist > radPx) continue;

        const jitter = 0.88 + 0.24 * Math.sin(x * 1.9 + z * 2.7);
        const falloff = smoothstep(radPx, radPx * 0.22, dist) * jitter;
        const pIdx = z * res + x;
        const dIdx = pIdx * 4;

        const oldR = this.maskData[dIdx];
        const addR = Math.max(1, Math.round(stepAmt * falloff * 255));
        const newR = Math.min(255, oldR + addR);

        if (newR > oldR) {
          this.maskData[dIdx] = newR;
          touched = true;
          const deltaFrac = (newR - oldR) / 255;

          if (this.playableCells[pIdx]) {
            const sIdx = this.cellSector[pIdx];
            this.sectorCleaned[sIdx] += deltaFrac;
            this.totalCleaned += deltaFrac;
            cellsDelta += deltaFrac;
            const gx = Math.floor((x / res) * this.gridDim);
            const cIdx = gz * this.gridDim + gx;
            this.coarseDirty[cIdx] = Math.max(0, this.coarseDirty[cIdx] - deltaFrac);
          }
        }

        if (bioStep > 0.001 && this.maskData[dIdx] > 90) {
          const oldG = this.maskData[dIdx + 1];
          const newG = Math.min(255, oldG + Math.round(bioStep * falloff * 255));
          if (newG > oldG) {
            this.maskData[dIdx + 1] = newG;
            touched = true;
          }
        }
      }
    }

    if (touched) this.maskTexture.needsUpdate = true;

    return {
      kgCollected: cellsDelta * 0.68,
      cellsDelta,
      sectorId: getSectorAt(worldX, worldZ),
    };
  }

  updateBioGrowth(dt, terraProgress, waterLevel, bioDomeCount = 0) {
    const res = MASK_RES;
    const rowsPerFrame = 16;
    const startRow = this.bioRow;
    const endRow = Math.min(res, startRow + rowsPerFrame);
    this.bioRow = endRow >= res ? 0 : endRow;

    if (terraProgress < 0.08 && bioDomeCount === 0) return;

    const growthSpeed = (0.04 + terraProgress * 0.28 + bioDomeCount * 0.06) * dt * 16;
    let changed = false;

    for (let z = startRow; z < endRow; z++) {
      for (let x = 0; x < res; x++) {
        const pIdx = z * res + x;
        const dIdx = pIdx * 4;
        const clean = this.maskData[dIdx];
        if (clean < 110) continue;

        const targetG = Math.min(
          255,
          Math.round(clean * clamp((terraProgress - 0.06) * 1.45 + 0.14, 0, 1))
        );
        const curG = this.maskData[dIdx + 1];
        if (curG < targetG) {
          this.maskData[dIdx + 1] = Math.min(targetG, curG + Math.max(1, Math.round(growthSpeed * 120)));
          changed = true;
        }

        if (waterLevel > -6.0) {
          const moisture = Math.round(clamp((waterLevel + 6.0) / 5.2, 0, 1) * 255);
          if (this.maskData[dIdx + 2] < moisture) {
            this.maskData[dIdx + 2] = moisture;
            changed = true;
          }
        }
      }
    }

    if (changed) this.maskTexture.needsUpdate = true;
  }

  sampleCleanAt(x, z) {
    const res = MASK_RES;
    const ix = clamp(Math.floor(((x + HALF_SIZE) / TERRAIN_SIZE) * res), 0, res - 1);
    const iz = clamp(Math.floor(((z + HALF_SIZE) / TERRAIN_SIZE) * res), 0, res - 1);
    const idx = (iz * res + ix) * 4;
    return {
      clean: this.maskData[idx] / 255,
      veg: this.maskData[idx + 1] / 255,
      moist: this.maskData[idx + 2] / 255,
    };
  }

  findNearestDirtyPoint(fromX, fromZ, preferRandom = false) {
    const g = this.gridDim;
    const cellWorld = TERRAIN_SIZE / g;
    let bestScore = Infinity;
    let bestX = 0;
    let bestZ = 0;
    let found = false;

    for (let gz = 0; gz < g; gz++) {
      for (let gx = 0; gx < g; gx++) {
        const cIdx = gz * g + gx;
        if (this.coarseDirty[cIdx] < 3.0) continue;
        const wx = -HALF_SIZE + (gx + 0.5) * cellWorld;
        const wz = -HALF_SIZE + (gz + 0.5) * cellWorld;
        const d = Math.hypot(wx - fromX, wz - fromZ);
        const score = preferRandom ? d * (0.4 + Math.random() * 1.4) : d;
        if (score < bestScore) {
          bestScore = score;
          bestX = wx + (Math.random() - 0.5) * cellWorld * 0.65;
          bestZ = wz + (Math.random() - 0.5) * cellWorld * 0.65;
          found = true;
        }
      }
    }

    if (!found) {
      return { x: (Math.random() - 0.5) * 80, z: (Math.random() - 0.5) * 80 };
    }

    const r = Math.hypot(bestX, bestZ);
    if (r > PLAYABLE_RADIUS - 6) {
      const s = (PLAYABLE_RADIUS - 6) / r;
      bestX *= s;
      bestZ *= s;
    }
    return { x: bestX, z: bestZ };
  }

  getGlobalCleanRatio() {
    return this.totalPlayable <= 0 ? 0 : clamp(this.totalCleaned / this.totalPlayable, 0, 1);
  }

  getSectorCleanPercent(sectorId) {
    const idx = SECTORS.findIndex((s) => s.id === sectorId);
    if (idx < 0 || this.sectorTotals[idx] <= 0) return 0;
    return clamp((this.sectorCleaned[idx] / this.sectorTotals[idx]) * 100, 0, 100);
  }

  getBestSectorPercent() {
    let best = 0;
    for (let i = 0; i < SECTORS.length; i++) {
      if (this.sectorTotals[i] <= 0) continue;
      const pct = (this.sectorCleaned[i] / this.sectorTotals[i]) * 100;
      if (pct > best) best = pct;
    }
    return best;
  }

  boostCleanRegion(ratio = 0.5) {
    const res = MASK_RES;
    this.sectorCleaned.fill(0);
    this.coarseDirty.fill(0);
    this.totalCleaned = 0;

    for (let z = 0; z < res; z++) {
      const gz = Math.floor((z / res) * this.gridDim);
      for (let x = 0; x < res; x++) {
        const pIdx = z * res + x;
        const dIdx = pIdx * 4;
        if (!this.playableCells[pIdx]) continue;
        const gx = Math.floor((x / res) * this.gridDim);
        const target = Math.min(255, Math.round(clamp(ratio * 255 + Math.sin(x * 0.2) * Math.cos(z * 0.2) * 35, 0, 255)));
        if (target > this.maskData[dIdx]) {
          this.maskData[dIdx] = target;
          this.maskData[dIdx + 1] = Math.round(target * clamp(ratio * 1.25, 0, 1));
        }
        const cf = this.maskData[dIdx] / 255;
        this.sectorCleaned[this.cellSector[pIdx]] += cf;
        this.totalCleaned += cf;
        this.coarseDirty[gz * this.gridDim + gx] += (1 - cf);
      }
    }
    this.maskTexture.needsUpdate = true;
  }

  exportMaskArrays() {
    const len = MASK_RES * MASK_RES;
    const r = new Uint8Array(len);
    const g = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      r[i] = this.maskData[i * 4];
      g[i] = this.maskData[i * 4 + 1];
    }
    return { r, g };
  }

  importMaskArrays(rArr, gArr) {
    const res = MASK_RES;
    if (!rArr || rArr.length !== res * res) return;
    this.sectorCleaned.fill(0);
    this.coarseDirty.fill(0);
    this.totalCleaned = 0;

    for (let z = 0; z < res; z++) {
      const gz = Math.floor((z / res) * this.gridDim);
      for (let x = 0; x < res; x++) {
        const pIdx = z * res + x;
        const dIdx = pIdx * 4;
        const rv = rArr[pIdx];
        const gv = gArr ? gArr[pIdx] : 0;
        this.maskData[dIdx] = rv;
        this.maskData[dIdx + 1] = gv;
        this.maskData[dIdx + 3] = 255;
        if (this.playableCells[pIdx]) {
          const cf = rv / 255;
          this.sectorCleaned[this.cellSector[pIdx]] += cf;
          this.totalCleaned += cf;
          const gx = Math.floor((x / res) * this.gridDim);
          this.coarseDirty[gz * this.gridDim + gx] += (1 - cf);
        }
      }
    }
    this.maskTexture.needsUpdate = true;
  }

  resetMask() {
    this.sectorCleaned.fill(0);
    this.coarseDirty.fill(0);
    this.totalCleaned = 0;
    this.sectorTotals.fill(0);
    this.coarseTotal.fill(0);
    this.totalPlayable = 0;
    this._initMaskAndStats();
  }
}
