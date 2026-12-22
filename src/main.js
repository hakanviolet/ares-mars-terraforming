import './style.css';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import {
  WORLD_CONSTANTS,
  TOOLS,
  SUIT_UPGRADES,
  VEHICLES,
  AUTOMATION,
  STRUCTURES,
  MILESTONES,
  getCostForTier,
  getPhaseForPercent,
} from './config/gameData.js';
import { createProceduralTextures } from './world/textures.js';
import { MarsTerrain, getTerrainHeight, getSectorAt, getSectorMeta } from './world/terrain.js';
import { MarsAtmosphere } from './world/atmosphere.js';
import { BaseAndProps } from './world/baseAndProps.js';
import { InteractiveWorld } from './world/interactiveWorld.js';
import { MarsVegetation } from './world/vegetation.js';
import { PlayerController } from './entities/player.js';
import { VehicleManager } from './entities/vehicles.js';
import { AutomationManager } from './entities/automation.js';
import { SoundEngine } from './systems/audio.js';
import { UIManager } from './systems/ui.js';
import { hasSavedGame, saveGameState, loadGameState, clearSavedGame } from './systems/storage.js';
import { clamp } from './world/noise.js';

function createInitialState() {
  return {
    credits: 0,
    activeTool: 'brush',
    unlockedTools: ['brush'],
    suitLevels: { tank: 0, speed: 0, value: 0, range: 0 },
    unlockedVehicles: [],
    botCounts: { marsBot: 0, aeroDrone: 0 },
    structureCounts: { fieldDepot: 0, ghgHeater: 0, iceDrill: 0, bioDome: 0 },
    fieldDepots: [],
    completedMilestones: [],
    totalCollected: 0,
    depositCount: 0,
    launchCount: 0,
    rocketProgress: 0,
    rocketTarget: 90,
    highestPhase: 1,
    cargo: 0,
    interactive: { geysers: [], relics: [] },
  };
}

class MarsGame {
  constructor() {
    this.container = document.getElementById('canvas-container');
    this.state = createInitialState();
    this.started = false;
    this.autoSweep = false;
    this.activeVehicle = null;
    this.fpsLocked = false;
    this.rightDragging = false;
    this.leftMouseDown = false;
    this.mouseNDC = new THREE.Vector2(0, 0);
    this.time = 0;
    this.saveTimer = 25;
    this.scanState = { active: false, radius: 0, alpha: 0 };
    this.useBloom = false;

    this.input = {
      forward: false,
      backward: false,
      left: false,
      right: false,
      sprint: false,
      jump: false,
      autoSweep: false,
    };

    this._initThree();
    this._initSystems();
    this._bindInput();

    this.ui.showTitleScreen(hasSavedGame());
    this.ui.buildHotbar(this.state);
    this.ui.setTodLabel(this.atmosphere.getTimeOfDayLabel());
    this.ui.setGfxLabel(this.useBloom ? 'Yüksek (Bloom)' : 'Akıcı');
    this._exposeDebugHook();

    this.lastFrame = performance.now();
    this._loop(this.lastFrame);
  }

  _initThree() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.15, 720);
    this.scene.add(this.camera);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.container.appendChild(this.renderer.domElement);

    // Detect CPU software WebGL (SwiftShader / llvmpipe) to keep software mode smooth
    let isSoftware = false;
    try {
      const gl = this.renderer.getContext();
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      if (dbg) {
        const rendererStr = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
        isSoftware = /swiftshader|llvmpipe|software/i.test(rendererStr);
      }
    } catch {
      isSoftware = false;
    }

    this.useBloom = !isSoftware;
    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.42, // selective cinematic bloom strength
      0.55,
      0.86  // high threshold so only sun, crystals, beams, flames & beacons bloom!
    );
    this.composer.addPass(this.bloomPass);
    this.composer.addPass(new OutputPass());

    this.raycaster = new THREE.Raycaster();
  }

  _initSystems() {
    this.textures = createProceduralTextures();
    this.terrain = new MarsTerrain(this.textures);
    this.scene.add(this.terrain.mesh);

    this.atmosphere = new MarsAtmosphere(this.scene, this.renderer, this.textures);
    this.base = new BaseAndProps(this.scene, this.textures);
    this.interactive = new InteractiveWorld(this.scene, this.textures);
    this.vegetation = new MarsVegetation(this.scene, this.terrain);
    this.player = new PlayerController(this.scene, this.camera, this.textures);
    this.vehicles = new VehicleManager(this.scene, this.textures);
    this.automation = new AutomationManager(this.scene, this.textures);
    this.audio = new SoundEngine();

    this.ui = new UIManager({
      onStartNew: () => this.startNewGame(),
      onContinue: () => this.continueGame(),
      onToggleModal: (id) => this.toggleModal(id),
      onRefreshShop: () => this.ui.renderShop(this.state, this._getMilestoneMetrics()),
      onRefreshMap: () => this.ui.renderBigMap(this.terrain, this._getTelemetry().waterLevel, this._getFocusPos(), this._getFocusYaw(), this.base.depots, this.automation.units, this.interactive.getWaypoints()),
      onSelectTool: (id) => this.selectTool(id),
      onBuyTool: (id) => this.buyTool(id),
      onBuySuitUpgrade: (id) => this.buySuitUpgrade(id),
      onBuyVehicle: (id) => this.buyVehicle(id),
      onMountVehicle: (id) => this.mountVehicle(id),
      onBuyBot: (id) => this.buyBot(id),
      onBuyStructure: (id) => this.buyStructure(id),
      onCycleTod: () => this.cycleTod(),
      onToggleCamera: () => this.toggleCamera(),
      onScan: () => this.triggerScan(),
      onToggleMute: () => this.toggleMute(),
      onToggleAutoSweep: () => this.toggleAutoSweep(),
      onToggleVehicle: () => this.toggleVehicle(),
      onToggleGfx: () => this.toggleGfx(),
      onFastTravel: (dep) => this.fastTravelTo(dep),
      onSaveNow: () => this.saveNow(true),
      onResetSave: () => this.resetSave(),
    });
  }

  _bindInput() {
    window.addEventListener('resize', () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
      this.composer.setSize(w, h);
      this.bloomPass.setSize(w, h);
    });

    const canvas = this.renderer.domElement;
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    canvas.addEventListener('pointerdown', (e) => {
      this.audio.init();
      this.audio.resume();
      if (!this.started || this.ui.isAnyModalOpen()) return;
      if (e.button === 0) this.leftMouseDown = true;
      if (e.button === 2) this.rightDragging = true;
    });

    window.addEventListener('pointerup', (e) => {
      if (e.button === 0) this.leftMouseDown = false;
      if (e.button === 2) this.rightDragging = false;
    });

    window.addEventListener('pointermove', (e) => {
      this.mouseNDC.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouseNDC.y = -(e.clientY / window.innerHeight) * 2 + 1;
      if (!this.started || this.ui.isAnyModalOpen()) return;
      if (this.fpsLocked || this.rightDragging) {
        const sens = 0.0024;
        this.player.yaw -= e.movementX * sens;
        this.player.pitch = clamp(this.player.pitch - e.movementY * sens, -1.15, 0.72);
      }
    });

    document.addEventListener('pointerlockchange', () => {
      this.fpsLocked = document.pointerLockElement === canvas;
      this.ui.setPointerModeText(this.fpsLocked);
    });

    window.addEventListener('keydown', (e) => {
      if (!this.started) return;
      const code = e.code;
      if (code === 'KeyW' || code === 'ArrowUp') this.input.forward = true;
      if (code === 'KeyS' || code === 'ArrowDown') this.input.backward = true;
      if (code === 'KeyA' || code === 'ArrowLeft') this.input.left = true;
      if (code === 'KeyD' || code === 'ArrowRight') this.input.right = true;
      if (code === 'ShiftLeft' || code === 'ShiftRight') this.input.sprint = true;
      if (code === 'Space') { this.input.jump = true; e.preventDefault(); }
      if (code === 'KeyQ') this.toggleAutoSweep();
      if (code === 'KeyF') this.toggleVehicle();
      if (code === 'KeyV') this.toggleCamera();
      if (code === 'KeyG') this.triggerScan();
      if (code === 'KeyT') this.cycleTod();
      if (code === 'KeyB') this.toggleModal('shop-modal');
      if (code === 'KeyM') this.toggleModal('map-modal');
      if (code === 'KeyP') this.togglePointerLock();
      if (code === 'Escape' && this.ui.isAnyModalOpen()) this.ui.closeAllModals();
      if (code.startsWith('Digit')) {
        const idx = parseInt(code.slice(5), 10) - 1;
        if (idx >= 0 && idx < TOOLS.length && this.state.unlockedTools.includes(TOOLS[idx].id)) {
          this.selectTool(TOOLS[idx].id);
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      const code = e.code;
      if (code === 'KeyW' || code === 'ArrowUp') this.input.forward = false;
      if (code === 'KeyS' || code === 'ArrowDown') this.input.backward = false;
      if (code === 'KeyA' || code === 'ArrowLeft') this.input.left = false;
      if (code === 'KeyD' || code === 'ArrowRight') this.input.right = false;
      if (code === 'ShiftLeft' || code === 'ShiftRight') this.input.sprint = false;
      if (code === 'Space') this.input.jump = false;
    });
  }

  cycleTod() {
    const res = this.atmosphere.cycleTimeOfDay();
    this.ui.setTodLabel(res.label);
    this.ui.toast(`Güneş Saati: ${res.label}`);
  }

  toggleGfx() {
    this.useBloom = !this.useBloom;
    this.ui.setGfxLabel(this.useBloom ? 'Yüksek (Bloom)' : 'Akıcı');
  }

  togglePointerLock() {
    if (this.ui.isAnyModalOpen()) return;
    if (document.pointerLockElement === this.renderer.domElement) document.exitPointerLock?.();
    else this.renderer.domElement.requestPointerLock?.();
  }

  toggleModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    if (el.classList.contains('hidden')) {
      if (document.pointerLockElement) document.exitPointerLock?.();
      this.leftMouseDown = false;
      this.rightDragging = false;
      this.ui.openModal(id);
    } else {
      this.ui.closeModal(id);
    }
    this.ui.setPointerModeText(this.fpsLocked);
  }

  startNewGame() {
    this.audio.init();
    this.audio.resume();
    this.state = createInitialState();
    this.terrain.resetMask();
    this.base.clearDynamicStructures();
    this.interactive.resetAll();
    this.vehicles.clearAll();
    this.automation.clearAll();
    this.vegetation.forceSyncAll(0, WORLD_CONSTANTS.WATER_MIN_LEVEL);
    this.activeVehicle = null;
    this.player.pos.set(0, getTerrainHeight(0, 10.5), 10.5);
    this.player.yaw = 0;
    this.player.pitch = -0.24;
    this.player.setActiveTool('brush');
    this.started = true;
    this.ui.hideTitleScreen();
    this.ui.buildHotbar(this.state);
    this.ui.setPointerModeText(false);
    this.ui.toast('Görev başladı! Önündeki kızıl yığınları ve kristalleri süpür.', 'ok');
  }

  continueGame() {
    this.audio.init();
    this.audio.resume();
    const loaded = loadGameState();
    if (!loaded) return this.startNewGame();

    this.state = Object.assign(createInitialState(), loaded.state);
    this.terrain.resetMask();
    if (loaded.maskR) this.terrain.importMaskArrays(loaded.maskR, loaded.maskG);

    this.base.clearDynamicStructures();
    (this.state.fieldDepots || []).forEach((fd) => this.base.addFieldDepot(fd.x, fd.z));
    ['ghgHeater', 'iceDrill', 'bioDome'].forEach((t) => {
      const cnt = this.state.structureCounts[t] || 0;
      for (let i = 0; i < cnt; i++) this.base.addFacility(t, i);
    });
    this.interactive.resetAll();
    this.interactive.importState(this.state.interactive);

    this.vehicles.clearAll();
    (this.state.unlockedVehicles || []).forEach((id) => this.vehicles.unlockVehicle(id));
    this.automation.clearAll();
    Object.entries(this.state.botCounts || {}).forEach(([type, cnt]) => {
      for (let i = 0; i < cnt; i++) this.automation.spawnUnit(type, this.terrain);
    });

    const tel = this._getTelemetry();
    this.vegetation.forceSyncAll(tel.terraProgress, tel.waterLevel);
    this.player.setActiveTool(this.state.activeTool);
    this.started = true;
    this.ui.hideTitleScreen();
    this.ui.buildHotbar(this.state);
    this.ui.setPointerModeText(false);
    this.ui.toast('Görev kaydından devam ediliyor.', 'ok');
  }

  saveNow(showToast = false) {
    this.state.interactive = this.interactive.exportState();
    const ok = saveGameState(this.state, this.terrain);
    if (showToast) this.ui.toast(ok ? 'Oyun kaydedildi.' : 'Kayıt başarısız.', ok ? 'ok' : 'default');
  }

  resetSave() {
    clearSavedGame();
    this.ui.closeAllModals();
    this.startNewGame();
    this.ui.toast('Kayıt sıfırlandı.');
  }

  selectTool(id) {
    if (!this.state.unlockedTools.includes(id)) return;
    this.state.activeTool = id;
    this.player.setActiveTool(id);
    this.ui.buildHotbar(this.state);
  }

  buyTool(id) {
    const meta = TOOLS.find((t) => t.id === id);
    if (!meta || this.state.unlockedTools.includes(id) || this.state.credits < meta.cost) return;
    this.state.credits -= meta.cost;
    this.state.unlockedTools.push(id);
    this.state.activeTool = id;
    this.player.setActiveTool(id);
    this.audio.playBuy();
    this.ui.buildHotbar(this.state);
    this.ui.renderShop(this.state, this._getMilestoneMetrics());
    this.ui.toast(`${meta.name} alındı ve kuşanıldı!`, 'gold');
    this.saveNow(false);
  }

  buySuitUpgrade(id) {
    const meta = SUIT_UPGRADES.find((u) => u.id === id);
    if (!meta) return;
    const lvl = this.state.suitLevels[id] || 0;
    if (lvl >= meta.values.length - 1) return;
    const cost = meta.costs[lvl + 1];
    if (this.state.credits < cost) return;
    this.state.credits -= cost;
    this.state.suitLevels[id] = lvl + 1;
    this.audio.playBuy();
    this.ui.renderShop(this.state, this._getMilestoneMetrics());
    this.ui.toast(`${meta.name} → Sv. ${lvl + 2}`, 'gold');
    this.saveNow(false);
  }

  buyVehicle(id) {
    const meta = VEHICLES.find((v) => v.id === id);
    if (!meta || this.state.unlockedVehicles.includes(id) || this.state.credits < meta.cost) return;
    this.state.credits -= meta.cost;
    this.state.unlockedVehicles.push(id);
    this.vehicles.unlockVehicle(id);
    this.audio.playBuy();
    this.ui.renderShop(this.state, this._getMilestoneMetrics());
    this.ui.toast(`${meta.name} garajda hazır! (F ile bin)`, 'gold');
    this.saveNow(false);
  }

  mountVehicle(id) {
    const v = this.vehicles.vehicles.get(id);
    if (!v) return;
    this.activeVehicle = v;
    this.ui.closeAllModals();
    this.ui.toast(`${v.meta.name} sürülüyor. (İnmek için F)`);
  }

  buyBot(id) {
    const meta = AUTOMATION.find((a) => a.id === id);
    if (!meta) return;
    const cnt = this.state.botCounts[id] || 0;
    if (cnt >= meta.maxCount) return;
    const cost = getCostForTier(meta.baseCost, meta.costScale, cnt);
    if (this.state.credits < cost) return;
    this.state.credits -= cost;
    this.state.botCounts[id] = cnt + 1;
    this.automation.spawnUnit(id, this.terrain);
    this.audio.playBuy();
    this.ui.renderShop(this.state, this._getMilestoneMetrics());
    this.ui.toast(`${meta.name} konuşlandırıldı!`, 'ok');
    this.saveNow(false);
  }

  buyStructure(id) {
    const meta = STRUCTURES.find((s) => s.id === id);
    if (!meta) return;
    const cnt = this.state.structureCounts[id] || 0;
    if (cnt >= meta.maxCount) return;
    const cost = getCostForTier(meta.baseCost, meta.costScale, cnt);
    if (this.state.credits < cost) return;
    this.state.credits -= cost;
    this.state.structureCounts[id] = cnt + 1;
    if (meta.placeable) {
      const fp = this._getFocusPos();
      const yaw = this._getFocusYaw();
      const px = clamp(fp.x - Math.sin(yaw) * 4.5, -96, 96);
      const pz = clamp(fp.z - Math.cos(yaw) * 4.5, -96, 96);
      this.base.addFieldDepot(px, pz);
      this.state.fieldDepots.push({ x: px, z: pz });
      this.ui.toast('Mobil Saha Deposu kuruldu!', 'ok');
    } else {
      this.base.addFacility(id, cnt);
      this.ui.toast(`${meta.name} inşa edildi (+${meta.terraBonus}%)!`, 'ok');
    }
    this.audio.playBuy();
    this.ui.renderShop(this.state, this._getMilestoneMetrics());
    this.saveNow(false);
  }

  toggleCamera() {
    this.player.thirdPerson = !this.player.thirdPerson;
    this.ui.toast(this.player.thirdPerson ? '3. şahıs kamera' : '1. şahıs kamera');
  }

  toggleAutoSweep() {
    this.autoSweep = !this.autoSweep;
    this.input.autoSweep = this.autoSweep;
    this.ui.toast(this.autoSweep ? 'Oto-Süpürge açık' : 'Oto-Süpürge kapalı');
  }

  toggleVehicle() {
    if (this.activeVehicle) {
      const v = this.activeVehicle;
      this.player.pos.set(v.pos.x + 2.8, getTerrainHeight(v.pos.x + 2.8, v.pos.z), v.pos.z);
      this.player.yaw = v.yaw;
      this.activeVehicle = null;
      this.ui.toast('Araçtan inildi.');
      return;
    }
    const near = this.vehicles.getNearestVehicle(this.player.pos.x, this.player.pos.z, 7.5);
    if (near) {
      this.activeVehicle = near;
      this.ui.toast(`${near.meta.name} sürülüyor!`);
    } else if (this.vehicles.vehicles.size > 0) {
      this.activeVehicle = this.vehicles.vehicles.values().next().value;
      this.ui.toast(`${this.activeVehicle.meta.name} devreye alındı!`);
    } else {
      this.ui.toast('Önce mağazadan bir rover açın (B).');
    }
  }

  toggleMute() {
    const next = !this.audio.muted;
    this.audio.setMuted(next);
    this.ui.setMuteIcon(next);
  }

  triggerScan() {
    this.audio.init();
    this.audio.playScanPing();
    this.terrain.uniforms.uScanOrigin.value.copy(this._getFocusPos());
    this.scanState = { active: true, radius: 0, alpha: 1.0 };
  }

  fastTravelTo(depot) {
    const tx = depot.x;
    const tz = depot.z + (depot.isBase ? 8 : 5);
    const ty = getTerrainHeight(tx, tz);
    if (this.activeVehicle) {
      this.activeVehicle.pos.set(tx, ty, tz);
      this.activeVehicle.speed = 0;
    } else {
      this.player.pos.set(tx, ty, tz);
      this.player.vel.set(0, 0, 0);
    }
    this.ui.toast(`${depot.name} noktasına intikal edildi.`);
  }

  _getFocusPos() { return this.activeVehicle ? this.activeVehicle.pos : this.player.pos; }
  _getFocusYaw() { return this.activeVehicle ? this.activeVehicle.yaw : this.player.yaw; }
  _getTankCap() { return SUIT_UPGRADES[0].values[this.state.suitLevels.tank || 0]; }
  _getRelicBuffs() { return this.interactive.getCounts().buffs; }
  _getCreditValueMult() {
    const base = SUIT_UPGRADES[2].values[this.state.suitLevels.value || 0];
    return base * (this._getRelicBuffs().includes('value') ? 1.2 : 1.0);
  }
  _getRangeMult() {
    const base = SUIT_UPGRADES[3].values[this.state.suitLevels.range || 0] / 100;
    return base * (this._getRelicBuffs().includes('power') ? 1.2 : 1.0);
  }

  _getTelemetry() {
    const cleanRatio = this.terrain.getGlobalCleanRatio();
    const geysers = this.interactive.getCounts().geyserCount;
    const facilityBonus =
      (this.state.structureCounts.ghgHeater || 0) * 0.045 +
      (this.state.structureCounts.iceDrill || 0) * 0.05 +
      (this.state.structureCounts.bioDome || 0) * 0.06 +
      geysers * 0.04;

    const terraProgress = clamp(cleanRatio * 0.85 + facilityBonus, 0, 1);
    const terraPercent = terraProgress * 100;
    const tempC = -63.0 + terraProgress * 79.5;
    const pressureMbar = 6.0 + Math.pow(terraProgress, 1.35) * 1007.0;
    const o2Pct = 0.13 + Math.pow(terraProgress, 1.55) * 20.87;
    const iceBoost = (this.state.structureCounts.iceDrill || 0) * 0.04 + geysers * 0.03;
    const waterT = clamp((terraProgress + iceBoost - 0.36) / 0.50, 0, 1);
    const waterLevel = WORLD_CONSTANTS.WATER_MIN_LEVEL + waterT * (WORLD_CONSTANTS.WATER_MAX_LEVEL - WORLD_CONSTANTS.WATER_MIN_LEVEL);

    let waterLabel = 'Buzul';
    if (waterT > 0.72) waterLabel = 'Denizler';
    else if (waterT > 0.35) waterLabel = 'Göller';
    else if (waterT > 0.05) waterLabel = 'Erime';

    return { terraProgress, terraPercent, tempC, pressureMbar, o2Pct, waterLevel, waterLabel, cleanRatio };
  }

  _getMilestoneMetrics() {
    const tel = this._getTelemetry();
    const ic = this.interactive.getCounts();
    return {
      totalCollected: this.state.totalCollected,
      depositCount: this.state.depositCount,
      launchCount: this.state.launchCount,
      toolLevel: this.state.unlockedTools.length - 1,
      terraPercent: tel.terraPercent,
      geyserCount: ic.geyserCount,
      relicCount: ic.relicCount,
      vehicleCount: this.state.unlockedVehicles.length,
      botCount: (this.state.botCounts.marsBot || 0) + (this.state.botCounts.aeroDrone || 0),
      facilityCount: (this.state.structureCounts.ghgHeater || 0) + (this.state.structureCounts.iceDrill || 0) + (this.state.structureCounts.bioDome || 0),
      bestSector: this.terrain.getBestSectorPercent(),
    };
  }

  _onInteractiveEvent(ev) {
    if (ev.type === 'pile') {
      this.state.credits += ev.credits;
      const cap = this._getTankCap();
      this.state.cargo = Math.min(cap, this.state.cargo + ev.kg);
      this.state.totalCollected += ev.kg;
      this.audio.playComboChime(ev.combo);
      this.ui.spawnFloatingPopup(this.camera, ev.pos, ev.combo >= 2 ? `+${ev.credits} ₡ · ×${ev.combo}` : `+${ev.credits} ₡`, '#ffd166');
    } else if (ev.type === 'geode') {
      this.state.credits += ev.credits;
      this.audio.playCrystal();
      this.player.addShake(0.14);
      const col = ev.geodeType === 'ice' ? '#6ae8ff' : '#ffd166';
      const label = ev.geodeType === 'ice' ? `BUZ +${ev.credits} ₡` : `İLMENİT +${ev.credits} ₡`;
      this.ui.spawnFloatingPopup(this.camera, ev.pos, label, col);
      this.ui.toast(`${ev.geodeType === 'ice' ? 'Su Buzu' : 'İlmenit'} kristali toplandı (+${ev.credits} ₡)!`, 'gold');
    } else if (ev.type === 'geyser') {
      this.state.credits += ev.credits;
      this.audio.playRumble();
      this.audio.playPhaseChord();
      this.player.addShake(0.32);
      this.ui.spawnFloatingPopup(this.camera, ev.pos, `GAYZER AKTİF! +${ev.credits} ₡`, '#6ae8ff');
      this.ui.toast(`${ev.name} açıldı! +4% Dünyalaştırma!`, 'ok');
      this.saveNow(false);
    } else if (ev.type === 'relic') {
      this.state.credits += ev.credits;
      this.audio.playPhaseChord();
      this.player.addShake(0.22);
      this.ui.spawnFloatingPopup(this.camera, ev.pos, `${ev.buff}! +${ev.credits} ₡`, '#52f0c8');
      this.ui.toast(`${ev.name} kurtarıldı! Kalıcı Bonus: ${ev.buff}`, 'gold');
      this.saveNow(false);
    }
  }

  _checkMilestonesAndPhases(tel) {
    const phase = getPhaseForPercent(tel.terraPercent);
    if (phase.id > this.state.highestPhase) {
      this.state.highestPhase = phase.id;
      this.audio.playPhaseChord();
      this.ui.showPhaseBanner(phase);
    }
    const metrics = this._getMilestoneMetrics();
    for (const m of MILESTONES) {
      if (this.state.completedMilestones.includes(m.id)) continue;
      if ((metrics[m.type] || 0) >= m.target) {
        this.state.completedMilestones.push(m.id);
        this.state.credits += m.reward;
        this.audio.playPhaseChord();
        this.ui.toast(`Görev Tamam: ${m.title} (+${m.reward} ₡)`, 'gold');
      }
    }
  }

  _handleSweeping(dt) {
    const wantSweep = (this.leftMouseDown || this.autoSweep) && !this.ui.isAnyModalOpen() && !this.activeVehicle;
    const tool = TOOLS.find((t) => t.id === this.state.activeTool) || TOOLS[0];
    const rangeMult = this._getRangeMult();
    const radius = tool.radius * rangeMult;
    const maxRange = 13.0 + rangeMult * 2.5;

    const ndc = this.fpsLocked ? new THREE.Vector2(0, 0) : this.mouseNDC;
    this.raycaster.setFromCamera(ndc, this.camera);
    const hitMaxDist = maxRange + (this.player.thirdPerson ? 7 : 3.5);
    const hitPoint = this.terrain.raymarchHeight(this.raycaster.ray, hitMaxDist, this._hitTmp || (this._hitTmp = new THREE.Vector3()));

    if (hitPoint && !this.activeVehicle && !this.ui.isAnyModalOpen()) {
      this.terrain.uniforms.uBrushActive.value = 1.0;
      this.terrain.uniforms.uBrushPos.value.copy(hitPoint);
      this.terrain.uniforms.uBrushRadius.value = radius;
      this.terrain.uniforms.uBrushColor.value.set(tool.color);
    } else {
      this.terrain.uniforms.uBrushActive.value = 0.0;
    }

    const tankCap = this._getTankCap();
    let activeSweeping = false;

    if (wantSweep && hitPoint) {
      // Interact with 3D dust piles, glowing geodes, ice geysers, and buried relics!
      this.interactive.interactAt(hitPoint, radius, tool.power * rangeMult, dt, this.player.pos, (ev) => this._onInteractiveEvent(ev));

      if (this.state.cargo < tankCap) {
        const res = this.terrain.cleanCircle(hitPoint.x, hitPoint.z, radius, tool.power * rangeMult, tool.bioBoost, dt);
        const gained = res.kgCollected * tool.collectMult;
        if (gained > 0.0001) {
          const added = Math.min(tankCap - this.state.cargo, gained);
          this.state.cargo += added;
          this.state.totalCollected += added;
        }
        activeSweeping = true;
        this.player.emitSweepParticles(hitPoint, tool.id, tool.id === 'laser' ? 7 : 4);
      }
    }

    this.player.updateBeamFX(activeSweeping, hitPoint, tool.id);
    return activeSweeping;
  }

  _addRocketProgress(kg) {
    this.state.rocketProgress += kg;
    if (this.state.rocketProgress >= this.state.rocketTarget) {
      this.state.rocketProgress -= this.state.rocketTarget;
      this.state.launchCount += 1;
      const bonus = 180 + this.state.launchCount * 75;
      this.state.rocketTarget = Math.round(this.state.rocketTarget * 1.38);
      this.state.credits += bonus;
      this.base.triggerRocketLaunch();
      this.audio.playRumble();
      this.player.addShake(0.28);
      this.ui.spawnFloatingPopup(this.camera, { x: 10.5, y: 8.0, z: -13.5 }, `ROKET SEVKİYATI +${bonus} ₡!`, '#ffba42');
      this.ui.toast(`Kargo Roketi Fırlatıldı! Sevkiyat primi: +${bonus} ₡`, 'gold');
    }
  }

  _handleDeposits(dt) {
    const pos = this._getFocusPos();
    const { depot, dist } = this.base.getNearestDepot(pos.x, pos.z);
    const inPad = dist <= depot.radius;
    const isVeh = Boolean(this.activeVehicle);
    const currentCargo = isVeh ? this.activeVehicle.cargo : this.state.cargo;
    const isTransferring = inPad && currentCargo > 0.05;

    this.base.updateDepositStream(dt, isTransferring && depot.isBase, pos, depot);

    if (isTransferring) {
      const rate = Math.max(45, currentCargo * 2.8) * dt;
      const take = Math.min(currentCargo, rate);
      if (isVeh) this.activeVehicle.cargo -= take;
      else this.state.cargo -= take;

      const secMeta = getSectorMeta(getSectorAt(pos.x, pos.z));
      const earn = take * WORLD_CONSTANTS.BASE_CREDIT_PER_KG * this._getCreditValueMult() * secMeta.creditMult;
      this.state.credits += earn;
      this._addRocketProgress(take);

      if ((isVeh ? this.activeVehicle.cargo : this.state.cargo) <= 0.06) {
        if (isVeh) this.activeVehicle.cargo = 0;
        else this.state.cargo = 0;
        this.state.depositCount += 1;
        this.ui.toast('Teslimat tamamlandı!', 'ok');
      }
      this.base.triggerDepositEffect();
      this.audio.playDepositTick(currentCargo / (isVeh ? this.activeVehicle.meta.tankCap : this._getTankCap()));
    }

    if (isTransferring) return 'Sabatier İşleme: Regolit dönüştürülüyor...';
    if (!isVeh) {
      const nearV = this.vehicles.getNearestVehicle(pos.x, pos.z, 7.0);
      if (nearV) return `[F] ${nearV.meta.name} aracına bin`;
      if (this.state.cargo >= this._getTankCap() * 0.92) return 'Tank doldu! Yeşil ışıklı Sabatier Deposuna dönün.';
    } else if (this.activeVehicle.cargo >= this.activeVehicle.meta.tankCap * 0.92) {
      return 'Araç tankı doldu! Teslimat için depoya sürün.';
    }
    return '';
  }

  _renderFrame() {
    if (this.useBloom) this.composer.render();
    else this.renderer.render(this.scene, this.camera);
  }

  _loop(now) {
    requestAnimationFrame((t) => this._loop(t));
    const dt = Math.min(0.05, (now - this.lastFrame) / 1000);
    this.lastFrame = now;
    this.time += dt;

    const tel = this._getTelemetry();
    const night = this.atmosphere.getNightFactor();

    this.terrain.uniforms.uTime.value = this.time;
    this.terrain.uniforms.uTerraProgress.value = tel.terraProgress;
    this.terrain.uniforms.uWaterLevel.value = tel.waterLevel;
    this.terrain.uniforms.uTempNorm.value = clamp((tel.tempC + 63) / 80, 0, 1);

    if (this.scanState.active) {
      this.scanState.radius += dt * 44;
      this.scanState.alpha = Math.max(0, 1.0 - this.scanState.radius / 118);
      this.terrain.uniforms.uScanRadius.value = this.scanState.radius;
      this.terrain.uniforms.uScanAlpha.value = this.scanState.alpha;
      if (this.scanState.alpha <= 0.01) this.scanState.active = false;
    }

    if (!this.started) {
      // Cinematic rotating hero shot framing Jezero Base, Hologram Globe, Cargo Rocket & glowing crystals!
      const ang = this.time * 0.14 + 0.55;
      const rad = 28;
      this.camera.position.set(Math.cos(ang) * rad, 11.8 + Math.sin(ang * 0.7) * 1.6, Math.sin(ang) * rad - 4);
      this.camera.lookAt(0, 3.2, -5.5);
      this.atmosphere.update(dt, 0.06, WORLD_CONSTANTS.WATER_MIN_LEVEL, new THREE.Vector3(0, 2, 0), 0);
      this.base.update(dt, this.time, 0.06, night);
      this.interactive.update(dt, this.time);
      this._renderFrame();
      return;
    }

    const sweeping = this._handleSweeping(dt);
    let drivingSpeed = 0;

    if (this.activeVehicle) {
      const vRes = this.vehicles.updateActiveVehicle(dt, this.activeVehicle, this.input, this.camera, this.terrain, night);
      if (vRes.collectedKg > 0) this.state.totalCollected += vRes.collectedKg;
      // Vehicle sweeping also smashes dust piles & crystals!
      if (Math.abs(this.activeVehicle.speed) > 0.4) {
        this.interactive.interactAt(this.activeVehicle.pos, this.activeVehicle.meta.sweepWidth * 0.55, this.activeVehicle.meta.power, dt, this.activeVehicle.pos, (ev) => this._onInteractiveEvent(ev));
      }
      drivingSpeed = Math.abs(this.activeVehicle.speed);
    } else {
      this.vehicles.updateIdle(dt, night);
      this.player.update(dt, this.input, (this.state.suitLevels.speed || 0) + 1, sweeping, this.state.cargo / this._getTankCap(), false);
    }

    const droneMult = this._getRelicBuffs().includes('drone') ? 1.25 : 1.0;
    this.automation.update(dt, this.terrain, this.base, (amount, _type, depot) => {
      const secMeta = getSectorMeta(getSectorAt(depot.x, depot.z));
      this.state.credits += amount * WORLD_CONSTANTS.BASE_CREDIT_PER_KG * this._getCreditValueMult() * secMeta.creditMult;
      this.state.totalCollected += amount;
      this._addRocketProgress(amount);
      this.base.triggerDepositEffect();
    }, droneMult);

    this.terrain.updateBioGrowth(dt, tel.terraProgress, tel.waterLevel, this.state.structureCounts.bioDome || 0);
    this.vegetation.update(dt, this.time, tel.terraProgress, tel.waterLevel);

    const focusPos = this._getFocusPos();
    this.atmosphere.update(dt, tel.terraProgress, tel.waterLevel, focusPos, this.state.structureCounts.ghgHeater || 0);
    this.base.update(dt, this.time, tel.terraProgress, night);
    this.interactive.update(dt, this.time);

    const promptText = this._handleDeposits(dt);
    this._checkMilestonesAndPhases(tel);
    this.audio.updateContinuous(dt, sweeping, this.state.activeTool, tel.terraProgress, drivingSpeed);

    const sectorId = getSectorAt(focusPos.x, focusPos.z);
    const sectorMeta = getSectorMeta(sectorId);
    const sectorPct = this.terrain.getSectorCleanPercent(sectorId);
    const metrics = this._getMilestoneMetrics();
    const activeMilestone = MILESTONES.find((m) => !this.state.completedMilestones.includes(m.id)) || null;
    const waypoints = this.interactive.getWaypoints();
    if ((this.activeVehicle ? this.activeVehicle.cargo : this.state.cargo) >= this._getTankCap() * 0.88) {
      waypoints.push({ id: 'base_dep', label: 'Sabatier Deposu', kind: 'depot', x: 0, y: 5.5, z: -4, pct: 0 });
    }

    this.ui.updateHUD(
      this.state,
      tel,
      sectorMeta,
      sectorPct,
      activeMilestone,
      activeMilestone ? metrics[activeMilestone.type] || 0 : 0,
      this.activeVehicle ? this.activeVehicle.cargo : this.state.cargo,
      this.activeVehicle ? this.activeVehicle.meta.tankCap : this._getTankCap(),
      Boolean(this.activeVehicle),
      this.autoSweep,
      this.interactive.combo,
      this.state.rocketProgress,
      this.state.rocketTarget,
      promptText
    );
    this.ui.updateWorldMarkers(this.camera, waypoints, focusPos);
    this.ui.updateMinimap(dt, this.terrain, tel.waterLevel, focusPos, this._getFocusYaw(), this.base.depots, this.automation.units, waypoints);

    this.saveTimer -= dt;
    if (this.saveTimer <= 0) { this.saveTimer = 25; this.saveNow(false); }

    this._renderFrame();
  }

  _exposeDebugHook() {
    window.__MARS_GAME__ = {
      getTelemetry: () => this._getTelemetry(),
      getState: () => ({ ...this.state }),
      grantCredits: (amt) => { this.state.credits += amt; },
      launchRocket: () => this.base.triggerRocketLaunch(),
      previewPhase: (ratio) => {
        this.terrain.boostCleanRegion(ratio);
        const tel = this._getTelemetry();
        this.vegetation.forceSyncAll(tel.terraProgress, tel.waterLevel);
        this.atmosphere.update(0.016, tel.terraProgress, tel.waterLevel, this._getFocusPos(), 2);
        return tel;
      },
    };
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new MarsGame();
});
