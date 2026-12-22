import * as THREE from 'three';
import { getTerrainHeight } from './terrain.js';
import { mulberry32, clamp } from './noise.js';
import { WORLD_CONSTANTS } from '../config/gameData.js';

const { PLAYABLE_RADIUS } = WORLD_CONSTANTS;

export class InteractiveWorld {
  constructor(scene, textures) {
    this.scene = scene;
    this.textures = textures;
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.dustPiles = [];
    this.geodes = [];
    this.geysers = [];
    this.relics = [];
    this.flyingShards = [];
    this.combo = 0;
    this.comboTimer = 0;

    this._buildRockArches();
    this._buildDustPiles();
    this._buildGeodeVeins();
    this._buildIceGeysers();
    this._buildAbandonedRelics();
    this._initShardParticles();
  }

  _buildRockArches() {
    const archMat = new THREE.MeshStandardMaterial({
      map: this.textures.rockAlbedo,
      normalMap: this.textures.rockNormal,
      normalScale: new THREE.Vector2(1.2, 1.2),
      roughness: 0.9,
      metalness: 0.04,
    });

    const placements = [
      { x: 26, z: -38, rot: 0.55, scale: 1.15 },
      { x: -38, z: 32, rot: -0.7, scale: 1.35 },
      { x: 62, z: 12, rot: 1.1, scale: 1.05 },
    ];

    placements.forEach((p) => {
      const y = getTerrainHeight(p.x, p.z);
      const geo = new THREE.TorusGeometry(6.8, 1.85, 8, 18, Math.PI);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vy = pos.getY(i);
        const vz = pos.getZ(i);
        const n = 0.86 + 0.24 * Math.sin(vx * 1.1 + vy * 1.5 + vz * 2.0);
        pos.setXYZ(i, vx * n, vy * (n * 0.92), vz * n * 1.25);
      }
      geo.computeVertexNormals();
      const arch = new THREE.Mesh(geo, archMat);
      arch.position.set(p.x, y - 0.6, p.z);
      arch.rotation.y = p.rot;
      arch.scale.setScalar(p.scale);
      arch.castShadow = true;
      arch.receiveShadow = true;
      this.group.add(arch);
    });
  }

  _buildDustPiles() {
    const rand = mulberry32(55129);
    const pileMat = new THREE.MeshStandardMaterial({
      map: this.textures.marsAlbedo,
      normalMap: this.textures.marsNormal,
      normalScale: new THREE.Vector2(1.1, 1.1),
      color: '#d97a45',
      roughness: 0.95,
      metalness: 0.02,
    });

    const pileGeo = new THREE.DodecahedronGeometry(0.95, 1);
    const p = pileGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const vx = p.getX(i);
      const vy = p.getY(i);
      const vz = p.getZ(i);
      const n = 0.84 + 0.28 * Math.sin(vx * 3.1 + vz * 2.5);
      p.setXYZ(i, vx * n * 1.25, Math.max(-0.08, vy * 0.56 * n), vz * n * 1.15);
    }
    pileGeo.computeVertexNormals();

    // Hand-placed welcoming cluster right in front of spawn so first 10s feel super tactile!
    const starterCoords = [
      [0.0, 5.2], [-2.2, 4.4], [2.4, 4.1], [-1.3, 2.2], [1.9, 1.8],
      [-3.8, 1.0], [3.6, 0.9], [-4.5, -2.5], [4.8, -2.0], [0.8, 7.2],
      [-2.8, 6.8], [3.0, 6.2],
    ];
    starterCoords.forEach(([x, z]) => this._spawnDustPile(x, z, pileGeo, pileMat, 0.85 + rand() * 0.45));

    // Scatter across playable basin
    let tries = 0;
    while (this.dustPiles.length < 135 && tries < 1200) {
      tries++;
      const ang = rand() * Math.PI * 2;
      const dist = 16 + Math.pow(rand(), 0.72) * (PLAYABLE_RADIUS - 22);
      const x = Math.cos(ang) * dist;
      const z = Math.sin(ang) * dist;
      if (Math.hypot(x + 10, z + 9) < 8) continue;
      if (Math.hypot(x, z + 10) < 7) continue;
      if (Math.hypot(x - 10.5, z + 13.5) < 5.5) continue;
      this._spawnDustPile(x, z, pileGeo, pileMat, 0.75 + rand() * 0.75);
    }
  }

  _spawnDustPile(x, z, geo, mat, scale) {
    const y = getTerrainHeight(x, z);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y - 0.04, z);
    mesh.rotation.y = Math.random() * Math.PI * 2;
    mesh.scale.setScalar(scale);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.group.add(mesh);
    this.dustPiles.push({ x, y, z, baseScale: scale, hp: 1.0, cleared: false, mesh, jitter: 0 });
  }

  _buildGeodeVeins() {
    const rand = mulberry32(77312);
    const goldMat = new THREE.MeshStandardMaterial({
      color: '#ffd166',
      emissive: '#ff9914',
      emissiveIntensity: 1.15,
      roughness: 0.16,
      metalness: 0.65,
    });
    const iceMat = new THREE.MeshStandardMaterial({
      color: '#88ecff',
      emissive: '#22b8e6',
      emissiveIntensity: 1.2,
      roughness: 0.1,
      metalness: 0.25,
      transparent: true,
      opacity: 0.9,
    });
    const crystalGeo = new THREE.CylinderGeometry(0.08, 0.34, 1.45, 6);

    // 2 close starter crystals so players discover mineral mining right away!
    this._spawnGeode(6.5, 5.2, 'gold', crystalGeo, goldMat);
    this._spawnGeode(-6.8, 3.8, 'ice', crystalGeo, iceMat);

    for (let i = 0; i < 30; i++) {
      const ang = rand() * Math.PI * 2;
      const dist = 19 + rand() * (PLAYABLE_RADIUS - 26);
      const x = Math.cos(ang) * dist;
      const z = Math.sin(ang) * dist;
      const type = (x < -18 || rand() > 0.56) ? 'ice' : 'gold';
      this._spawnGeode(x, z, type, crystalGeo, type === 'ice' ? iceMat : goldMat);
    }
  }

  _spawnGeode(x, z, type, geo, mat) {
    const y = getTerrainHeight(x, z);
    const g = new THREE.Group();
    g.position.set(x, y, z);

    for (let k = 0; k < 4; k++) {
      const c = new THREE.Mesh(geo, mat);
      const a = (k / 4) * Math.PI * 2 + Math.random() * 0.5;
      c.position.set(Math.cos(a) * 0.35, 0.42, Math.sin(a) * 0.35);
      c.rotation.set((Math.random() - 0.5) * 0.55, a, (Math.random() - 0.5) * 0.55);
      c.scale.setScalar(0.68 + Math.random() * 0.52);
      g.add(c);
    }

    // Subtle colored ground glow
    const pt = new THREE.PointLight(type === 'ice' ? '#3dd8ff' : '#ffb338', 1.8, 8);
    pt.position.y = 1.0;
    g.add(pt);

    this.group.add(g);
    this.geodes.push({ x, y, z, type, hp: 1.0, cleared: false, group: g, light: pt, reward: type === 'ice' ? 120 : 145 });
  }

  _buildIceGeysers() {
    const defs = [
      { id: 'belva_g', name: 'Belva Buzul Gayzeri', x: 38, z: 34 },
      { id: 'neretva_g', name: 'Neretva Su Gayzeri', x: -3, z: -56 },
      { id: 'polar_g', name: 'Buzul Sırtı Gayzeri', x: -56, z: -6 },
      { id: 'hellas_g', name: 'Hellas Derin Gayzeri', x: -12, z: 62 },
    ];

    const capMat = new THREE.MeshStandardMaterial({
      map: this.textures.marsAlbedo,
      normalMap: this.textures.marsNormal,
      color: '#c76c3f',
      roughness: 0.94,
    });
    const iceRingMat = new THREE.MeshStandardMaterial({
      color: '#88e3ff',
      emissive: '#1e90c9',
      emissiveIntensity: 0.75,
      roughness: 0.25,
    });

    defs.forEach((d) => {
      const y = getTerrainHeight(d.x, d.z);
      const g = new THREE.Group();
      g.position.set(d.x, y, d.z);

      const crater = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.7, 8, 18), iceRingMat);
      crater.rotation.x = Math.PI * 0.5;
      crater.position.y = 0.25;
      g.add(crater);

      const cap = new THREE.Mesh(new THREE.DodecahedronGeometry(2.25, 1), capMat);
      cap.scale.set(1.1, 0.72, 1.1);
      cap.position.y = 0.75;
      cap.castShadow = true;
      g.add(cap);

      // Permanent animated volumetric steam plume (hidden until uncapped!)
      const steamGroup = new THREE.Group();
      const sMat = new THREE.SpriteMaterial({
        map: this.textures.softParticleTex,
        color: '#dff6ff',
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
      });
      const puffs = [];
      for (let i = 0; i < 14; i++) {
        const sp = new THREE.Sprite(sMat.clone());
        sp.userData = { phase: i / 14 };
        steamGroup.add(sp);
        puffs.push(sp);
      }
      steamGroup.visible = false;
      g.add(steamGroup);

      const light = new THREE.PointLight('#52dcff', 4.5, 18);
      light.position.y = 2.6;
      g.add(light);

      this.group.add(g);
      this.geysers.push({ ...d, y, hp: 1.0, active: false, group: g, cap, steamGroup, puffs, light });
    });
  }

  _buildAbandonedRelics() {
    const defs = [
      { id: 'ares0', name: 'Ares-0 İniş Modülü', buff: '+%20 Alet Gücü', buffKey: 'power', x: 24, z: -18 },
      { id: 'lost_rover', name: 'Kayıp Keşif Roverı', buff: '+%25 Dron Hızı', buffKey: 'drone', x: 32, z: 22 },
      { id: 'relay', name: 'Eski İletişim Kulesi', buff: '+%20 Satış Değeri', buffKey: 'value', x: -46, z: -18 },
    ];

    const metalMat = new THREE.MeshStandardMaterial({
      map: this.textures.metalPanelAlbedo,
      normalMap: this.textures.metalPanelNormal,
      color: '#cfd6de',
      roughness: 0.45,
      metalness: 0.45,
    });
    const dustShellMat = new THREE.MeshStandardMaterial({
      map: this.textures.marsAlbedo,
      normalMap: this.textures.marsNormal,
      color: '#c86f3f',
      roughness: 0.96,
      transparent: true,
      opacity: 0.92,
    });

    defs.forEach((d) => {
      const y = getTerrainHeight(d.x, d.z);
      const g = new THREE.Group();
      g.position.set(d.x, y, d.z);

      // Relic silhouette
      const body = new THREE.Group();
      if (d.id === 'ares0') {
        const core = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.5, 2.0, 8), metalMat);
        core.position.y = 1.1;
        core.castShadow = true;
        body.add(core);
        [-1.8, 1.8].forEach((ox) => {
          const wing = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 1.1), new THREE.MeshStandardMaterial({ map: this.textures.solarTex }));
          wing.position.set(ox, 1.3, 0);
          wing.rotation.z = ox > 0 ? -0.35 : 0.25;
          body.add(wing);
        });
        body.rotation.z = 0.22;
      } else if (d.id === 'lost_rover') {
        const hull = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.7, 2.4), metalMat);
        hull.position.y = 0.65;
        hull.rotation.x = 0.18;
        hull.castShadow = true;
        body.add(hull);
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.5, 6), metalMat);
        mast.position.set(0.3, 1.4, -0.7);
        body.add(mast);
      } else {
        const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.95, 5.2, 6), metalMat);
        tower.position.y = 2.4;
        tower.rotation.z = -0.26;
        tower.castShadow = true;
        body.add(tower);
        const dish = new THREE.Mesh(new THREE.SphereGeometry(1.4, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.4), metalMat);
        dish.position.set(0.7, 4.6, 0);
        dish.rotation.x = Math.PI * 0.6;
        body.add(dish);
      }
      g.add(body);

      const beaconMat = new THREE.MeshBasicMaterial({ color: '#ffae33' });
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), beaconMat);
      beacon.position.y = d.id === 'relay' ? 5.2 : 2.6;
      g.add(beacon);

      const beaconLight = new THREE.PointLight('#ffae33', 3.5, 16);
      beaconLight.position.y = beacon.position.y;
      g.add(beaconLight);

      // Thick dust encasing shell dissolved as player cleans relic!
      const dustShell = new THREE.Mesh(new THREE.DodecahedronGeometry(d.id === 'relay' ? 2.4 : 2.2, 1), dustShellMat.clone());
      dustShell.scale.set(1.25, 0.72, 1.25);
      dustShell.position.y = 0.9;
      g.add(dustShell);

      this.group.add(g);
      this.relics.push({ ...d, y, hp: 1.0, restored: false, group: g, body, dustShell, beaconMat, beaconLight });
    });
  }

  _initShardParticles() {
    this.shardPool = [];
    const geo = new THREE.OctahedronGeometry(0.18, 0);
    for (let i = 0; i < 42; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: '#ffd166' }));
      m.visible = false;
      this.scene.add(m);
      this.shardPool.push({ mesh: m, life: 0, vel: new THREE.Vector3(), targetPos: null });
    }
  }

  _burstShards(origin, color, count = 7, magnetTarget = null) {
    let spawned = 0;
    for (const s of this.shardPool) {
      if (s.life > 0) continue;
      s.life = 0.65 + Math.random() * 0.35;
      s.mesh.visible = true;
      s.mesh.material.color.set(color);
      s.mesh.position.set(origin.x, origin.y + 0.5, origin.z);
      s.vel.set((Math.random() - 0.5) * 6, 3.5 + Math.random() * 3.5, (Math.random() - 0.5) * 6);
      s.targetPos = magnetTarget;
      spawned++;
      if (spawned >= count) break;
    }
  }

  /**
   * Check sweeping beam / brush hit against all interactive dust piles, geodes, geysers, and relics.
   */
  interactAt(hitPoint, radius, power, dt, magnetPos, onEvent) {
    const r = radius + 0.65;

    // 1. Dust Piles
    for (const p of this.dustPiles) {
      if (p.cleared) continue;
      if (Math.hypot(hitPoint.x - p.x, hitPoint.z - p.z) > r) continue;
      p.hp -= power * dt * 1.35;
      p.jitter = 1.0;
      if (p.hp <= 0) {
        p.cleared = true;
        p.mesh.visible = false;
        this.combo = Math.min(5, this.combo + 1);
        this.comboTimer = 4.2;
        const creditBonus = (12 + Math.round(p.baseScale * 8)) * this.combo;
        this._burstShards(p, '#d97a45', 5, magnetPos);
        onEvent({
          type: 'pile',
          pos: { x: p.x, y: p.y + 1.0, z: p.z },
          kg: 4.5 * p.baseScale,
          credits: creditBonus,
          combo: this.combo,
        });
      }
    }

    // 2. Geode Crystal Veins
    for (const geo of this.geodes) {
      if (geo.cleared) continue;
      if (Math.hypot(hitPoint.x - geo.x, hitPoint.z - geo.z) > r) continue;
      geo.hp -= power * dt * 0.85;
      geo.group.position.x = geo.x + (Math.random() - 0.5) * 0.14;
      if (geo.hp <= 0) {
        geo.cleared = true;
        geo.group.visible = false;
        this._burstShards(geo, geo.type === 'ice' ? '#52dcff' : '#ffd166', 10, magnetPos);
        onEvent({
          type: 'geode',
          geodeType: geo.type,
          pos: { x: geo.x, y: geo.y + 1.2, z: geo.z },
          credits: geo.reward,
        });
      }
    }

    // 3. Subsurface Ice Geysers
    for (const gy of this.geysers) {
      if (gy.active) continue;
      if (Math.hypot(hitPoint.x - gy.x, hitPoint.z - gy.z) > r + 1.6) continue;
      gy.hp -= power * dt * 0.42;
      gy.cap.position.x = (Math.random() - 0.5) * 0.18;
      if (gy.hp <= 0) {
        gy.active = true;
        gy.cap.visible = false;
        gy.steamGroup.visible = true;
        this._burstShards(gy, '#70e8ff', 14, null);
        onEvent({
          type: 'geyser',
          id: gy.id,
          name: gy.name,
          pos: { x: gy.x, y: gy.y + 3.0, z: gy.z },
          credits: 350,
          terraBonus: 0.04,
        });
      }
    }

    // 4. Abandoned Buried Relics
    for (const rel of this.relics) {
      if (rel.restored) continue;
      if (Math.hypot(hitPoint.x - rel.x, hitPoint.z - rel.z) > r + 1.8) continue;
      rel.hp -= power * dt * 0.36;
      if (rel.hp <= 0) {
        rel.restored = true;
        rel.dustShell.visible = false;
        rel.beaconMat.color.set('#46e0b8');
        rel.beaconLight.color.set('#46e0b8');
        this._burstShards(rel, '#46e0b8', 14, null);
        onEvent({
          type: 'relic',
          id: rel.id,
          name: rel.name,
          buff: rel.buff,
          buffKey: rel.buffKey,
          pos: { x: rel.x, y: rel.y + 3.0, z: rel.z },
          credits: 450,
        });
      }
    }
  }

  update(dt, time) {
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) this.combo = 0;
    }

    // Dust pile scale & jitter
    for (const p of this.dustPiles) {
      if (p.cleared) continue;
      if (p.jitter > 0 || p.hp < 1.0) {
        const s = Math.max(0.2, p.hp) * p.baseScale;
        const j = p.jitter * 0.08;
        p.mesh.scale.set(s * (1 + Math.sin(time * 28) * j), s * (1 - Math.sin(time * 28) * j * 0.5), s);
        p.jitter = Math.max(0, p.jitter - dt * 4.5);
      }
    }

    // Geode subtle pulsing
    for (let i = 0; i < this.geodes.length; i++) {
      const geo = this.geodes[i];
      if (geo.cleared) continue;
      geo.light.intensity = 1.5 + Math.sin(time * 3.2 + i) * 0.65;
    }

    // Geyser volumetric 18m steam eruptions!
    for (const gy of this.geysers) {
      if (!gy.active) {
        gy.light.intensity = 2.0 + Math.sin(time * 2.5) * 0.8;
        continue;
      }
      gy.light.intensity = 5.5 + Math.sin(time * 7) * 1.2;
      for (const sp of gy.puffs) {
        sp.userData.phase = (sp.userData.phase + dt * 0.65) % 1.0;
        const ph = sp.userData.phase;
        sp.position.set(
          Math.sin(time * 2 + ph * 6) * ph * 1.8,
          0.6 + ph * 18.0,
          Math.cos(time * 1.8 + ph * 5) * ph * 1.8
        );
        const sc = 1.6 + ph * 5.2;
        sp.scale.set(sc, sc * 1.25, sc);
        sp.material.opacity = (1.0 - ph) * 0.58;
      }
    }

    // Relic distress beacon blinking & shell dissolve
    for (const rel of this.relics) {
      if (!rel.restored) {
        const s = Math.max(0.15, rel.hp);
        rel.dustShell.scale.set(1.25 * s, 0.72 * s, 1.25 * s);
        rel.dustShell.material.opacity = 0.25 + s * 0.67;
        rel.beaconLight.intensity = (Math.sin(time * 5.2) > 0 ? 4.2 : 0.6);
      } else {
        rel.beaconLight.intensity = 3.2 + Math.sin(time * 2.0) * 0.6;
        if (rel.id === 'relay') rel.body.rotation.y += dt * 0.3;
      }
    }

    // Magnetized flying crystal / dust shards
    for (const s of this.shardPool) {
      if (s.life <= 0) continue;
      s.life -= dt;
      if (s.targetPos) {
        const tx = s.targetPos.x - s.mesh.position.x;
        const ty = s.targetPos.y + 1.1 - s.mesh.position.y;
        const tz = s.targetPos.z - s.mesh.position.z;
        s.mesh.position.x += tx * Math.min(1, dt * 6.5);
        s.mesh.position.y += ty * Math.min(1, dt * 6.5);
        s.mesh.position.z += tz * Math.min(1, dt * 6.5);
      } else {
        s.vel.y -= 9.5 * dt;
        s.mesh.position.addScaledVector(s.vel, dt);
      }
      s.mesh.rotation.x += dt * 6;
      s.mesh.rotation.y += dt * 8;
      if (s.life <= 0) s.mesh.visible = false;
    }
  }

  getWaypoints() {
    const out = [];
    for (const gy of this.geysers) {
      if (!gy.active) {
        out.push({
          id: gy.id,
          label: gy.name,
          kind: 'geyser',
          x: gy.x,
          y: gy.y + 3.2,
          z: gy.z,
          pct: Math.round((1 - gy.hp) * 100),
        });
      }
    }
    for (const rel of this.relics) {
      if (!rel.restored) {
        out.push({
          id: rel.id,
          label: rel.name,
          kind: 'relic',
          x: rel.x,
          y: rel.y + 3.4,
          z: rel.z,
          pct: Math.round((1 - rel.hp) * 100),
        });
      }
    }
    return out;
  }

  getCounts() {
    return {
      geyserCount: this.geysers.filter((g) => g.active).length,
      relicCount: this.relics.filter((r) => r.restored).length,
      buffs: this.relics.filter((r) => r.restored).map((r) => r.buffKey),
    };
  }

  exportState() {
    return {
      geysers: this.geysers.filter((g) => g.active).map((g) => g.id),
      relics: this.relics.filter((r) => r.restored).map((r) => r.id),
    };
  }

  importState(saved) {
    if (!saved) return;
    (saved.geysers || []).forEach((id) => {
      const gy = this.geysers.find((g) => g.id === id);
      if (gy) { gy.active = true; gy.hp = 0; gy.cap.visible = false; gy.steamGroup.visible = true; }
    });
    (saved.relics || []).forEach((id) => {
      const rel = this.relics.find((r) => r.id === id);
      if (rel) {
        rel.restored = true; rel.hp = 0; rel.dustShell.visible = false;
        rel.beaconMat.color.set('#46e0b8'); rel.beaconLight.color.set('#46e0b8');
      }
    });
  }

  resetAll() {
    this.combo = 0;
    this.comboTimer = 0;
    for (const p of this.dustPiles) {
      p.cleared = false; p.hp = 1.0; p.jitter = 0;
      p.mesh.visible = true; p.mesh.scale.setScalar(p.baseScale);
    }
    for (const g of this.geodes) {
      g.cleared = false; g.hp = 1.0; g.group.visible = true; g.group.position.x = g.x;
    }
    for (const gy of this.geysers) {
      gy.active = false; gy.hp = 1.0; gy.cap.visible = true; gy.cap.position.x = 0; gy.steamGroup.visible = false;
    }
    for (const r of this.relics) {
      r.restored = false; r.hp = 1.0; r.dustShell.visible = true;
      r.dustShell.scale.set(1.25, 0.72, 1.25); r.dustShell.material.opacity = 0.92;
      r.beaconMat.color.set('#ffae33'); r.beaconLight.color.set('#ffae33');
    }
  }
}
