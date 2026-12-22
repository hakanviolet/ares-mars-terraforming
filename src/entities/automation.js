import * as THREE from 'three';
import { AUTOMATION } from '../config/gameData.js';
import { getTerrainHeight, getTerrainNormal } from '../world/terrain.js';

export class AutomationManager {
  constructor(scene, textures) {
    this.scene = scene;
    this.textures = textures;
    this.units = [];
    this.normalTmp = new THREE.Vector3();
    this.upVec = new THREE.Vector3(0, 1, 0);
    this.quatAlign = new THREE.Quaternion();
    this.quatYaw = new THREE.Quaternion();
  }

  spawnUnit(type, terrain) {
    const meta = AUTOMATION.find((a) => a.id === type);
    if (!meta) return null;

    const built = type === 'aeroDrone' ? this._buildAeroDrone() : this._buildMarsBot();
    const angle = Math.random() * Math.PI * 2;
    const dist = 6 + Math.random() * 6;
    const x = Math.cos(angle) * dist;
    const z = Math.sin(angle) * dist;
    const y = getTerrainHeight(x, z) + (type === 'aeroDrone' ? 5.6 : 0);

    const pos = new THREE.Vector3(x, y, z);
    built.group.position.copy(pos);
    this.scene.add(built.group);

    const target = terrain.findNearestDirtyPoint(x, z, true);
    const unit = {
      type,
      meta,
      group: built.group,
      brush: built.brush || null,
      rotors: built.rotors || null,
      beam: built.beam || null,
      light: built.light || null,
      pos,
      target,
      state: 'SEEK',
      cargo: 0,
      yaw: 0,
      sweepTimer: 0,
    };
    this.units.push(unit);
    return unit;
  }

  _buildMarsBot() {
    const g = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({
      map: this.textures?.metalPanelAlbedo,
      color: '#e8edf2',
      roughness: 0.42,
      metalness: 0.25,
    });
    const accent = new THREE.MeshStandardMaterial({ color: '#58c4d9', roughness: 0.35, metalness: 0.4 });
    const dark = new THREE.MeshStandardMaterial({ color: '#2b323b', roughness: 0.6, metalness: 0.5 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.52, 1.35), bodyMat);
    body.position.y = 0.52;
    body.castShadow = true;
    g.add(body);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.16, 1.05), accent);
    cap.position.y = 0.84;
    g.add(cap);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.55, 6), dark);
    mast.position.set(0, 1.12, -0.35);
    g.add(mast);
    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.14), new THREE.MeshBasicMaterial({ color: '#64e8ff' }));
    eye.position.set(0, 1.38, -0.35);
    g.add(eye);
    const light = new THREE.PointLight('#64e8ff', 2.0, 9);
    light.position.set(0, 1.4, -0.5);
    g.add(light);

    const wGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.18, 10).rotateZ(Math.PI * 0.5);
    [-0.64, 0.64].forEach((ox) => {
      [-0.45, 0, 0.45].forEach((oz) => {
        const w = new THREE.Mesh(wGeo, dark);
        w.position.set(ox, 0.22, oz);
        g.add(w);
      });
    });

    const brush = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.55, 10).rotateZ(Math.PI * 0.5), new THREE.MeshStandardMaterial({ color: '#df6c36', roughness: 0.6 }));
    brush.position.set(0, 0.18, -0.82);
    g.add(brush);

    return { group: g, brush, light };
  }

  _buildAeroDrone() {
    const g = new THREE.Group();
    const hull = new THREE.MeshStandardMaterial({ map: this.textures?.metalPanelAlbedo, color: '#f2f5f8', roughness: 0.35, metalness: 0.3 });
    const teal = new THREE.MeshBasicMaterial({ color: '#52f2c8' });
    const dark = new THREE.MeshStandardMaterial({ color: '#242b33', roughness: 0.5, metalness: 0.6 });

    const pod = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.46, 0.95), hull);
    pod.castShadow = true;
    g.add(pod);
    const solarTop = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.05, 0.72), new THREE.MeshStandardMaterial({ color: '#142c52', metalness: 0.6, roughness: 0.2 }));
    solarTop.position.y = 0.85;
    g.add(solarTop);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.65, 8), dark);
    shaft.position.y = 0.52;
    g.add(shaft);
    const r1 = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.04, 0.18), dark);
    r1.position.y = 0.68;
    g.add(r1);
    const r2 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 2.8), teal);
    r2.position.y = 0.48;
    g.add(r2);

    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 2.35, 5.6, 12, 1, true),
      new THREE.MeshBasicMaterial({ color: '#5ef2c2', transparent: true, opacity: 0.26, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })
    );
    beam.position.y = -2.85;
    beam.visible = false;
    g.add(beam);

    const light = new THREE.PointLight('#5ef2c2', 2.8, 12);
    light.position.y = -1.2;
    g.add(light);

    return { group: g, rotors: [r1, r2], beam, light };
  }

  getCount(type) {
    return this.units.filter((u) => u.type === type).length;
  }

  update(dt, terrain, baseAndProps, onDeposit, droneSpeedMult = 1.0) {
    for (let i = 0; i < this.units.length; i++) {
      const u = this.units[i];
      const isDrone = u.type === 'aeroDrone';
      const hoverH = isDrone ? 5.6 : 0;
      const spd = u.meta.speed * (isDrone ? droneSpeedMult : 1.0);

      if (u.rotors) {
        u.rotors[0].rotation.y += dt * 26;
        u.rotors[1].rotation.y -= dt * 28;
      }
      if (u.brush) u.brush.rotation.x -= dt * 10;

      if (u.state === 'SEEK' || u.state === 'SWEEP') {
        const dx = u.target.x - u.pos.x;
        const dz = u.target.z - u.pos.z;
        const dist = Math.hypot(dx, dz);

        if (dist > 1.8) {
          const step = Math.min(dist, spd * dt);
          u.pos.x += (dx / dist) * step;
          u.pos.z += (dz / dist) * step;
          u.yaw = Math.atan2(-dx, -dz);
          u.state = 'SEEK';
        } else {
          u.state = 'SWEEP';
          u.sweepTimer += dt;
          if (u.sweepTimer > 1.6) {
            u.sweepTimer = 0;
            u.target = terrain.findNearestDirtyPoint(u.pos.x, u.pos.z, true);
          }
        }

        const res = terrain.cleanCircle(u.pos.x, u.pos.z, u.meta.sweepRadius, u.meta.power, u.meta.bioBoost, dt);
        if (res.kgCollected > 0) u.cargo += res.kgCollected;
        if (u.beam) u.beam.visible = true;
        if (u.cargo >= u.meta.tankCap) u.state = 'RETURN';
      } else if (u.state === 'RETURN') {
        if (u.beam) u.beam.visible = false;
        const { depot, dist } = baseAndProps.getNearestDepot(u.pos.x, u.pos.z);
        const dx = depot.x - u.pos.x;
        const dz = depot.z - u.pos.z;
        if (dist > depot.radius * 0.72) {
          const step = Math.min(dist, spd * 1.15 * dt);
          u.pos.x += (dx / dist) * step;
          u.pos.z += (dz / dist) * step;
          u.yaw = Math.atan2(-dx, -dz);
        } else {
          const amount = u.cargo;
          u.cargo = 0;
          if (amount > 0.1) onDeposit(amount, u.type, depot);
          u.target = terrain.findNearestDirtyPoint(u.pos.x, u.pos.z, true);
          u.state = 'SEEK';
        }
      }

      const groundY = getTerrainHeight(u.pos.x, u.pos.z);
      const bob = isDrone ? Math.sin(performance.now() * 0.004 + i) * 0.25 : 0;
      u.pos.y = groundY + hoverH + bob;
      u.group.position.copy(u.pos);

      if (isDrone) {
        u.group.rotation.set(0.06, u.yaw, 0);
        if (u.beam) u.beam.position.y = -(hoverH + bob) * 0.5;
      } else {
        getTerrainNormal(u.pos.x, u.pos.z, this.normalTmp);
        this.quatAlign.setFromUnitVectors(this.upVec, this.normalTmp);
        this.quatYaw.setFromAxisAngle(this.upVec, u.yaw);
        u.group.quaternion.copy(this.quatAlign).multiply(this.quatYaw);
      }
    }
  }

  clearAll() {
    for (const u of this.units) this.scene.remove(u.group);
    this.units = [];
  }
}
