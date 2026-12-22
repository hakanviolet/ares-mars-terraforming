import * as THREE from 'three';
import { WORLD_CONSTANTS } from '../config/gameData.js';
import { getTerrainHeight, getTerrainNormal } from './terrain.js';
import { mulberry32, clamp } from './noise.js';

const { PLAYABLE_RADIUS } = WORLD_CONSTANTS;

function createCrossedGrassGeometry() {
  const pos = [];
  const norm = [];
  // 3 crossed arched triangular grass blades
  for (let b = 0; b < 3; b++) {
    const a = (b / 3) * Math.PI;
    const dx = Math.cos(a);
    const dz = Math.sin(a);
    const w = 0.16;
    const h = 0.65 + (b % 2) * 0.14;
    const sway = 0.12;
    pos.push(
      -dx * w, 0, -dz * w,
      dx * w, 0, dz * w,
      dz * sway, h, -dx * sway
    );
    norm.push(0, 1, 0, 0, 1, 0, 0, 1, 0);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
  return geo;
}

export class MarsVegetation {
  constructor(scene, terrain) {
    this.scene = scene;
    this.terrain = terrain;
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.dummy = new THREE.Object3D();
    this.cursor = 0;

    this._initGrass();
    this._initShrubs();
    this._initWildflowers();
    this._initTrees();
  }

  _buildCandidateList(count, seed, minSpacingFromBase = 14, maxSlope = 0.36) {
    const rand = mulberry32(seed);
    const list = [];
    const norm = new THREE.Vector3();
    let tries = 0;
    while (list.length < count && tries < count * 5) {
      tries++;
      const angle = rand() * Math.PI * 2;
      const dist = minSpacingFromBase + Math.pow(rand(), 0.65) * (PLAYABLE_RADIUS - minSpacingFromBase - 3);
      const x = Math.cos(angle) * dist;
      const z = Math.sin(angle) * dist;
      if (Math.hypot(x, z + 6) < 11) continue;
      if (x > 6 && x < 18 && z > -16 && z < 12) continue;
      if (Math.hypot(x + 10, z + 9) < 8.5) continue;

      getTerrainNormal(x, z, norm);
      if (1.0 - norm.y > maxSlope) continue;

      list.push({
        x,
        y: getTerrainHeight(x, z),
        z,
        rotY: rand() * Math.PI * 2,
        targetScale: 0.75 + rand() * 0.65,
        curScale: 0,
        swayOffset: rand() * Math.PI * 2,
      });
    }
    return list;
  }

  _initGrass() {
    this.grassList = this._buildCandidateList(1500, 12004, 12, 0.38);
    const g = createCrossedGrassGeometry();
    const mat = new THREE.MeshStandardMaterial({
      color: '#5c8f43',
      roughness: 0.88,
      side: THREE.DoubleSide,
    });
    this.grassMesh = new THREE.InstancedMesh(g, mat, this.grassList.length);
    this.grassMesh.receiveShadow = true;
    this.grassMesh.frustumCulled = false;

    const c = new THREE.Color();
    for (let i = 0; i < this.grassList.length; i++) {
      this.dummy.position.set(this.grassList[i].x, this.grassList[i].y, this.grassList[i].z);
      this.dummy.scale.set(0, 0, 0);
      this.dummy.updateMatrix();
      this.grassMesh.setMatrixAt(i, this.dummy.matrix);
      const t = (i * 0.618033) % 1;
      c.setHSL(0.24 + (t - 0.5) * 0.08, 0.36 + (t - 0.5) * 0.14, 0.34 + t * 0.15);
      this.grassMesh.setColorAt(i, c);
    }
    this.grassMesh.instanceMatrix.needsUpdate = true;
    if (this.grassMesh.instanceColor) this.grassMesh.instanceColor.needsUpdate = true;
    this.group.add(this.grassMesh);
  }

  _initShrubs() {
    this.shrubList = this._buildCandidateList(360, 22019, 15, 0.34);
    const g = new THREE.DodecahedronGeometry(0.56, 1);
    g.scale(1.22, 0.78, 1.08);
    g.translate(0, 0.34, 0);
    const mat = new THREE.MeshStandardMaterial({ color: '#426e34', roughness: 0.9 });
    this.shrubMesh = new THREE.InstancedMesh(g, mat, this.shrubList.length);
    this.shrubMesh.castShadow = true;
    this.shrubMesh.receiveShadow = true;
    this.shrubMesh.frustumCulled = false;

    const c = new THREE.Color();
    for (let i = 0; i < this.shrubList.length; i++) {
      this.dummy.position.set(this.shrubList[i].x, this.shrubList[i].y, this.shrubList[i].z);
      this.dummy.scale.set(0, 0, 0);
      this.dummy.updateMatrix();
      this.shrubMesh.setMatrixAt(i, this.dummy.matrix);
      const t = (i * 0.3819) % 1;
      c.setHSL(0.26 + (t - 0.5) * 0.06, 0.34, 0.27 + t * 0.14);
      this.shrubMesh.setColorAt(i, c);
    }
    this.shrubMesh.instanceMatrix.needsUpdate = true;
    if (this.shrubMesh.instanceColor) this.shrubMesh.instanceColor.needsUpdate = true;
    this.group.add(this.shrubMesh);
  }

  _initWildflowers() {
    this.flowerList = this._buildCandidateList(420, 44123, 14, 0.36);
    const g = new THREE.OctahedronGeometry(0.22, 0);
    g.scale(1.15, 0.55, 1.15);
    g.translate(0, 0.44, 0);
    const mat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.65 });
    this.flowerMesh = new THREE.InstancedMesh(g, mat, this.flowerList.length);
    this.flowerMesh.frustumCulled = false;

    const palette = ['#f7d265', '#e8eef5', '#87b8f5', '#f29e6d', '#e5c8f0'];
    const c = new THREE.Color();
    for (let i = 0; i < this.flowerList.length; i++) {
      this.dummy.position.set(this.flowerList[i].x, this.flowerList[i].y, this.flowerList[i].z);
      this.dummy.scale.set(0, 0, 0);
      this.dummy.updateMatrix();
      this.flowerMesh.setMatrixAt(i, this.dummy.matrix);
      c.set(palette[i % palette.length]);
      this.flowerMesh.setColorAt(i, c);
    }
    this.flowerMesh.instanceMatrix.needsUpdate = true;
    if (this.flowerMesh.instanceColor) this.flowerMesh.instanceColor.needsUpdate = true;
    this.group.add(this.flowerMesh);
  }

  _initTrees() {
    this.treeList = this._buildCandidateList(240, 33091, 20, 0.28);
    const trunkGeo = new THREE.CylinderGeometry(0.14, 0.24, 2.2, 6);
    trunkGeo.translate(0, 1.05, 0);
    const trunkMat = new THREE.MeshStandardMaterial({ color: '#5c4230', roughness: 0.95 });

    const crownLowerGeo = new THREE.ConeGeometry(1.48, 3.0, 7);
    crownLowerGeo.translate(0, 2.95, 0);
    const crownUpperGeo = new THREE.ConeGeometry(1.06, 2.5, 7);
    crownUpperGeo.translate(0, 4.45, 0);
    const crownMat = new THREE.MeshStandardMaterial({ color: '#2b5930', roughness: 0.88 });

    const n = this.treeList.length;
    this.trunkMesh = new THREE.InstancedMesh(trunkGeo, trunkMat, n);
    this.crownLowerMesh = new THREE.InstancedMesh(crownLowerGeo, crownMat, n);
    this.crownUpperMesh = new THREE.InstancedMesh(crownUpperGeo, crownMat, n);
    [this.trunkMesh, this.crownLowerMesh, this.crownUpperMesh].forEach((m) => {
      m.castShadow = true;
      m.receiveShadow = true;
      m.frustumCulled = false;
    });

    const c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      this.dummy.position.set(this.treeList[i].x, this.treeList[i].y, this.treeList[i].z);
      this.dummy.scale.set(0, 0, 0);
      this.dummy.updateMatrix();
      this.trunkMesh.setMatrixAt(i, this.dummy.matrix);
      this.crownLowerMesh.setMatrixAt(i, this.dummy.matrix);
      this.crownUpperMesh.setMatrixAt(i, this.dummy.matrix);
      const t = (i * 0.713) % 1;
      c.setHSL(0.28 + (t - 0.5) * 0.08, 0.36, 0.23 + t * 0.14);
      this.crownLowerMesh.setColorAt(i, c);
      this.crownUpperMesh.setColorAt(i, c.clone().offsetHSL(0, 0.04, 0.06));
    }
    this.trunkMesh.instanceMatrix.needsUpdate = true;
    this.crownLowerMesh.instanceMatrix.needsUpdate = true;
    this.crownUpperMesh.instanceMatrix.needsUpdate = true;
    if (this.crownLowerMesh.instanceColor) this.crownLowerMesh.instanceColor.needsUpdate = true;
    if (this.crownUpperMesh.instanceColor) this.crownUpperMesh.instanceColor.needsUpdate = true;
    this.group.add(this.trunkMesh, this.crownLowerMesh, this.crownUpperMesh);
  }

  _updatePool(list, mesh, terraProgress, waterLevel, cleanThresh, vegThresh, terraThresh, batchSize, dt, extraMeshes = null, time = 0, swayAmp = 0) {
    let dirty = false;
    const start = this.cursor % list.length;
    const step = Math.min(batchSize, list.length);

    for (let k = 0; k < step; k++) {
      const i = (start + k) % list.length;
      const item = list[i];
      const dry = item.y > waterLevel + 0.55;
      const m = this.terrain.sampleCleanAt(item.x, item.z);

      const canGrow = dry && m.clean >= cleanThresh && (m.veg >= vegThresh || terraProgress >= terraThresh);
      const target = canGrow
        ? item.targetScale * clamp(0.45 + Math.max(m.veg, terraProgress) * 0.65, 0.45, 1.15)
        : 0;

      if (Math.abs(target - item.curScale) > 0.008) {
        item.curScale += (target - item.curScale) * Math.min(1, dt * 6.0);
        if (item.curScale < 0.01) item.curScale = 0;
        const s = item.curScale;
        const sway = swayAmp > 0 && s > 0.1 ? Math.sin(time * 1.45 + item.swayOffset) * swayAmp : 0;
        this.dummy.position.set(item.x, item.y - 0.03, item.z);
        this.dummy.rotation.set(sway, item.rotY, sway * 0.6);
        this.dummy.scale.set(s, s, s);
        this.dummy.updateMatrix();
        mesh.setMatrixAt(i, this.dummy.matrix);
        if (extraMeshes) {
          for (const em of extraMeshes) em.setMatrixAt(i, this.dummy.matrix);
        }
        dirty = true;
      }
    }

    if (dirty) {
      mesh.instanceMatrix.needsUpdate = true;
      if (extraMeshes) {
        for (const em of extraMeshes) em.instanceMatrix.needsUpdate = true;
      }
    }
  }

  update(dt, time, terraProgress, waterLevel) {
    this._updatePool(this.grassList, this.grassMesh, terraProgress, waterLevel, 0.40, 0.15, 0.15, 220, dt, null, time, 0.06);
    this._updatePool(this.shrubList, this.shrubMesh, terraProgress, waterLevel, 0.50, 0.32, 0.30, 90, dt, null, time, 0.02);
    this._updatePool(this.flowerList, this.flowerMesh, terraProgress, waterLevel, 0.52, 0.42, 0.44, 100, dt, null, time, 0.04);
    this._updatePool(this.treeList, this.trunkMesh, terraProgress, waterLevel, 0.54, 0.48, 0.48, 60, dt, [this.crownLowerMesh, this.crownUpperMesh], time, 0.015);
    this.cursor += 90;
  }

  forceSyncAll(terraProgress, waterLevel) {
    this._updatePool(this.grassList, this.grassMesh, terraProgress, waterLevel, 0.40, 0.15, 0.15, this.grassList.length, 1.0);
    this._updatePool(this.shrubList, this.shrubMesh, terraProgress, waterLevel, 0.50, 0.32, 0.30, this.shrubList.length, 1.0);
    this._updatePool(this.flowerList, this.flowerMesh, terraProgress, waterLevel, 0.52, 0.42, 0.44, this.flowerList.length, 1.0);
    this._updatePool(this.treeList, this.trunkMesh, terraProgress, waterLevel, 0.54, 0.48, 0.48, this.treeList.length, 1.0, [this.crownLowerMesh, this.crownUpperMesh]);
  }
}
