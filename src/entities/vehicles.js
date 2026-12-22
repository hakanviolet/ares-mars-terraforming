import * as THREE from 'three';
import { WORLD_CONSTANTS, VEHICLES } from '../config/gameData.js';
import { getTerrainHeight, getTerrainNormal } from '../world/terrain.js';
import { clamp } from '../world/noise.js';

const { PLAYABLE_RADIUS } = WORLD_CONSTANTS;

export class VehicleManager {
  constructor(scene, textures) {
    this.scene = scene;
    this.textures = textures;
    this.vehicles = new Map();
    this.normalTmp = new THREE.Vector3();
    this.upVec = new THREE.Vector3(0, 1, 0);
    this.quatAlign = new THREE.Quaternion();
    this.quatYaw = new THREE.Quaternion();

    // Soft dust wake particle pool for rovers
    this.wakeCount = 90;
    this.wPos = new Float32Array(this.wakeCount * 3);
    this.wLife = new Float32Array(this.wakeCount);
    this.wIdx = 0;
    const wGeo = new THREE.BufferGeometry();
    wGeo.setAttribute('position', new THREE.BufferAttribute(this.wPos, 3));
    this.wakePts = new THREE.Points(
      wGeo,
      new THREE.PointsMaterial({
        color: '#df8c56',
        map: textures?.softParticleTex,
        size: 1.45,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
      })
    );
    this.wakePts.frustumCulled = false;
    this.scene.add(this.wakePts);
  }

  unlockVehicle(id) {
    if (this.vehicles.has(id)) return this.vehicles.get(id);
    const meta = VEHICLES.find((v) => v.id === id);
    if (!meta) return null;

    const built = id === 'heavyCrawler' ? this._buildHeavyCrawler() : this._buildMiniRover();
    const pos = new THREE.Vector3(meta.spawnPos.x, getTerrainHeight(meta.spawnPos.x, meta.spawnPos.z), meta.spawnPos.z);
    built.group.position.copy(pos);
    this.scene.add(built.group);

    const v = {
      id,
      meta,
      group: built.group,
      wheels: built.wheels,
      brush: built.brush,
      fillBar: built.fillBar,
      fillMat: built.fillMat,
      headLight: built.headLight,
      beaconMat: built.beaconMat,
      pos,
      yaw: 0,
      speed: 0,
      cargo: 0,
    };
    this.vehicles.set(id, v);
    return v;
  }

  _buildMiniRover() {
    const g = new THREE.Group();
    const hullWhite = new THREE.MeshStandardMaterial({
      map: this.textures?.metalPanelAlbedo,
      normalMap: this.textures?.metalPanelNormal,
      color: '#e8edf2',
      roughness: 0.4,
      metalness: 0.25,
    });
    const accent = new THREE.MeshStandardMaterial({ color: '#df6c36', roughness: 0.45, metalness: 0.2 });
    const dark = new THREE.MeshStandardMaterial({ color: '#2b323b', roughness: 0.65, metalness: 0.5 });
    const tireMat = new THREE.MeshStandardMaterial({ color: '#20242a', roughness: 0.9 });

    const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.72, 3.2), hullWhite);
    chassis.position.set(0, 0.92, 0);
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    g.add(chassis);
    const nose = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.35, 1.0), accent);
    nose.position.set(0, 1.15, -1.0);
    g.add(nose);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.55, 0.75), dark);
    seat.position.set(0, 1.5, -0.2);
    g.add(seat);
    const frameTop = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.08, 1.1), dark);
    frameTop.position.set(0, 2.35, -0.1);
    g.add(frameTop);
    const beaconMat = new THREE.MeshBasicMaterial({ color: '#ffbb33' });
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), beaconMat);
    beacon.position.set(0, 2.5, -0.1);
    g.add(beacon);

    [-0.5, 0.5].forEach((ox) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.1, 6), dark);
      post.position.set(ox, 1.8, 0.35);
      g.add(post);
    });

    const hopper = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.75, 1.35), dark);
    hopper.position.set(0, 1.62, 0.9);
    hopper.castShadow = true;
    g.add(hopper);
    const fillMat = new THREE.MeshBasicMaterial({ color: '#55c78a' });
    const fillBar = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.14, 0.08), fillMat);
    fillBar.position.set(0, 1.65, 1.6);
    g.add(fillBar);

    const wheels = [];
    const wGeo = new THREE.CylinderGeometry(0.54, 0.54, 0.42, 16).rotateZ(Math.PI * 0.5);
    [[-1.25, 0.54, -1.05], [1.25, 0.54, -1.05], [-1.25, 0.54, 1.05], [1.25, 0.54, 1.05]].forEach(([wx, wy, wz]) => {
      const w = new THREE.Mesh(wGeo, tireMat);
      w.position.set(wx, wy, wz);
      w.castShadow = true;
      g.add(w);
      wheels.push(w);
    });

    const brushGroup = new THREE.Group();
    brushGroup.position.set(0, 0.34, -2.05);
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 3.6, 12).rotateZ(Math.PI * 0.5), accent);
    brushGroup.add(drum);
    brushGroup.add(new THREE.Mesh(new THREE.BoxGeometry(3.65, 0.65, 0.12), dark));
    g.add(brushGroup);

    const lampMat = new THREE.MeshBasicMaterial({ color: '#fff3c4' });
    [-0.75, 0.75].forEach((ox) => {
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.1), lampMat);
      lamp.position.set(ox, 1.15, -1.62);
      g.add(lamp);
    });

    const headLight = new THREE.PointLight('#fff0c8', 2.0, 18);
    headLight.position.set(0, 1.4, -3.5);
    g.add(headLight);

    return { group: g, wheels, brush: brushGroup, fillBar, fillMat, headLight, beaconMat };
  }

  _buildHeavyCrawler() {
    const g = new THREE.Group();
    const hull = new THREE.MeshStandardMaterial({
      map: this.textures?.metalPanelAlbedo,
      normalMap: this.textures?.metalPanelNormal,
      color: '#e6eaee',
      roughness: 0.42,
      metalness: 0.32,
    });
    const accent = new THREE.MeshStandardMaterial({ color: '#3b9cd9', roughness: 0.35, metalness: 0.4 });
    const dark = new THREE.MeshStandardMaterial({ color: '#272f38', roughness: 0.55, metalness: 0.65 });
    const glass = new THREE.MeshStandardMaterial({ color: '#ffcb73', roughness: 0.12, metalness: 0.9, transparent: true, opacity: 0.78 });
    const tireMat = new THREE.MeshStandardMaterial({ color: '#1b1f24', roughness: 0.92 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.4, 5.8), hull);
    body.position.set(0, 1.55, 0);
    body.castShadow = true;
    g.add(body);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.35, 2.2), glass);
    cab.position.set(0, 2.75, -1.45);
    g.add(cab);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.25, 2.4), accent);
    roof.position.set(0, 3.48, -1.45);
    g.add(roof);
    const beaconMat = new THREE.MeshBasicMaterial({ color: '#58e2ff' });
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), beaconMat);
    beacon.position.set(0, 3.8, -1.45);
    g.add(beacon);

    const hopper = new THREE.Mesh(new THREE.BoxGeometry(3.15, 1.65, 3.1), dark);
    hopper.position.set(0, 2.85, 1.2);
    hopper.castShadow = true;
    g.add(hopper);
    const fillMat = new THREE.MeshBasicMaterial({ color: '#55c78a' });
    const fillBar = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.22, 0.12), fillMat);
    fillBar.position.set(0, 2.85, 2.8);
    g.add(fillBar);

    const wheels = [];
    const wGeo = new THREE.CylinderGeometry(0.86, 0.86, 0.65, 18).rotateZ(Math.PI * 0.5);
    [-2.05, 2.05].forEach((wx) => {
      [-1.95, 0.0, 1.95].forEach((wz) => {
        const w = new THREE.Mesh(wGeo, tireMat);
        w.position.set(wx, 0.86, wz);
        w.castShadow = true;
        g.add(w);
        wheels.push(w);
      });
    });

    const brushGroup = new THREE.Group();
    brushGroup.position.set(0, 0.52, -3.45);
    brushGroup.add(new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.38, 0.85), accent));
    const rotor = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 7.0, 12).rotateZ(Math.PI * 0.5),
      new THREE.MeshBasicMaterial({ color: '#61f592' })
    );
    rotor.position.y = -0.22;
    brushGroup.add(rotor);
    g.add(brushGroup);

    const headLight = new THREE.PointLight('#d8f4ff', 3.0, 26);
    headLight.position.set(0, 2.5, -5.0);
    g.add(headLight);

    return { group: g, wheels, brush: brushGroup, fillBar, fillMat, headLight, beaconMat };
  }

  _emitWake(x, y, z) {
    const id = this.wIdx % this.wakeCount;
    this.wIdx++;
    this.wPos[id * 3] = x + (Math.random() - 0.5) * 2.0;
    this.wPos[id * 3 + 1] = y + 0.35 + Math.random() * 0.3;
    this.wPos[id * 3 + 2] = z + (Math.random() - 0.5) * 2.0;
    this.wLife[id] = 0.8;
  }

  getNearestVehicle(x, z, maxDist = 6.5) {
    let best = null;
    let bestD = maxDist;
    for (const v of this.vehicles.values()) {
      const d = Math.hypot(v.pos.x - x, v.pos.z - z);
      if (d < bestD) { bestD = d; best = v; }
    }
    return best;
  }

  updateActiveVehicle(dt, v, input, camera, terrain, nightFactor = 0) {
    const accel = v.id === 'heavyCrawler' ? 14 : 20;
    const maxSpd = v.meta.maxSpeed;
    const turnRate = v.id === 'heavyCrawler' ? 1.45 : 2.1;

    if (input.forward) v.speed += accel * dt;
    else if (input.backward) v.speed -= accel * 0.75 * dt;
    else v.speed *= Math.pow(0.18, dt);
    v.speed = clamp(v.speed, -maxSpd * 0.55, maxSpd);

    if (Math.abs(v.speed) > 0.25) {
      const dir = v.speed >= 0 ? 1 : -1;
      if (input.left) v.yaw += turnRate * dir * dt;
      if (input.right) v.yaw -= turnRate * dir * dt;
    }

    const fwdX = -Math.sin(v.yaw);
    const fwdZ = -Math.cos(v.yaw);
    v.pos.x += fwdX * v.speed * dt;
    v.pos.z += fwdZ * v.speed * dt;
    const dist = Math.hypot(v.pos.x, v.pos.z);
    if (dist > PLAYABLE_RADIUS - 3.0) {
      const s = (PLAYABLE_RADIUS - 3.0) / dist;
      v.pos.x *= s;
      v.pos.z *= s;
      v.speed *= 0.2;
    }

    v.pos.y = getTerrainHeight(v.pos.x, v.pos.z);
    this._applyPose(v);

    for (const w of v.wheels) w.rotation.x -= v.speed * dt * 1.4;
    if (v.brush) v.brush.rotation.x -= (2.5 + Math.abs(v.speed) * 1.6) * dt;
    v.headLight.intensity = 1.5 + nightFactor * 14.0;

    if (Math.abs(v.speed) > 1.8) {
      this._emitWake(v.pos.x - fwdX * 1.8, v.pos.y, v.pos.z - fwdZ * 1.8);
    }

    const r = clamp(v.cargo / v.meta.tankCap, 0, 1);
    v.fillBar.scale.x = Math.max(0.05, r);
    v.fillMat.color.set(r >= 0.92 ? '#e05348' : r >= 0.65 ? '#e7b857' : '#55c78a');

    let collectedKg = 0;
    let totalCells = 0;
    let lastSector = 'jezero';
    const frontDist = v.id === 'heavyCrawler' ? 3.5 : 2.1;
    const rightX = Math.cos(v.yaw);
    const rightZ = -Math.sin(v.yaw);
    const samples = v.id === 'heavyCrawler' ? 5 : 3;
    const halfW = v.meta.sweepWidth * 0.44;
    const subRadius = v.id === 'heavyCrawler' ? 2.4 : 1.75;

    if (v.cargo < v.meta.tankCap && (Math.abs(v.speed) > 0.35 || input.autoSweep)) {
      for (let i = 0; i < samples; i++) {
        const t = samples === 1 ? 0 : (i / (samples - 1)) * 2 - 1;
        const sx = v.pos.x + fwdX * frontDist + rightX * t * halfW;
        const sz = v.pos.z + fwdZ * frontDist + rightZ * t * halfW;
        const res = terrain.cleanCircle(sx, sz, subRadius, v.meta.power, v.meta.bioBoost, dt);
        collectedKg += res.kgCollected;
        totalCells += res.cellsDelta;
        lastSector = res.sectorId;
      }
      if (collectedKg > 0) v.cargo += Math.min(v.meta.tankCap - v.cargo, collectedKg);
    }

    this._updateWake(dt);

    const camDist = v.id === 'heavyCrawler' ? 12.2 : 8.5;
    const camH = v.id === 'heavyCrawler' ? 5.8 : 4.2;
    const tx = v.pos.x - fwdX * camDist;
    const tz = v.pos.z - fwdZ * camDist;
    const ty = Math.max(getTerrainHeight(tx, tz) + 1.5, v.pos.y + camH);
    camera.position.lerp(new THREE.Vector3(tx, ty, tz), Math.min(1, dt * 6.5));
    camera.lookAt(v.pos.x + fwdX * 3.0, v.pos.y + 1.6, v.pos.z + fwdZ * 3.0);

    return { collectedKg, cellsDelta: totalCells, sectorId: lastSector };
  }

  _updateWake(dt) {
    let any = false;
    for (let i = 0; i < this.wakeCount; i++) {
      if (this.wLife[i] <= 0) { this.wPos[i * 3 + 1] = -999; continue; }
      this.wLife[i] -= dt;
      this.wPos[i * 3 + 1] += 0.9 * dt;
      any = true;
    }
    if (any) this.wakePts.geometry.attributes.position.needsUpdate = true;
  }

  _applyPose(v) {
    v.group.position.copy(v.pos);
    getTerrainNormal(v.pos.x, v.pos.z, this.normalTmp);
    this.quatAlign.setFromUnitVectors(this.upVec, this.normalTmp);
    this.quatYaw.setFromAxisAngle(this.upVec, v.yaw);
    v.group.quaternion.copy(this.quatAlign).multiply(this.quatYaw);
  }

  updateIdle(dt, nightFactor = 0) {
    this._updateWake(dt);
    for (const v of this.vehicles.values()) {
      v.pos.y = getTerrainHeight(v.pos.x, v.pos.z);
      this._applyPose(v);
      v.headLight.intensity = 1.0 + nightFactor * 10.0;
      const r = clamp(v.cargo / v.meta.tankCap, 0, 1);
      v.fillBar.scale.x = Math.max(0.05, r);
      v.fillMat.color.set(r >= 0.92 ? '#e05348' : r >= 0.65 ? '#e7b857' : '#55c78a');
    }
  }

  clearAll() {
    for (const v of this.vehicles.values()) this.scene.remove(v.group);
    this.vehicles.clear();
  }
}
