import * as THREE from 'three';
import { WORLD_CONSTANTS, FACILITY_SLOTS } from '../config/gameData.js';
import { getTerrainHeight } from './terrain.js';
import { mulberry32 } from './noise.js';

const { BASE_Y, BASE_PAD_POS, BASE_DEPOSIT_RADIUS, FIELD_DEPOSIT_RADIUS, PLAYABLE_RADIUS } = WORLD_CONSTANTS;

export class BaseAndProps {
  constructor(scene, textures) {
    this.scene = scene;
    this.textures = textures;
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.depots = [
      {
        id: 'base',
        name: 'Jezero Sabatier İstasyonu',
        x: BASE_PAD_POS.x,
        y: BASE_Y,
        z: BASE_PAD_POS.z,
        radius: BASE_DEPOSIT_RADIUS,
        isBase: true,
      },
    ];
    this.fieldDepotMeshes = [];
    this.facilityMeshes = { ghgHeater: [], iceDrill: [], bioDome: [] };
    this.floodLights = [];
    this.animRefs = {
      dish: null,
      intakeDrum: null,
      beaconRing: null,
      steamSprites: [],
      drills: [],
      heaterGlows: [],
      holoGlobe: null,
      holoUniforms: null,
    };
    this.depositPulse = 0;
    this.rocketState = { active: false, phase: 'idle', timer: 0, baseY: BASE_Y + 0.5 };

    // Shared aerospace textured materials
    this.matHullWhite = new THREE.MeshStandardMaterial({
      map: textures.metalPanelAlbedo,
      normalMap: textures.metalPanelNormal,
      color: '#e8edf2',
      roughness: 0.42,
      metalness: 0.28,
    });
    this.matMetalDark = new THREE.MeshStandardMaterial({
      map: textures.metalPanelAlbedo,
      normalMap: textures.metalPanelNormal,
      color: '#3c454f',
      roughness: 0.5,
      metalness: 0.65,
    });
    this.matOrange = new THREE.MeshStandardMaterial({
      map: textures.metalPanelAlbedo,
      normalMap: textures.metalPanelNormal,
      color: '#df6c36',
      roughness: 0.42,
      metalness: 0.22,
    });

    this._buildBasePlazaAndFloodlights();
    this._buildHabitatDome();
    this._buildSabatierDepot();
    this._buildHoloGlobePedestal();
    this._buildCargoRocketSilo();
    this._buildSolarArray();
    this._buildVehicleGarage();
    this._buildMartianRocks();
    this._initDepositStream();
  }

  _buildBasePlazaAndFloodlights() {
    // Segmented octagonal plaza walkways around Jezero Base
    const plaza = new THREE.Mesh(
      new THREE.CylinderGeometry(11.8, 12.2, 0.14, 16),
      new THREE.MeshStandardMaterial({
        map: this.textures.metalPanelAlbedo,
        normalMap: this.textures.metalPanelNormal,
        color: '#333b44',
        roughness: 0.78,
        metalness: 0.35,
      })
    );
    plaza.position.set(-2.5, BASE_Y - 0.04, -5.5);
    plaza.receiveShadow = true;
    this.group.add(plaza);

    // 4 exterior floodlight masts that auto-brighten at dusk/night!
    const positions = [
      [-6.5, 4.5],
      [6.5, 2.5],
      [-14.5, -2.5],
      [8.5, -9.5],
    ];
    positions.forEach(([fx, fz]) => {
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 5.2, 8), this.matMetalDark);
      mast.position.set(fx, BASE_Y + 2.6, fz);
      mast.castShadow = true;
      this.group.add(mast);

      const lampMat = new THREE.MeshBasicMaterial({ color: '#ffefc8' });
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.28, 0.35), lampMat);
      lamp.position.set(fx, BASE_Y + 5.2, fz);
      this.group.add(lamp);

      const pt = new THREE.PointLight('#ffdca8', 2.2, 22);
      pt.position.set(fx, BASE_Y + 5.0, fz);
      this.group.add(pt);
      this.floodLights.push({ pt, lampMat });
    });
  }

  _buildHabitatDome() {
    const hab = new THREE.Group();
    hab.position.set(-10, BASE_Y, -9);

    const baseMesh = new THREE.Mesh(new THREE.CylinderGeometry(6.2, 6.7, 0.85, 16), this.matMetalDark);
    baseMesh.position.y = 0.22;
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    hab.add(baseMesh);

    const ring = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.8, 0.9, 20), this.matHullWhite);
    ring.position.y = 0.92;
    ring.castShadow = true;
    hab.add(ring);

    const innerCore = new THREE.Mesh(
      new THREE.CylinderGeometry(3.4, 3.8, 1.9, 12),
      new THREE.MeshStandardMaterial({
        color: '#ffe4b5',
        emissive: '#f5a553',
        emissiveIntensity: 0.72,
        roughness: 0.55,
      })
    );
    innerCore.position.y = 1.9;
    hab.add(innerCore);

    // Subtle tiny interior greenery planter ring inside dome
    const planter = new THREE.Mesh(
      new THREE.TorusGeometry(4.1, 0.42, 6, 18),
      new THREE.MeshStandardMaterial({ color: '#458044', roughness: 0.9 })
    );
    planter.rotation.x = Math.PI * 0.5;
    planter.position.y = 1.38;
    hab.add(planter);

    const glassMat = new THREE.MeshStandardMaterial({
      color: '#cfe2f2',
      roughness: 0.08,
      metalness: 0.3,
      transparent: true,
      opacity: 0.52,
    });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(5.45, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.5), glassMat);
    dome.position.y = 1.15;
    dome.castShadow = true;
    hab.add(dome);

    const ribs = new THREE.Mesh(
      new THREE.IcosahedronGeometry(5.48, 1),
      new THREE.MeshBasicMaterial({ color: '#2b323b', wireframe: true, transparent: true, opacity: 0.38 })
    );
    ribs.scale.set(1, 0.95, 1);
    ribs.position.y = 1.15;
    hab.add(ribs);

    const airlock = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.5, 4.2), this.matHullWhite);
    airlock.position.set(4.5, 1.5, 2.8);
    airlock.rotation.y = Math.PI * 0.28;
    airlock.castShadow = true;
    hab.add(airlock);

    const hatch = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.9, 0.25), this.matOrange);
    hatch.position.set(6.05, 1.35, 3.9);
    hatch.rotation.y = Math.PI * 0.28;
    hab.add(hatch);

    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 5.2, 8), this.matMetalDark);
    mast.position.set(-2.5, 6.2, -1.8);
    hab.add(mast);

    const dishGroup = new THREE.Group();
    dishGroup.position.set(-2.5, 8.8, -1.8);
    const dish = new THREE.Mesh(new THREE.SphereGeometry(1.45, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.4), this.matHullWhite);
    dish.rotation.x = Math.PI * 0.65;
    dishGroup.add(dish);
    const dishTip = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.2, 6), this.matMetalDark);
    dishTip.rotation.x = -Math.PI * 0.35;
    dishTip.position.set(0, 0.4, 0.55);
    dishGroup.add(dishTip);
    hab.add(dishGroup);
    this.animRefs.dish = dishGroup;

    const light = new THREE.PointLight('#ffbd7a', 5.0, 18);
    light.position.set(5.2, 3.2, 4.2);
    hab.add(light);

    this.group.add(hab);
  }

  _buildSabatierDepot() {
    const dep = new THREE.Group();
    dep.position.set(0, BASE_Y, -10);

    const tankTeal = new THREE.MeshStandardMaterial({
      color: '#46d8cc',
      emissive: '#1e9e92',
      emissiveIntensity: 0.72,
      roughness: 0.22,
      metalness: 0.45,
    });

    const slab = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.65, 7.6), this.matMetalDark);
    slab.position.y = 0.14;
    slab.receiveShadow = true;
    slab.castShadow = true;
    dep.add(slab);

    [-2.8, 0, 2.8].forEach((ox, i) => {
      const h = i === 1 ? 6.1 : 4.8;
      const silo = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.25, h, 18), i === 1 ? this.matOrange : this.matHullWhite);
      silo.position.set(ox, h * 0.5 + 0.3, -1.2);
      silo.castShadow = true;
      dep.add(silo);

      const cap = new THREE.Mesh(new THREE.SphereGeometry(1.16, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), this.matMetalDark);
      cap.position.set(ox, h + 0.3, -1.2);
      dep.add(cap);
    });

    const o2Tank = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 3.0, 14), tankTeal);
    o2Tank.rotation.z = Math.PI * 0.5;
    o2Tank.position.set(0, 1.35, 1.65);
    dep.add(o2Tank);

    const drum = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 3.6, 14), this.matMetalDark);
    drum.rotation.z = Math.PI * 0.5;
    drum.position.set(0, 1.1, 3.2);
    drum.castShadow = true;
    dep.add(drum);
    this.animRefs.intakeDrum = drum;

    // Ground Deposit Pad glowing beacon ring at world (0, BASE_Y, -4)
    const padRing = new THREE.Mesh(
      new THREE.RingGeometry(4.6, 5.28, 48).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: '#52f0c8', transparent: true, opacity: 0.85, side: THREE.DoubleSide })
    );
    padRing.position.set(0, 0.1, 6.0);
    dep.add(padRing);
    this.animRefs.beaconRing = padRing;

    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.95, 12, 12, 1, true),
      new THREE.MeshBasicMaterial({ color: '#46e0b8', transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })
    );
    beam.position.set(0, 6.0, 6.0);
    dep.add(beam);

    // Volumetric O2 steam sprites
    for (let i = 0; i < 12; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.textures.softParticleTex,
          color: '#e5f9f6',
          transparent: true,
          opacity: 0.42,
          depthWrite: false,
        })
      );
      sp.userData = { phase: i / 12, originX: 0, originZ: -1.2 };
      dep.add(sp);
      this.animRefs.steamSprites.push(sp);
    }

    const padLight = new THREE.PointLight('#46e0b8', 4.5, 18);
    padLight.position.set(0, 2.8, 6.0);
    dep.add(padLight);

    this.group.add(dep);
  }

  _buildHoloGlobePedestal() {
    const ped = new THREE.Group();
    ped.position.set(-5.2, BASE_Y, 1.5);

    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.1, 1.15, 12), this.matMetalDark);
    stand.position.y = 0.58;
    stand.castShadow = true;
    ped.add(stand);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.06, 8, 24), new THREE.MeshBasicMaterial({ color: '#52e6ff' }));
    rim.rotation.x = Math.PI * 0.5;
    rim.position.y = 1.18;
    ped.add(rim);

    // Live holographic Mars globe transforming red -> green -> blue ocean matching terraProgress!
    this.animRefs.holoUniforms = {
      uTerra: { value: 0.0 },
      uTime: { value: 0.0 },
    };
    const globeMat = new THREE.ShaderMaterial({
      uniforms: this.animRefs.holoUniforms,
      transparent: true,
      vertexShader: `
        varying vec3 vN;
        varying vec3 vP;
        void main() {
          vN = normalize(normalMatrix * normal);
          vP = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTerra;
        uniform float uTime;
        varying vec3 vN;
        varying vec3 vP;
        void main() {
          float n = sin(vP.x * 5.2 + uTime * 0.2) * cos(vP.y * 4.4) * sin(vP.z * 5.8) + 0.5 * sin(vP.x * 11.0 + vP.z * 9.0);
          float land = smoothstep(-0.25, 0.35, n);
          vec3 marsCol = mix(vec3(0.55, 0.22, 0.12), vec3(0.86, 0.44, 0.22), land);
          vec3 earthCol = mix(vec3(0.08, 0.42, 0.78), mix(vec3(0.22, 0.62, 0.32), vec3(0.42, 0.72, 0.36), land), smoothstep(-0.1, 0.12, n));
          vec3 col = mix(marsCol, earthCol, uTerra);

          // Polar ice caps
          float ice = smoothstep(0.68, 0.88, abs(vP.y)) * (0.4 + uTerra * 0.6);
          col = mix(col, vec3(0.86, 0.94, 1.0), ice);

          // Swirling clouds at higher terraforming
          float cld = smoothstep(0.25, 0.65, sin(vP.x * 6.0 - uTime * 0.8) * cos(vP.z * 6.0 + vP.y * 3.0)) * smoothstep(0.2, 0.8, uTerra);
          col = mix(col, vec3(0.95, 0.98, 1.0), cld * 0.55);

          // Scanlines & atmospheric Fresnel glow
          float scan = 0.88 + 0.12 * sin(vP.y * 36.0 + uTime * 4.0);
          float fres = pow(1.0 - max(dot(normalize(vN), vec3(0.0, 0.0, 1.0)), 0.0), 2.5);
          col += mix(vec3(1.0, 0.5, 0.25), vec3(0.32, 0.80, 1.0), uTerra) * fres * 0.95;
          gl_FragColor = vec4(col * scan, 0.9);
        }
      `,
    });
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.88, 24, 18), globeMat);
    globe.position.y = 2.25;
    ped.add(globe);
    this.animRefs.holoGlobe = globe;

    const pt = new THREE.PointLight('#52d8ff', 2.4, 9);
    pt.position.y = 2.25;
    ped.add(pt);

    this.group.add(ped);
  }

  _buildCargoRocketSilo() {
    const pad = new THREE.Group();
    pad.position.set(10.5, BASE_Y, -13.5);

    // Blast deck
    const deck = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 4.4, 0.5, 16), this.matMetalDark);
    deck.position.y = 0.25;
    deck.receiveShadow = true;
    deck.castShadow = true;
    pad.add(deck);

    // Gantry launch tower
    const tower = new THREE.Mesh(new THREE.BoxGeometry(0.7, 10.5, 0.7), this.matMetalDark);
    tower.position.set(-2.2, 5.2, 0);
    tower.castShadow = true;
    pad.add(tower);
    [3.2, 6.2, 8.8].forEach((ay) => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.22, 0.25), this.matOrange);
      arm.position.set(-1.3, ay, 0);
      pad.add(arm);
    });

    // Rocket vessel
    const rocket = new THREE.Group();
    rocket.position.set(0, 0.5, 0);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.96, 7.6, 16), this.matHullWhite);
    body.position.y = 4.0;
    body.castShadow = true;
    rocket.add(body);
    const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.75, 16), this.matOrange);
    stripe.position.y = 6.2;
    rocket.add(stripe);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.88, 2.2, 16), this.matOrange);
    nose.position.y = 8.9;
    rocket.add(nose);
    // 4 landing fins
    for (let i = 0; i < 4; i++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.0, 1.1), this.matMetalDark);
      const a = (i / 4) * Math.PI * 2;
      fin.position.set(Math.sin(a) * 1.15, 1.0, Math.cos(a) * 1.15);
      fin.rotation.y = a;
      rocket.add(fin);
    }

    // Exhaust flame cone (blooms intensely on launch!)
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.75, 5.5, 12),
      new THREE.MeshBasicMaterial({ color: '#ffae42', transparent: true, opacity: 0.92 })
    );
    flame.rotation.x = Math.PI;
    flame.position.y = -2.4;
    flame.visible = false;
    rocket.add(flame);
    const flameLight = new THREE.PointLight('#ff9933', 0, 28);
    flameLight.position.y = -1.5;
    rocket.add(flameLight);

    pad.add(rocket);
    this.rocketMesh = rocket;
    this.rocketFlame = flame;
    this.rocketLight = flameLight;

    // Volumetric blast smoke ring
    this.rocketSmoke = [];
    for (let i = 0; i < 16; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: this.textures.softParticleTex, color: '#e6dfd5', transparent: true, opacity: 0.0, depthWrite: false })
      );
      sp.position.set(0, 0.8, 0);
      sp.userData = { ang: (i / 16) * Math.PI * 2, spd: 2.5 + Math.random() * 2.0 };
      pad.add(sp);
      this.rocketSmoke.push(sp);
    }

    this.group.add(pad);
  }

  triggerRocketLaunch() {
    if (this.rocketState.active) return;
    this.rocketState = { active: true, phase: 'liftoff', timer: 0, baseY: 0.5 };
  }

  _buildSolarArray() {
    const arr = new THREE.Group();
    arr.position.set(-14, BASE_Y, 4);

    const panelMat = new THREE.MeshStandardMaterial({
      map: this.textures.solarTex,
      roughness: 0.18,
      metalness: 0.65,
    });

    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        const px = (c - 1) * 2.9;
        const pz = (r - 0.5) * 3.1;
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 1.8, 8), this.matMetalDark);
        pole.position.set(px, 0.9, pz);
        pole.castShadow = true;
        arr.add(pole);

        const panel = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.09, 1.95), panelMat);
        panel.position.set(px, 1.85, pz);
        panel.rotation.x = 0.42;
        panel.castShadow = true;
        panel.receiveShadow = true;
        arr.add(panel);
      }
    }
    this.group.add(arr);
  }

  _buildVehicleGarage() {
    const gar = new THREE.Group();
    gar.position.set(13, BASE_Y, -5);

    const pad = new THREE.Mesh(new THREE.BoxGeometry(8.0, 0.16, 15.0), this.matMetalDark);
    pad.position.set(0, 0.06, 5.2);
    pad.receiveShadow = true;
    gar.add(pad);

    const stripeMat = new THREE.MeshBasicMaterial({ color: '#f0b143' });
    [-3.7, 3.7].forEach((ox) => {
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 14.6), stripeMat);
      s.position.set(ox, 0.07, 5.2);
      gar.add(s);
    });

    [-3.6, 3.6].forEach((ox) => {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.45, 4.6, 0.45), this.matMetalDark);
      col.position.set(ox, 2.3, -1.8);
      col.castShadow = true;
      gar.add(col);
    });
    const beam = new THREE.Mesh(new THREE.BoxGeometry(8.0, 0.55, 0.6), this.matMetalDark);
    beam.position.set(0, 4.6, -1.8);
    beam.castShadow = true;
    gar.add(beam);

    const signBar = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.3, 0.12), new THREE.MeshBasicMaterial({ color: '#df6c36' }));
    signBar.position.set(0, 4.6, -1.48);
    gar.add(signBar);

    this.group.add(gar);
  }

  _buildMartianRocks() {
    const rand = mulberry32(88317);
    const count = 340;
    const rockGeo = new THREE.DodecahedronGeometry(1.0, 1);
    const p = rockGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const vx = p.getX(i);
      const vy = p.getY(i);
      const vz = p.getZ(i);
      const n = 0.8 + 0.34 * Math.sin(vx * 4.2 + vy * 3.1 + vz * 2.7);
      p.setXYZ(i, vx * n * 1.15, vy * n * 0.72, vz * n);
    }
    rockGeo.computeVertexNormals();

    const rockMat = new THREE.MeshStandardMaterial({
      map: this.textures.rockAlbedo,
      normalMap: this.textures.rockNormal,
      normalScale: new THREE.Vector2(1.15, 1.15),
      roughness: 0.92,
      metalness: 0.04,
    });

    const rocks = new THREE.InstancedMesh(rockGeo, rockMat, count);
    rocks.castShadow = true;
    rocks.receiveShadow = true;

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    let placed = 0;
    let attempts = 0;

    while (placed < count && attempts < 2000) {
      attempts++;
      const angle = rand() * Math.PI * 2;
      const dist = 20 + Math.pow(rand(), 0.74) * (PLAYABLE_RADIUS - 18);
      const x = Math.cos(angle) * dist;
      const z = Math.sin(angle) * dist;
      if (Math.hypot(x, z) < 19) continue;
      if (x > 6 && x < 20 && z > -16 && z < 15) continue;

      const y = getTerrainHeight(x, z);
      const isBig = rand() > 0.86;
      const sx = (isBig ? 1.8 : 0.45) + rand() * (isBig ? 2.6 : 1.15);
      const sy = sx * (0.48 + rand() * 0.42);
      const sz = sx * (0.7 + rand() * 0.55);

      dummy.position.set(x, y + sy * 0.24, z);
      dummy.rotation.set(rand() * 0.45, rand() * Math.PI * 2, rand() * 0.45);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      rocks.setMatrixAt(placed, dummy.matrix);

      const shade = 0.78 + rand() * 0.42;
      color.setRGB(shade, shade * 0.92, shade * 0.88);
      rocks.setColorAt(placed, color);
      placed++;
    }

    rocks.count = placed;
    rocks.instanceMatrix.needsUpdate = true;
    if (rocks.instanceColor) rocks.instanceColor.needsUpdate = true;
    this.group.add(rocks);
  }

  _initDepositStream() {
    this.streamParticles = [];
    const geo = new THREE.SphereGeometry(0.14, 6, 5);
    const mat = new THREE.MeshBasicMaterial({ color: '#52f0c8' });
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(geo, mat);
      m.visible = false;
      this.scene.add(m);
      this.streamParticles.push({ mesh: m, t: i / 18, active: false });
    }
  }

  updateDepositStream(dt, active, fromPos, depot) {
    for (const s of this.streamParticles) {
      if (!active) {
        s.mesh.visible = false;
        continue;
      }
      s.mesh.visible = true;
      s.t = (s.t + dt * 1.9) % 1.0;
      const t = s.t;
      const mx = (fromPos.x + depot.x) * 0.5;
      const mz = (fromPos.z + depot.z - 5.5) * 0.5;
      const my = Math.max(fromPos.y, depot.y) + 4.5;
      const inv = 1 - t;
      s.mesh.position.set(
        inv * inv * fromPos.x + 2 * inv * t * mx + t * t * depot.x,
        inv * inv * (fromPos.y + 1.2) + 2 * inv * t * my + t * t * (depot.y + 2.0),
        inv * inv * fromPos.z + 2 * inv * t * mz + t * t * (depot.z - 5.5)
      );
    }
  }

  addFieldDepot(x, z, id = null) {
    const y = getTerrainHeight(x, z);
    const depotObj = {
      id: id || `depot_${this.depots.length}`,
      name: `Saha Deposu #${this.depots.length}`,
      x,
      y,
      z,
      radius: FIELD_DEPOSIT_RADIUS,
      isBase: false,
    };
    this.depots.push(depotObj);

    const g = new THREE.Group();
    g.position.set(x, y, z);

    const pod = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.4, 2.2, 10), this.matHullWhite);
    pod.position.y = 1.1;
    pod.castShadow = true;
    g.add(pod);

    const cap = new THREE.Mesh(new THREE.ConeGeometry(1.2, 0.9, 10), this.matOrange);
    cap.position.y = 2.6;
    g.add(cap);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(3.8, 4.3, 36).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: '#f2c94c', transparent: true, opacity: 0.78, side: THREE.DoubleSide })
    );
    ring.position.y = 0.14;
    g.add(ring);

    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 5.2, 6), this.matMetalDark);
    mast.position.set(1.2, 2.6, 0);
    g.add(mast);

    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.55, 16, 8, 1, true),
      new THREE.MeshBasicMaterial({ color: '#f2c94c', transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })
    );
    beam.position.y = 8;
    g.add(beam);

    this.group.add(g);
    this.fieldDepotMeshes.push(g);
    return depotObj;
  }

  addFacility(type, slotIndex) {
    const slots = FACILITY_SLOTS[type];
    if (!slots || slotIndex >= slots.length) return;
    const slot = slots[slotIndex];
    const y = getTerrainHeight(slot.x, slot.z);

    const g = new THREE.Group();
    g.position.set(slot.x, y, slot.z);

    if (type === 'ghgHeater') {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.0, 1.2, 10), this.matMetalDark);
      base.position.y = 0.5;
      base.castShadow = true;
      g.add(base);
      [-0.85, 0.85].forEach((ox) => {
        const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.72, 6.2, 10), this.matHullWhite);
        stack.position.set(ox, 3.6, 0);
        stack.castShadow = true;
        g.add(stack);
        const glow = new THREE.Mesh(
          new THREE.CylinderGeometry(0.45, 0.45, 0.35, 10),
          new THREE.MeshBasicMaterial({ color: '#ff8a3d' })
        );
        glow.position.set(ox, 6.72, 0);
        g.add(glow);
        this.animRefs.heaterGlows.push(glow);
      });
    } else if (type === 'iceDrill') {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.1, 3.6), this.matMetalDark);
      frame.position.y = 0.45;
      frame.castShadow = true;
      g.add(frame);
      const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 1.5, 6.4, 4), this.matHullWhite);
      tower.position.y = 3.9;
      tower.rotation.y = Math.PI * 0.25;
      tower.castShadow = true;
      g.add(tower);
      const auger = new THREE.Mesh(
        new THREE.ConeGeometry(0.5, 3.4, 8),
        new THREE.MeshStandardMaterial({ color: '#78d2ff', metalness: 0.7, roughness: 0.2 })
      );
      auger.rotation.x = Math.PI;
      auger.position.y = 2.1;
      g.add(auger);
      this.animRefs.drills.push(auger);
    } else if (type === 'bioDome') {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 4.7, 0.9, 18), this.matMetalDark);
      base.position.y = 0.35;
      base.castShadow = true;
      g.add(base);
      const treeMat = new THREE.MeshStandardMaterial({ color: '#3b7f42', roughness: 0.85 });
      const trunkMat = new THREE.MeshStandardMaterial({ color: '#614632', roughness: 0.9 });
      [
        { x: -1.1, z: -0.6, s: 1.0 },
        { x: 1.2, z: 0.5, s: 0.9 },
        { x: 0.1, z: -1.3, s: 1.15 },
      ].forEach((t) => {
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 1.5 * t.s, 6), trunkMat);
        trunk.position.set(t.x, 1.0 + 0.5 * t.s, t.z);
        g.add(trunk);
        const crown = new THREE.Mesh(new THREE.ConeGeometry(1.1 * t.s, 2.5 * t.s, 7), treeMat);
        crown.position.set(t.x, 2.2 + 0.8 * t.s, t.z);
        g.add(crown);
      });
      const glass = new THREE.Mesh(
        new THREE.SphereGeometry(4.2, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
        new THREE.MeshStandardMaterial({ color: '#b8eed0', roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.42 })
      );
      glass.position.y = 0.7;
      g.add(glass);
      const frame = new THREE.Mesh(
        new THREE.IcosahedronGeometry(4.24, 1),
        new THREE.MeshBasicMaterial({ color: '#d0e6d8', wireframe: true, transparent: true, opacity: 0.28 })
      );
      frame.scale.set(1, 0.95, 1);
      frame.position.y = 0.7;
      g.add(frame);
    }

    this.group.add(g);
    this.facilityMeshes[type].push(g);
  }

  getNearestDepot(x, z) {
    let best = this.depots[0];
    let bestD = Infinity;
    for (const dep of this.depots) {
      const d = Math.hypot(x - dep.x, z - dep.z);
      if (d < bestD) { bestD = d; best = dep; }
    }
    return { depot: best, dist: bestD };
  }

  triggerDepositEffect() {
    this.depositPulse = 1.0;
  }

  clearDynamicStructures() {
    for (const m of this.fieldDepotMeshes) this.group.remove(m);
    this.fieldDepotMeshes = [];
    this.depots = [this.depots[0]];
    for (const k of Object.keys(this.facilityMeshes)) {
      for (const m of this.facilityMeshes[k]) this.group.remove(m);
      this.facilityMeshes[k] = [];
    }
    this.animRefs.drills = [];
    this.animRefs.heaterGlows = [];
  }

  update(dt, time, terraProgress = 0, nightFactor = 0) {
    // Floodlights turn brighter at dusk/night
    for (const fl of this.floodLights) {
      fl.pt.intensity = 1.6 + nightFactor * 12.0;
    }

    if (this.animRefs.dish) this.animRefs.dish.rotation.y = Math.sin(time * 0.45) * 0.9;
    if (this.animRefs.intakeDrum) this.animRefs.intakeDrum.rotation.x += dt * (0.8 + this.depositPulse * 5.2);
    if (this.animRefs.beaconRing) {
      const s = 1.0 + Math.sin(time * 2.8) * 0.04 + this.depositPulse * 0.08;
      this.animRefs.beaconRing.scale.set(s, s, 1);
      this.animRefs.beaconRing.material.opacity = 0.62 + Math.sin(time * 2.8) * 0.2 + this.depositPulse * 0.2;
    }
    this.depositPulse = Math.max(0, this.depositPulse - dt * 2.2);

    // Hologram Mars globe rotation & terraforming shader update
    if (this.animRefs.holoGlobe) {
      this.animRefs.holoGlobe.rotation.y += dt * 0.35;
      this.animRefs.holoUniforms.uTerra.value = terraProgress;
      this.animRefs.holoUniforms.uTime.value = time;
    }

    // Volumetric O2 steam sprites
    for (let i = 0; i < this.animRefs.steamSprites.length; i++) {
      const sp = this.animRefs.steamSprites[i];
      sp.userData.phase = (sp.userData.phase + dt * (0.28 + this.depositPulse * 0.55)) % 1.0;
      const t = sp.userData.phase;
      sp.position.set(Math.sin(time + i) * t * 1.4, 6.4 + t * 7.5, -1.2 + Math.cos(time * 0.8 + i) * t * 1.1);
      const sc = 1.2 + t * 3.8;
      sp.scale.set(sc, sc, 1);
      sp.material.opacity = (1.0 - t) * (0.28 + this.depositPulse * 0.34);
    }

    // Rocket Launch animation cycle
    if (this.rocketState.active) {
      this.rocketState.timer += dt;
      const t = this.rocketState.timer;
      if (t < 4.2) {
        // Ignition & vertical blastoff
        const climb = Math.pow(t / 4.2, 2.2) * 95.0;
        this.rocketMesh.position.y = 0.5 + climb;
        this.rocketFlame.visible = true;
        this.rocketFlame.scale.set(1.0 + Math.sin(time * 40) * 0.14, 0.9 + Math.cos(time * 35) * 0.25, 1.0);
        this.rocketLight.intensity = 18.0;
        // Expanding ground smoke ring
        for (const sp of this.rocketSmoke) {
          const rad = 1.5 + t * sp.userData.spd;
          sp.position.set(Math.cos(sp.userData.ang) * rad, 0.8 + t * 1.1, Math.sin(sp.userData.ang) * rad);
          const sc = 2.4 + t * 1.6;
          sp.scale.set(sc, sc, 1);
          sp.material.opacity = Math.max(0, 0.65 - t * 0.14);
        }
      } else if (t < 8.5) {
        // Descending return landing
        const dT = (t - 4.2) / 4.3;
        this.rocketMesh.position.y = 0.5 + Math.pow(1 - dT, 1.8) * 95.0;
        this.rocketFlame.visible = true;
        this.rocketFlame.scale.set(0.65, 0.6, 0.65);
        this.rocketLight.intensity = 9.0;
        for (const sp of this.rocketSmoke) sp.material.opacity = Math.max(0, sp.material.opacity - dt * 0.5);
      } else {
        this.rocketState.active = false;
        this.rocketMesh.position.y = 0.5;
        this.rocketFlame.visible = false;
        this.rocketLight.intensity = 0;
        for (const sp of this.rocketSmoke) sp.material.opacity = 0;
      }
    }

    for (const d of this.animRefs.drills) d.rotation.y += dt * 4.5;
    for (let i = 0; i < this.animRefs.heaterGlows.length; i++) {
      const gl = this.animRefs.heaterGlows[i];
      const pulse = 0.88 + Math.sin(time * 5.0 + i) * 0.12;
      gl.scale.set(pulse, 1, pulse);
    }
  }
}
