import * as THREE from 'three';
import { WORLD_CONSTANTS, TOOLS } from '../config/gameData.js';
import { getTerrainHeight } from '../world/terrain.js';
import { clamp } from '../world/noise.js';

const { PLAYABLE_RADIUS, MARS_GRAVITY } = WORLD_CONSTANTS;

export class PlayerController {
  constructor(scene, camera, textures) {
    this.scene = scene;
    this.camera = camera;
    this.textures = textures;

    this.pos = new THREE.Vector3(0, getTerrainHeight(0, 10.5), 10.5);
    this.vel = new THREE.Vector3();
    this.yaw = 0;
    this.pitch = -0.24;
    this.grounded = true;
    this.thirdPerson = false;
    this.eyeHeight = 1.72;
    this.bobTime = 0;
    this.sweepAnim = 0;
    this.jetpackActive = false;
    this.shake = 0;

    this.mesh = this._buildAstronautMesh();
    this.mesh.position.copy(this.pos);
    this.scene.add(this.mesh);

    this.viewModelRoot = new THREE.Group();
    this.viewModelRoot.position.set(0.32, -0.28, -0.52);
    this.camera.add(this.viewModelRoot);
    this.toolModels = {};
    this._buildToolViewModels();
    this.setActiveTool('brush');

    this._initParticles();
    this._initActiveBeamFX();
  }

  _buildAstronautMesh() {
    const g = new THREE.Group();
    const white = new THREE.MeshStandardMaterial({
      map: this.textures?.metalPanelAlbedo,
      color: '#f0f3f7',
      roughness: 0.42,
      metalness: 0.14,
    });
    const orange = new THREE.MeshStandardMaterial({ color: '#df6c36', roughness: 0.46, metalness: 0.18 });
    const dark = new THREE.MeshStandardMaterial({ color: '#2b323b', roughness: 0.52, metalness: 0.55 });
    const visorMat = new THREE.MeshStandardMaterial({
      color: '#f0b848',
      roughness: 0.08,
      metalness: 0.96,
      emissive: '#4f3305',
      emissiveIntensity: 0.25,
    });

    const legGeo = new THREE.CapsuleGeometry(0.14, 0.46, 5, 8);
    this.leftLeg = new THREE.Mesh(legGeo, white);
    this.leftLeg.position.set(-0.18, 0.42, 0);
    this.leftLeg.castShadow = true;
    g.add(this.leftLeg);
    this.rightLeg = new THREE.Mesh(legGeo, white);
    this.rightLeg.position.set(0.18, 0.42, 0);
    this.rightLeg.castShadow = true;
    g.add(this.rightLeg);

    const bootGeo = new THREE.BoxGeometry(0.24, 0.14, 0.34);
    const lb = new THREE.Mesh(bootGeo, dark);
    lb.position.set(-0.18, 0.08, -0.04);
    g.add(lb);
    const rb = new THREE.Mesh(bootGeo, dark);
    rb.position.set(0.18, 0.08, -0.04);
    g.add(rb);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.68, 0.36), white);
    torso.position.set(0, 1.12, 0);
    torso.castShadow = true;
    g.add(torso);
    const chestStripe = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.14, 0.38), orange);
    chestStripe.position.set(0, 1.24, 0);
    g.add(chestStripe);

    const armGeo = new THREE.CapsuleGeometry(0.1, 0.42, 4, 8);
    this.leftArm = new THREE.Mesh(armGeo, white);
    this.leftArm.position.set(-0.38, 1.1, 0);
    this.leftArm.rotation.z = 0.15;
    this.leftArm.castShadow = true;
    g.add(this.leftArm);
    this.rightArm = new THREE.Mesh(armGeo, white);
    this.rightArm.position.set(0.38, 1.1, 0.12);
    this.rightArm.rotation.x = -0.5;
    this.rightArm.castShadow = true;
    g.add(this.rightArm);

    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.27, 16, 12), white);
    helmet.position.set(0, 1.72, 0);
    helmet.castShadow = true;
    g.add(helmet);
    const visor = new THREE.Mesh(new THREE.SphereGeometry(0.215, 14, 10), visorMat);
    visor.position.set(0, 1.72, -0.11);
    g.add(visor);

    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.62, 0.28), white);
    pack.position.set(0, 1.18, 0.30);
    pack.castShadow = true;
    g.add(pack);
    const gaugeBg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.42, 0.05), dark);
    gaugeBg.position.set(0, 1.18, 0.44);
    g.add(gaugeBg);
    this.backpackFillMat = new THREE.MeshBasicMaterial({ color: '#e59a47' });
    this.backpackFill = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.36, 0.06), this.backpackFillMat);
    this.backpackFill.position.set(0, 1.02, 0.45);
    g.add(this.backpackFill);

    return g;
  }

  _buildToolViewModels() {
    const dark = new THREE.MeshStandardMaterial({
      map: this.textures?.metalPanelAlbedo,
      normalMap: this.textures?.metalPanelNormal,
      color: '#343d48',
      roughness: 0.42,
      metalness: 0.72,
    });
    const white = new THREE.MeshStandardMaterial({
      map: this.textures?.metalPanelAlbedo,
      normalMap: this.textures?.metalPanelNormal,
      color: '#e8edf2',
      roughness: 0.38,
      metalness: 0.25,
    });
    const orange = new THREE.MeshStandardMaterial({ color: '#df6c36', roughness: 0.42, metalness: 0.22 });
    const bristleMat = new THREE.MeshStandardMaterial({ color: '#b56e3f', roughness: 0.9 });

    // 1. Hand Brush
    const brush = new THREE.Group();
    const bHandle = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.56), orange);
    bHandle.position.set(0, 0, -0.12);
    brush.add(bHandle);
    const bHead = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.04, 0.17), white);
    bHead.position.set(0, 0.01, -0.44);
    brush.add(bHead);
    const bBristle = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.075, 0.15), bristleMat);
    bBristle.position.set(0, -0.04, -0.44);
    brush.add(bBristle);
    this.toolModels.brush = brush;

    // 2. Carbon Wide Mars Broom
    const broom = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.025, 0.95, 10), dark);
    pole.rotation.x = Math.PI * 0.42;
    pole.position.set(0, -0.04, -0.25);
    broom.add(pole);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.06, 0.12), orange);
    head.position.set(0, -0.15, -0.68);
    broom.add(head);
    const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.1, 0.09), dark);
    b2.position.set(0, -0.22, -0.68);
    broom.add(b2);
    this.toolModels.broom = broom;

    // 3. Perchlorate Vacuum Mk.I
    const vac = new THREE.Group();
    const vBody = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.52, 12), white);
    vBody.rotation.x = Math.PI * 0.48;
    vBody.position.set(0, 0, -0.14);
    vac.add(vBody);
    const vBand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.106, 0.106, 0.08, 12),
      new THREE.MeshBasicMaterial({ color: '#58e2ff' })
    );
    vBand.rotation.x = Math.PI * 0.48;
    vBand.position.set(0, 0, -0.24);
    vac.add(vBand);
    const vNozzle = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.07, 0.16), dark);
    vNozzle.position.set(0, -0.04, -0.48);
    vac.add(vNozzle);
    this.toolModels.vacuum = vac;

    // 4. Bio-Plasma Sprayer
    const plasma = new THREE.Group();
    const pHull = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.15, 0.52), white);
    pHull.position.set(0, 0, -0.18);
    plasma.add(pHull);
    const pTank = new THREE.Mesh(
      new THREE.SphereGeometry(0.095, 14, 10),
      new THREE.MeshBasicMaterial({ color: '#61f592' })
    );
    pTank.position.set(0, 0.11, -0.15);
    plasma.add(pTank);
    const pBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.065, 0.34, 10), dark);
    pBarrel.rotation.x = Math.PI * 0.5;
    pBarrel.position.set(0, 0, -0.52);
    plasma.add(pBarrel);
    this.toolModels.plasma = plasma;

    // 5. Thermal Terra-Laser
    const laser = new THREE.Group();
    const lCore = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.62), dark);
    lCore.position.set(0, 0, -0.22);
    laser.add(lCore);
    const coilMat = new THREE.MeshBasicMaterial({ color: '#78d2ff' });
    [-0.18, -0.34, -0.48].forEach((cz) => {
      const coil = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.02, 8, 16), coilMat);
      coil.position.set(0, 0, cz);
      laser.add(coil);
    });
    const lTip = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.052, 0.22, 10), white);
    lTip.rotation.x = Math.PI * 0.5;
    lTip.position.set(0, 0, -0.62);
    laser.add(lTip);
    this.toolModels.laser = laser;

    for (const k of Object.keys(this.toolModels)) {
      this.toolModels[k].visible = false;
      this.viewModelRoot.add(this.toolModels[k]);
    }
  }

  _initParticles() {
    this.pCount = 180;
    this.pPos = new Float32Array(this.pCount * 3);
    this.pVel = new Float32Array(this.pCount * 3);
    this.pLife = new Float32Array(this.pCount);
    this.pTarget = new Uint8Array(this.pCount); // 1 = suction toward muzzle
    this.pIdx = 0;

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pPos, 3));
    this.pMat = new THREE.PointsMaterial({
      color: '#e5945c',
      map: this.textures?.softParticleTex,
      size: 0.55,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    });
    this.particles = new THREE.Points(geo, this.pMat);
    this.particles.frustumCulled = false;
    this.scene.add(this.particles);
  }

  _initActiveBeamFX() {
    const beamGeo = new THREE.CylinderGeometry(0.04, 0.09, 1.0, 10, 1, true);
    beamGeo.rotateX(Math.PI * 0.5);
    this.beamMat = new THREE.MeshBasicMaterial({
      color: '#61f592',
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.beamMesh = new THREE.Mesh(beamGeo, this.beamMat);
    this.beamMesh.visible = false;
    this.scene.add(this.beamMesh);

    this.impactLight = new THREE.PointLight('#61f592', 0, 14);
    this.scene.add(this.impactLight);
  }

  addShake(intensity) {
    this.shake = Math.min(0.45, Math.max(this.shake, intensity));
  }

  getMuzzleWorldPos(out = new THREE.Vector3()) {
    if (this.thirdPerson) {
      return out.set(this.pos.x + Math.cos(this.yaw) * 0.45, this.pos.y + 1.15, this.pos.z - Math.sin(this.yaw) * 0.45);
    }
    this.viewModelRoot.getWorldPosition(out);
    const fwd = new THREE.Vector3(0, 0, -0.58).applyQuaternion(this.camera.quaternion);
    return out.add(fwd);
  }

  emitSweepParticles(hitPoint, toolId, count = 5) {
    const tMeta = TOOLS.find((t) => t.id === toolId) || TOOLS[0];
    this.pMat.color.set(tMeta.bioBoost > 0.45 ? tMeta.color : '#e28d54');
    const isSuction = toolId === 'vacuum';

    for (let i = 0; i < count; i++) {
      const id = this.pIdx % this.pCount;
      this.pIdx++;
      const rad = Math.random() * 1.15;
      const ang = Math.random() * Math.PI * 2;
      this.pPos[id * 3] = hitPoint.x + Math.cos(ang) * rad;
      this.pPos[id * 3 + 1] = hitPoint.y + 0.1 + Math.random() * 0.25;
      this.pPos[id * 3 + 2] = hitPoint.z + Math.sin(ang) * rad;

      this.pVel[id * 3] = (Math.random() - 0.5) * 3.0;
      this.pVel[id * 3 + 1] = 1.6 + Math.random() * 2.5;
      this.pVel[id * 3 + 2] = (Math.random() - 0.5) * 3.0;
      this.pLife[id] = 0.42 + Math.random() * 0.35;
      this.pTarget[id] = isSuction ? 1 : 0;
    }
  }

  setActiveTool(toolId) {
    this.activeToolId = toolId;
    for (const k of Object.keys(this.toolModels)) {
      this.toolModels[k].visible = k === toolId;
    }
  }

  updateBeamFX(active, hitPoint, toolId) {
    if (!active || !hitPoint || (toolId !== 'vacuum' && toolId !== 'plasma' && toolId !== 'laser')) {
      this.beamMesh.visible = false;
      this.impactLight.intensity = 0;
      return;
    }

    const start = this.getMuzzleWorldPos(this._mTmp || (this._mTmp = new THREE.Vector3()));
    const dist = start.distanceTo(hitPoint);
    this.beamMesh.visible = true;
    this.beamMesh.position.lerpVectors(start, hitPoint, 0.5);
    this.beamMesh.lookAt(hitPoint);

    if (toolId === 'vacuum') {
      this.beamMat.color.set('#58e2ff');
      this.beamMat.opacity = 0.32;
      this.beamMesh.scale.set(2.8, 2.8, dist);
      this.impactLight.color.set('#58e2ff');
      this.impactLight.intensity = 3.5;
    } else if (toolId === 'plasma') {
      this.beamMat.color.set('#61f592');
      this.beamMat.opacity = 0.45;
      this.beamMesh.scale.set(3.4, 3.4, dist);
      this.impactLight.color.set('#61f592');
      this.impactLight.intensity = 5.5;
    } else {
      this.beamMat.color.set('#78d2ff');
      this.beamMat.opacity = 0.85;
      this.beamMesh.scale.set(1.2, 1.2, dist);
      this.impactLight.color.set('#ffaa52');
      this.impactLight.intensity = 8.5;
    }
    this.impactLight.position.set(hitPoint.x, hitPoint.y + 0.5, hitPoint.z);
  }

  updateParticles(dt) {
    const muzzle = this.getMuzzleWorldPos(this._pMuz || (this._pMuz = new THREE.Vector3()));
    let any = false;
    for (let i = 0; i < this.pCount; i++) {
      if (this.pLife[i] <= 0) {
        this.pPos[i * 3 + 1] = -999;
        continue;
      }
      this.pLife[i] -= dt;
      if (this.pTarget[i] === 1) {
        // Pull particle into vacuum nozzle!
        this.pPos[i * 3] += (muzzle.x - this.pPos[i * 3]) * Math.min(1, dt * 8.0);
        this.pPos[i * 3 + 1] += (muzzle.y - this.pPos[i * 3 + 1]) * Math.min(1, dt * 8.0);
        this.pPos[i * 3 + 2] += (muzzle.z - this.pPos[i * 3 + 2]) * Math.min(1, dt * 8.0);
      } else {
        this.pVel[i * 3 + 1] -= 4.8 * dt;
        this.pPos[i * 3] += this.pVel[i * 3] * dt;
        this.pPos[i * 3 + 1] += this.pVel[i * 3 + 1] * dt;
        this.pPos[i * 3 + 2] += this.pVel[i * 3 + 2] * dt;
      }
      any = true;
    }
    if (any) this.particles.geometry.attributes.position.needsUpdate = true;
  }

  update(dt, input, speedLevel, isSweeping, tankRatio, drivingVehicle) {
    this.updateParticles(dt);
    this.shake = Math.max(0, this.shake - dt * 1.4);

    const r = clamp(tankRatio, 0, 1);
    this.backpackFill.scale.y = Math.max(0.05, r);
    this.backpackFill.position.y = 1.0 + r * 0.18;
    if (r >= 0.92) this.backpackFillMat.color.set('#e05348');
    else if (r >= 0.65) this.backpackFillMat.color.set('#e7b857');
    else this.backpackFillMat.color.set('#55c78a');

    if (drivingVehicle) {
      this.mesh.visible = false;
      this.viewModelRoot.visible = false;
      this.beamMesh.visible = false;
      this.impactLight.intensity = 0;
      return;
    }

    const walkSpeed = 7.6 + (speedLevel - 1) * 1.45;
    const sprintMult = input.sprint ? 1.55 : 1.0;
    const forward = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));

    const move = new THREE.Vector3();
    if (input.forward) move.add(forward);
    if (input.backward) move.sub(forward);
    if (input.right) move.add(right);
    if (input.left) move.sub(right);
    const moving = move.lengthSq() > 0.001;
    if (moving) move.normalize().multiplyScalar(walkSpeed * sprintMult);

    this.pos.x += move.x * dt;
    this.pos.z += move.z * dt;
    const dist = Math.hypot(this.pos.x, this.pos.z);
    if (dist > PLAYABLE_RADIUS - 1.5) {
      const s = (PLAYABLE_RADIUS - 1.5) / dist;
      this.pos.x *= s;
      this.pos.z *= s;
    }

    const groundY = getTerrainHeight(this.pos.x, this.pos.z);
    if (input.jump && this.grounded) {
      this.vel.y = 6.2;
      this.grounded = false;
    } else if (input.jump && !this.grounded && speedLevel >= 2 && this.vel.y < 5.5) {
      this.vel.y += (MARS_GRAVITY + 4.8 + speedLevel * 0.9) * dt;
      this.jetpackActive = true;
    } else {
      this.jetpackActive = false;
    }

    this.vel.y -= MARS_GRAVITY * dt;
    this.pos.y += this.vel.y * dt;
    if (this.pos.y <= groundY) {
      this.pos.y = groundY;
      this.vel.y = 0;
      this.grounded = true;
    }

    this.mesh.visible = this.thirdPerson;
    this.mesh.position.copy(this.pos);
    this.mesh.rotation.y = this.yaw;

    if (moving && this.grounded) {
      this.bobTime += dt * (input.sprint ? 12 : 8.5);
      const sw = Math.sin(this.bobTime) * 0.48;
      this.leftLeg.rotation.x = sw;
      this.rightLeg.rotation.x = -sw;
      this.leftArm.rotation.x = -sw * 0.65;
    } else {
      this.leftLeg.rotation.x *= 0.85;
      this.rightLeg.rotation.x *= 0.85;
      this.leftArm.rotation.x *= 0.85;
    }

    if (isSweeping) {
      this.sweepAnim += dt * 13;
      this.rightArm.rotation.x = -0.75 + Math.sin(this.sweepAnim) * 0.25;
      this.rightArm.rotation.z = Math.cos(this.sweepAnim * 0.8) * 0.25;
    } else {
      this.rightArm.rotation.x += (-0.45 - this.rightArm.rotation.x) * 0.15;
      this.rightArm.rotation.z += (0 - this.rightArm.rotation.z) * 0.15;
    }

    const sx = (Math.random() - 0.5) * this.shake;
    const sy = (Math.random() - 0.5) * this.shake;

    if (this.thirdPerson) {
      this.viewModelRoot.visible = false;
      const camBack = 5.6;
      const camHeight = 2.7 - this.pitch * 3.0;
      const cx = this.pos.x + Math.sin(this.yaw) * camBack;
      const cz = this.pos.z + Math.cos(this.yaw) * camBack;
      const cy = Math.max(getTerrainHeight(cx, cz) + 0.9, this.pos.y + camHeight);
      this.camera.position.lerp(new THREE.Vector3(cx + sx, cy + sy, cz), Math.min(1, dt * 12));
      this.camera.lookAt(this.pos.x, this.pos.y + 1.45, this.pos.z);
    } else {
      this.viewModelRoot.visible = true;
      const bobY = moving && this.grounded ? Math.abs(Math.sin(this.bobTime)) * 0.05 : 0;
      this.camera.position.set(this.pos.x + sx, this.pos.y + this.eyeHeight + bobY + sy, this.pos.z);
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(this.pitch, this.yaw, 0, 'YXZ'));
      this.camera.quaternion.copy(q);

      const sweepX = isSweeping ? Math.sin(this.sweepAnim) * 0.08 : 0;
      const sweepY = isSweeping ? Math.abs(Math.cos(this.sweepAnim)) * 0.035 : 0;
      this.viewModelRoot.position.set(0.32 + sweepX, -0.28 - bobY * 0.6 - sweepY, -0.52 + (isSweeping ? -0.04 : 0));
      this.viewModelRoot.rotation.set(isSweeping ? -0.14 : 0, isSweeping ? Math.sin(this.sweepAnim) * 0.16 : 0, 0);
    }
  }
}
