import * as THREE from 'three';
import { WORLD_CONSTANTS } from '../config/gameData.js';
import { clamp, smoothstep, mulberry32 } from './noise.js';

const TOD_MODES = ['golden', 'noon', 'sunset', 'night', 'auto'];
const TOD_LABELS = {
  golden: 'Altın Saat',
  noon: 'Öğle',
  sunset: 'Mavi Gün Batımı',
  night: 'Phobos Gecesi',
  auto: 'Otomatik Sol',
};

export class MarsAtmosphere {
  constructor(scene, renderer, textures) {
    this.scene = scene;
    this.renderer = renderer;
    this.textures = textures;
    this.sunDir = new THREE.Vector3(0.64, 0.42, 0.64).normalize();
    this.time = 0;

    this.todMode = 'golden'; // default: dramatic sculptural golden afternoon
    this.solPhase = 0.14; // normalized angle [0..1]
    this.nightFactor = 0.0;
    this._lastEnvTerra = -1;
    this._lastEnvTod = '';

    // 1. Atmospheric exponential fog
    this.fog = new THREE.FogExp2('#c1764a', 0.0042);
    scene.fog = this.fog;

    // 2. Lights
    this.hemiLight = new THREE.HemisphereLight('#e39767', '#553020', 0.92);
    scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight('#ffdec0', 2.85);
    this.sunLight.position.copy(this.sunDir).multiplyScalar(125);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 12;
    this.sunLight.shadow.camera.far = 290;
    const sc = 76;
    this.sunLight.shadow.camera.left = -sc;
    this.sunLight.shadow.camera.right = sc;
    this.sunLight.shadow.camera.top = sc;
    this.sunLight.shadow.camera.bottom = -sc;
    this.sunLight.shadow.bias = -0.0005;
    this.sunLight.shadow.normalBias = 0.055;
    scene.add(this.sunLight);
    scene.add(this.sunLight.target);

    // Subtle cool rim fill light so shadowed sides of rocks/domes stay richly readable
    this.rimLight = new THREE.DirectionalLight('#7ea5cc', 0.42);
    this.rimLight.position.set(-80, 45, -70);
    scene.add(this.rimLight);

    // 3. Sky Dome Shader (Mars butterscotch / real Mars blue sunset / starry night / Earth azure)
    this.skyUniforms = {
      uSunDir: { value: this.sunDir.clone() },
      uTerraProgress: { value: 0.0 },
      uNight: { value: 0.0 },
      uSunset: { value: 0.0 },
      uTime: { value: 0.0 },
    };
    const skyGeo = new THREE.SphereGeometry(430, 32, 24);
    this.skyMat = new THREE.ShaderMaterial({
      uniforms: this.skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      vertexShader: `
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uSunDir;
        uniform float uTerraProgress;
        uniform float uNight;
        uniform float uSunset;
        uniform float uTime;
        varying vec3 vWorldDir;

        float hash(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }

        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = clamp(dir.y, 0.0, 1.0);
          float t = uTerraProgress;

          // Mars daytime butterscotch sky
          vec3 marsHorizon = vec3(0.84, 0.51, 0.31);
          vec3 marsZenith = vec3(0.24, 0.14, 0.12);
          vec3 marsSky = mix(marsHorizon, marsZenith, pow(h, 0.52));

          // Transitional pale amber-teal sky
          vec3 midHorizon = vec3(0.75, 0.70, 0.62);
          vec3 midZenith = vec3(0.20, 0.40, 0.58);
          vec3 midSky = mix(midHorizon, midZenith, pow(h, 0.55));

          // Earth Rayleigh azure sky
          vec3 earthHorizon = vec3(0.65, 0.82, 0.96);
          vec3 earthZenith = vec3(0.10, 0.34, 0.70);
          vec3 earthSky = mix(earthHorizon, earthZenith, pow(h, 0.52));

          vec3 sky = t < 0.5
            ? mix(marsSky, midSky, t * 2.0)
            : mix(midSky, earthSky, (t - 0.5) * 2.0);

          // Real Mars Blue Sunset tint (dramatic copper horizon + cool steel-blue sun glow!)
          if (uSunset > 0.01) {
            vec3 setHorizon = mix(vec3(0.72, 0.34, 0.20), vec3(0.95, 0.52, 0.30), t);
            vec3 setZenith = mix(vec3(0.14, 0.12, 0.18), vec3(0.14, 0.24, 0.44), t);
            sky = mix(sky, mix(setHorizon, setZenith, pow(h, 0.48)), uSunset * 0.85);
          }

          // Night deep indigo sky
          vec3 nightSky = mix(vec3(0.08, 0.06, 0.09), vec3(0.02, 0.03, 0.06), pow(h, 0.5));
          sky = mix(sky, nightSky, uNight);

          // Subtle Milky Way / high-altitude dust band at night
          float band = exp(-pow(abs(dir.x * 0.6 + dir.z * 0.5 - dir.y * 0.3), 2.0) * 14.0);
          sky += vec3(0.05, 0.07, 0.12) * band * uNight * smoothstep(0.05, 0.4, h);

          // Sun disk & Mie halo
          float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
          vec3 marsHalo = vec3(0.56, 0.72, 0.94) * pow(sunDot, 10.0) * (0.48 + uSunset * 0.95);
          vec3 earthHalo = vec3(1.0, 0.90, 0.72) * pow(sunDot, 10.0) * (0.50 + uSunset * 0.6);
          sky += mix(marsHalo, earthHalo, t) * (1.0 - uNight * 0.92);

          float sunDisk = smoothstep(0.9980, 0.9993, sunDot) * (1.0 - uNight);
          vec3 diskCol = mix(vec3(0.88, 0.94, 1.0), vec3(1.0, 0.96, 0.86), t * 0.6);
          sky += diskCol * sunDisk * 3.0;

          // Starfield (stronger at night & visible faintly in thin Mars upper sky)
          float starField = step(0.9965, hash(floor(dir * 220.0)));
          float starTwinkle = 0.75 + 0.25 * sin(uTime * 2.5 + hash(floor(dir * 90.0)) * 20.0);
          float starVis = smoothstep(0.08, 0.55, h) * max(uNight * 0.95, (1.0 - smoothstep(0.15, 0.65, t)) * 0.42);
          sky += vec3(0.92, 0.95, 1.0) * starField * starVis * starTwinkle;

          // Below horizon blend
          float groundFade = smoothstep(-0.14, 0.02, dir.y);
          vec3 belowCol = mix(mix(vec3(0.30, 0.16, 0.10), vec3(0.18, 0.30, 0.40), t), vec3(0.03, 0.02, 0.04), uNight);
          sky = mix(belowCol, sky, groundFade);

          gl_FragColor = vec4(sky, 1.0);
        }
      `,
    });
    this.skyDome = new THREE.Mesh(skyGeo, this.skyMat);
    scene.add(this.skyDome);

    // 4. Procedural PMREM Environment Map for realistic glass, gold visor, solar & wet sand reflections!
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.pmrem.compileEquirectangularShader();
    this._envScene = new THREE.Scene();
    this._envDome = new THREE.Mesh(new THREE.SphereGeometry(20, 16, 12), this.skyMat);
    this._envScene.add(this._envDome);
    this._envRT = null;
    this._bakeEnvironment(0.0, 'golden');

    // 5. Phobos & Deimos moons
    this.moonsGroup = new THREE.Group();
    const phobosGeo = new THREE.IcosahedronGeometry(8.2, 2);
    phobosGeo.scale(1.28, 0.85, 1.0);
    this.phobosMat = new THREE.MeshStandardMaterial({
      color: '#a8978b',
      roughness: 0.94,
      transparent: true,
      opacity: 0.94,
      fog: false,
    });
    this.phobos = new THREE.Mesh(phobosGeo, this.phobosMat);
    this.phobos.position.set(-185, 168, -245);
    this.moonsGroup.add(this.phobos);

    const deimosGeo = new THREE.IcosahedronGeometry(3.8, 1);
    this.deimosMat = new THREE.MeshStandardMaterial({
      color: '#b8aa9e',
      roughness: 0.94,
      transparent: true,
      opacity: 0.88,
      fog: false,
    });
    this.deimos = new THREE.Mesh(deimosGeo, this.deimosMat);
    this.deimos.position.set(165, 205, -255);
    this.moonsGroup.add(this.deimos);
    scene.add(this.moonsGroup);

    // 6. Orbital Solar Mirror (activates once first GHG Heater is built!)
    this.mirrorGroup = new THREE.Group();
    const mirrorDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(8.5, 8.5, 0.3, 6),
      new THREE.MeshBasicMaterial({ color: '#ffefc4' })
    );
    mirrorDisc.rotation.x = Math.PI * 0.32;
    this.mirrorGroup.add(mirrorDisc);
    const mirrorBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(2.5, 22, 195, 16, 1, true),
      new THREE.MeshBasicMaterial({
        color: '#ffe6a3',
        transparent: true,
        opacity: 0.08,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      })
    );
    mirrorBeam.position.set(0, -96, 0);
    this.mirrorGroup.add(mirrorBeam);
    this.mirrorGroup.position.set(-64, 148, -14);
    this.mirrorGroup.visible = false;
    scene.add(this.mirrorGroup);

    // 7. Animated Liquid Water Plane with shoreline foam & Fresnel reflection!
    this.waterUniforms = {
      uTime: { value: 0.0 },
      uSunDir: { value: this.sunDir.clone() },
      uSkyTint: { value: new THREE.Color('#6db4e8') },
      uNight: { value: 0.0 },
    };
    const waterGeo = new THREE.PlaneGeometry(WORLD_CONSTANTS.TERRAIN_SIZE, WORLD_CONSTANTS.TERRAIN_SIZE, 1, 1);
    waterGeo.rotateX(-Math.PI / 2);
    const waterMat = new THREE.ShaderMaterial({
      uniforms: this.waterUniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform vec3 uSkyTint;
        uniform float uNight;
        varying vec3 vWorldPos;

        void main() {
          vec2 p = vWorldPos.xz;
          float w1 = sin(p.x * 0.44 + uTime * 1.25) * cos(p.y * 0.38 - uTime * 0.9);
          float w2 = sin((p.x + p.y) * 0.85 - uTime * 1.75) * 0.52;
          float w3 = cos(p.x * 1.35 - p.y * 1.05 + uTime * 2.2) * 0.28;
          vec3 n = normalize(vec3((w1 + w2) * 0.11, 1.0, (w2 + w3) * 0.11));

          vec3 viewDir = normalize(cameraPosition - vWorldPos);
          float fresnel = pow(1.0 - max(dot(viewDir, n), 0.0), 3.0);

          vec3 deepCol = vec3(0.04, 0.20, 0.36);
          vec3 shallowCol = vec3(0.12, 0.48, 0.58);
          float depthWave = 0.45 + 0.35 * sin(p.x * 0.06 + p.y * 0.05);
          vec3 waterBase = mix(shallowCol, deepCol, depthWave);
          vec3 col = mix(waterBase, uSkyTint, fresnel * 0.72 + 0.10);

          // Crisp sunlit water sparkles
          vec3 halfVec = normalize(normalize(uSunDir) + viewDir);
          float spec = pow(max(dot(n, halfVec), 0.0), 110.0) * (1.0 - uNight * 0.85);
          col += vec3(1.0, 0.96, 0.86) * spec * 1.85;

          // Subtle drifting crest foam flecks
          float foam = smoothstep(0.65, 0.95, w1 * 0.6 + w2 * 0.5);
          col = mix(col, vec3(0.84, 0.94, 0.98), foam * 0.16 * (1.0 - uNight * 0.6));

          col *= mix(1.0, 0.28, uNight);
          float alpha = clamp(0.76 + fresnel * 0.2, 0.66, 0.94);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    this.waterMesh = new THREE.Mesh(waterGeo, waterMat);
    this.waterMesh.position.y = WORLD_CONSTANTS.WATER_MIN_LEVEL;
    scene.add(this.waterMesh);

    // 8. Drifting 3D Soft-Shaded Clouds
    this.cloudGroup = new THREE.Group();
    this.cloudMat = new THREE.MeshStandardMaterial({
      color: '#f7f9fc',
      roughness: 1.0,
      transparent: true,
      opacity: 0.0,
      depthWrite: false,
      fog: false,
    });
    const rand = mulberry32(4455);
    const puffGeo = new THREE.SphereGeometry(1, 8, 6);
    for (let i = 0; i < 28; i++) {
      const cluster = new THREE.Group();
      const angle = rand() * Math.PI * 2;
      const radius = 36 + rand() * 148;
      cluster.position.set(Math.cos(angle) * radius, 54 + rand() * 24, Math.sin(angle) * radius);
      cluster.userData = { angle, radius, speed: 0.008 + rand() * 0.012 };
      const puffs = 3 + Math.floor(rand() * 4);
      for (let j = 0; j < puffs; j++) {
        const m = new THREE.Mesh(puffGeo, this.cloudMat);
        m.scale.set(6 + rand() * 8, 2.6 + rand() * 3.0, 5 + rand() * 7);
        m.position.set((rand() - 0.5) * 14, (rand() - 0.5) * 2.2, (rand() - 0.5) * 10);
        cluster.add(m);
      }
      this.cloudGroup.add(cluster);
    }
    this.cloudGroup.visible = false;
    scene.add(this.cloudGroup);

    // 9. Soft Volumetric Dust Motes / Pollen (uses softParticleTex — zero harsh squares!)
    const pCount = 460;
    this.particlePos = new Float32Array(pCount * 3);
    this.particleDrift = new Float32Array(pCount);
    for (let i = 0; i < pCount; i++) {
      this.particlePos[i * 3] = (Math.random() - 0.5) * 92;
      this.particlePos[i * 3 + 1] = 0.8 + Math.random() * 22;
      this.particlePos[i * 3 + 2] = (Math.random() - 0.5) * 92;
      this.particleDrift[i] = 0.7 + Math.random() * 1.4;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(this.particlePos, 3));
    this.dustMat = new THREE.PointsMaterial({
      color: '#e59c6c',
      map: textures.softParticleTex,
      size: 0.58,
      transparent: true,
      opacity: 0.44,
      depthWrite: false,
    });
    this.dustPoints = new THREE.Points(pGeo, this.dustMat);
    this.dustPoints.frustumCulled = false;
    scene.add(this.dustPoints);

    // 10. Phase 3 Martian Rain streaks (active when 0.42 <= terraProgress <= 0.84)
    const rCount = 320;
    const rPos = new Float32Array(rCount * 6);
    this.rainSeeds = new Float32Array(rCount * 3);
    for (let i = 0; i < rCount; i++) {
      this.rainSeeds[i * 3] = (Math.random() - 0.5) * 72;
      this.rainSeeds[i * 3 + 1] = Math.random() * 34;
      this.rainSeeds[i * 3 + 2] = (Math.random() - 0.5) * 72;
    }
    const rGeo = new THREE.BufferGeometry();
    rGeo.setAttribute('position', new THREE.BufferAttribute(rPos, 3));
    this.rainMat = new THREE.LineBasicMaterial({ color: '#b4daf5', transparent: true, opacity: 0.35 });
    this.rainLines = new THREE.LineSegments(rGeo, this.rainMat);
    this.rainLines.visible = false;
    this.rainLines.frustumCulled = false;
    scene.add(this.rainLines);

    // 11. Phase 4 Soaring Flapping Bird Flocks!
    this.birdGroup = new THREE.Group();
    const birdMat = new THREE.MeshBasicMaterial({ color: '#1e2730', side: THREE.DoubleSide });
    const wingGeo = new THREE.BufferGeometry();
    wingGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([
      0, 0, 0.25, 0.72, 0.08, -0.15, 0, 0, -0.35,
    ]), 3));
    wingGeo.computeVertexNormals();
    this.birds = [];
    for (let i = 0; i < 16; i++) {
      const b = new THREE.Group();
      const lw = new THREE.Mesh(wingGeo, birdMat);
      const rw = new THREE.Mesh(wingGeo, birdMat);
      rw.scale.x = -1;
      b.add(lw, rw);
      b.userData = {
        angle: rand() * Math.PI * 2,
        rad: 26 + rand() * 58,
        y: 26 + rand() * 20,
        spd: 0.20 + rand() * 0.14,
        flapOff: rand() * 6,
        lw,
        rw,
      };
      this.birdGroup.add(b);
      this.birds.push(b);
    }
    this.birdGroup.visible = false;
    scene.add(this.birdGroup);

    // Temp colors
    this._cMarsFog = new THREE.Color('#c1764a');
    this._cEarthFog = new THREE.Color('#95bce0');
    this._cSunsetFog = new THREE.Color('#b55e3c');
    this._cNightFog = new THREE.Color('#131422');
    this._cMarsHemiSky = new THREE.Color('#e39767');
    this._cEarthHemiSky = new THREE.Color('#92c4f2');
    this._cNightHemiSky = new THREE.Color('#30446b');
    this._cMarsHemiGnd = new THREE.Color('#553020');
    this._cEarthHemiGnd = new THREE.Color('#3d5b34');
    this._cMarsSun = new THREE.Color('#ffdec0');
    this._cSunsetSun = new THREE.Color('#ff9d66');
    this._cEarthSun = new THREE.Color('#fff9ec');
    this._cMarsDust = new THREE.Color('#e59c6c');
    this._cEarthPollen = new THREE.Color('#eef7dc');
  }

  _bakeEnvironment(terra, todKey) {
    this._lastEnvTerra = terra;
    this._lastEnvTod = todKey;
    if (this._envRT) this._envRT.dispose();
    try {
      this._envRT = this.pmrem.fromScene(this._envScene, 0.04);
      this.scene.environment = this._envRT.texture;
    } catch {
      // Fallback gracefully if PMREM fails in restricted WebGL contexts
    }
  }

  cycleTimeOfDay() {
    const idx = TOD_MODES.indexOf(this.todMode);
    this.todMode = TOD_MODES[(idx + 1) % TOD_MODES.length];
    return { mode: this.todMode, label: TOD_LABELS[this.todMode] };
  }

  getTimeOfDayLabel() {
    return TOD_LABELS[this.todMode] || 'Altın Saat';
  }

  getNightFactor() {
    return this.nightFactor;
  }

  update(dt, terraProgress, waterLevel, focusPos, heaterCount = 0) {
    this.time += dt;
    const t = clamp(terraProgress, 0, 1);

    // Determine sun angle, sunset & night weights
    let elev = 0.42; // golden afternoon radians
    let azim = 0.78;
    if (this.todMode === 'noon') { elev = 1.05; azim = 0.4; }
    else if (this.todMode === 'sunset') { elev = 0.07; azim = 2.45; }
    else if (this.todMode === 'night') { elev = -0.35; azim = 2.9; }
    else if (this.todMode === 'auto') {
      this.solPhase = (this.solPhase + dt * 0.008) % 1.0;
      const a = this.solPhase * Math.PI * 2;
      elev = Math.sin(a) * 0.95;
      azim = a;
    }

    this.sunDir.set(Math.cos(elev) * Math.sin(azim), Math.sin(elev), Math.cos(elev) * Math.cos(azim)).normalize();
    const sunset = smoothstep(0.32, 0.04, elev) * (1.0 - smoothstep(-0.04, -0.22, elev));
    const night = smoothstep(0.06, -0.18, elev);
    this.nightFactor = night;

    this.skyUniforms.uSunDir.value.copy(this.sunDir);
    this.skyUniforms.uTerraProgress.value = t;
    this.skyUniforms.uSunset.value = sunset;
    this.skyUniforms.uNight.value = night;
    this.skyUniforms.uTime.value = this.time;
    this.skyDome.position.set(focusPos.x, 0, focusPos.z);

    if (Math.abs(t - this._lastEnvTerra) >= 0.09 || this.todMode !== this._lastEnvTod) {
      this._bakeEnvironment(t, this.todMode);
    }

    // Texel-snapped directional sun shadow camera
    const snap = 1.5;
    const sx = Math.round(focusPos.x / snap) * snap;
    const sz = Math.round(focusPos.z / snap) * snap;
    this.sunLight.target.position.set(sx, 0, sz);
    const lDir = elev > -0.05 ? this.sunDir : new THREE.Vector3(-0.6, 0.65, -0.45).normalize();
    this.sunLight.position.set(sx + lDir.x * 125, lDir.y * 125, sz + lDir.z * 125);

    // Smooth atmospheric lighting blending
    const dayFog = this._cMarsFog.clone().lerp(this._cEarthFog, t);
    dayFog.lerp(this._cSunsetFog, sunset * 0.62);
    this.fog.color.lerpColors(dayFog, this._cNightFog, night);
    this.fog.density = (0.0042 - t * 0.0019) + sunset * 0.0008;

    const daySkyHemi = this._cMarsHemiSky.clone().lerp(this._cEarthHemiSky, t);
    this.hemiLight.color.lerpColors(daySkyHemi, this._cNightHemiSky, night);
    this.hemiLight.groundColor.lerpColors(this._cMarsHemiGnd, this._cEarthHemiGnd, t);
    this.hemiLight.intensity = mix(0.92 + t * 0.25, 0.34, night);

    const daySunCol = this._cMarsSun.clone().lerp(this._cEarthSun, t).lerp(this._cSunsetSun, sunset * 0.72);
    this.sunLight.color.lerpColors(daySunCol, new THREE.Color('#7ca2db'), night);
    this.sunLight.intensity = mix(2.75 + t * 0.45 - sunset * 0.55, 0.58, night);
    this.rimLight.intensity = mix(0.42, 0.16, night);

    // Orbital Solar Mirror visibility
    this.mirrorGroup.visible = heaterCount > 0;
    if (heaterCount > 0) {
      this.mirrorGroup.rotation.y = this.time * 0.08;
      this.mirrorGroup.children[1].material.opacity = Math.min(0.18, 0.05 + heaterCount * 0.032);
    }

    // Moons gently orbit
    this.moonsGroup.position.set(focusPos.x, 0, focusPos.z);
    this.moonsGroup.rotation.y = this.time * 0.008;
    const moonOp = 1.0 - smoothstep(0.35, 0.9, t) * 0.52;
    this.phobosMat.opacity = moonOp * 0.95;
    this.deimosMat.opacity = moonOp * 0.85;

    // Water updates
    this.waterMesh.position.y = waterLevel;
    this.waterMesh.visible = waterLevel > WORLD_CONSTANTS.WATER_MIN_LEVEL + 0.05;
    this.waterUniforms.uTime.value = this.time;
    this.waterUniforms.uSunDir.value.copy(this.sunDir);
    this.waterUniforms.uNight.value = night;
    this.waterUniforms.uSkyTint.value.lerpColors(this._cMarsFog, this._cEarthFog, Math.max(0.45, t));

    // Clouds
    const cloudOp = smoothstep(0.24, 0.78, t) * 0.82;
    this.cloudGroup.visible = cloudOp > 0.01;
    if (this.cloudGroup.visible) {
      this.cloudMat.opacity = cloudOp;
      this.cloudMat.color.lerpColors(new THREE.Color('#fff1e6'), new THREE.Color('#f7f9fc'), t);
      this.cloudMat.color.lerp(new THREE.Color('#2c3a52'), night * 0.85);
      for (const c of this.cloudGroup.children) {
        c.userData.angle += c.userData.speed * dt;
        c.position.x = Math.cos(c.userData.angle) * c.userData.radius;
        c.position.z = Math.sin(c.userData.angle) * c.userData.radius;
      }
    }

    // Dust / pollen drift around focus
    this.dustMat.color.lerpColors(this._cMarsDust, this._cEarthPollen, t);
    this.dustMat.opacity = (0.44 - t * 0.16) * (1.0 - night * 0.45);
    const attr = this.dustPoints.geometry.attributes.position;
    const arr = attr.array;
    const windX = (3.8 - t * 1.4) * dt;
    const windZ = (1.2 - t * 0.4) * dt;
    for (let i = 0; i < arr.length; i += 3) {
      const sp = this.particleDrift[i / 3];
      arr[i] += windX * sp;
      arr[i + 1] += Math.sin(this.time * 0.9 + i) * 0.2 * dt;
      arr[i + 2] += windZ * sp;
      if (arr[i] - focusPos.x > 46) arr[i] -= 92;
      if (arr[i] - focusPos.x < -46) arr[i] += 92;
      if (arr[i + 2] - focusPos.z > 46) arr[i + 2] -= 92;
      if (arr[i + 2] - focusPos.z < -46) arr[i + 2] += 92;
      if (arr[i + 1] > 23) arr[i + 1] = 1;
      if (arr[i + 1] < 0.8) arr[i + 1] = 22;
    }
    attr.needsUpdate = true;

    // Phase 3 Martian Rain
    const showRain = t >= 0.42 && t <= 0.84;
    this.rainLines.visible = showRain;
    if (showRain) {
      const ra = this.rainLines.geometry.attributes.position.array;
      for (let i = 0; i < this.rainSeeds.length / 3; i++) {
        let rx = this.rainSeeds[i * 3];
        let ry = this.rainSeeds[i * 3 + 1] - 26 * dt;
        let rz = this.rainSeeds[i * 3 + 2];
        if (ry < 0) ry += 34;
        this.rainSeeds[i * 3 + 1] = ry;
        const wx = focusPos.x + rx;
        const wz = focusPos.z + rz;
        ra[i * 6] = wx; ra[i * 6 + 1] = focusPos.y + ry; ra[i * 6 + 2] = wz;
        ra[i * 6 + 3] = wx - 0.3; ra[i * 6 + 4] = focusPos.y + ry - 1.5; ra[i * 6 + 5] = wz;
      }
      this.rainLines.geometry.attributes.position.needsUpdate = true;
    }

    // Phase 4 Soaring Bird Flocks
    const showBirds = t >= 0.64;
    this.birdGroup.visible = showBirds;
    if (showBirds) {
      for (const b of this.birds) {
        const d = b.userData;
        d.angle += d.spd * dt;
        const bx = Math.cos(d.angle) * d.rad;
        const bz = Math.sin(d.angle) * d.rad;
        b.position.set(bx, d.y + Math.sin(this.time * 0.7 + d.flapOff) * 1.4, bz);
        b.rotation.y = -d.angle;
        const flap = Math.sin(this.time * 6.5 + d.flapOff) * 0.55;
        d.lw.rotation.z = flap;
        d.rw.rotation.z = -flap;
      }
    }
  }
}

function mix(a, b, t) {
  return a + (b - a) * t;
}
