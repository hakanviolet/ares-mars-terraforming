import {
  TOOLS,
  SUIT_UPGRADES,
  VEHICLES,
  AUTOMATION,
  STRUCTURES,
  SECTORS,
  MILESTONES,
  WORLD_CONSTANTS,
  getCostForTier,
  getPhaseForPercent,
} from '../config/gameData.js';
import * as THREE from 'three';

export class UIManager {
  constructor(callbacks) {
    this.cb = callbacks;
    this.activeTab = 'tools';
    this.minimapTimer = 0;
    this._projVec = new THREE.Vector3();
    this._markerNodes = new Map();

    this.el = {
      titleOverlay: document.getElementById('title-overlay'),
      btnStart: document.getElementById('btn-start'),
      btnContinue: document.getElementById('btn-continue'),
      hud: document.getElementById('hud'),
      crosshair: document.getElementById('crosshair'),
      worldMarkers: document.getElementById('world-markers'),
      floatingPopups: document.getElementById('floating-popups'),
      sectorName: document.getElementById('sector-name'),
      sectorPct: document.getElementById('sector-pct'),
      sectorBar: document.getElementById('sector-bar-fill'),
      missionTitle: document.getElementById('mission-title'),
      missionDesc: document.getElementById('mission-desc'),
      missionReward: document.getElementById('mission-reward'),
      missionBar: document.getElementById('mission-bar-fill'),
      missionProg: document.getElementById('mission-progress-text'),
      rocketVal: document.getElementById('rocket-val'),
      rocketBar: document.getElementById('rocket-bar-fill'),
      phaseLabel: document.getElementById('phase-label'),
      terraPct: document.getElementById('terra-pct'),
      terraBar: document.getElementById('terra-bar-fill'),
      telTemp: document.getElementById('tel-temp'),
      telPress: document.getElementById('tel-press'),
      telO2: document.getElementById('tel-o2'),
      telWater: document.getElementById('tel-water'),
      creditsVal: document.getElementById('credits-val'),
      tankTitle: document.getElementById('tank-title'),
      comboBadge: document.getElementById('combo-badge'),
      tankStatus: document.getElementById('tank-status'),
      tankVal: document.getElementById('tank-val'),
      tankBar: document.getElementById('tank-bar-fill'),
      toolSlots: document.getElementById('tool-slots'),
      btnAutoSweep: document.getElementById('btn-auto-sweep'),
      btnVehicle: document.getElementById('btn-vehicle'),
      btnShop: document.getElementById('btn-shop'),
      btnMap: document.getElementById('btn-map'),
      btnTod: document.getElementById('btn-tod'),
      todBadge: document.getElementById('tod-badge'),
      btnCam: document.getElementById('btn-cam'),
      btnScan: document.getElementById('btn-scan'),
      btnMute: document.getElementById('btn-mute'),
      btnHelp: document.getElementById('btn-help'),
      btnGfx: document.getElementById('btn-gfx'),
      contextPrompt: document.getElementById('context-prompt'),
      controlModeHint: document.getElementById('control-mode-hint'),
      phaseBanner: document.getElementById('phase-banner'),
      pbKicker: document.getElementById('pb-kicker'),
      pbTitle: document.getElementById('pb-title'),
      pbDesc: document.getElementById('pb-desc'),
      toastContainer: document.getElementById('toast-container'),
      shopModal: document.getElementById('shop-modal'),
      shopCredits: document.getElementById('shop-credits'),
      shopContent: document.getElementById('shop-content'),
      mapModal: document.getElementById('map-modal'),
      bigMapCanvas: document.getElementById('big-map-canvas'),
      mapSectorList: document.getElementById('map-sector-list'),
      fastTravelList: document.getElementById('fast-travel-list'),
      helpModal: document.getElementById('help-modal'),
      btnSaveNow: document.getElementById('btn-save-now'),
      btnResetSave: document.getElementById('btn-reset-save'),
      minimapCanvas: document.getElementById('minimap-canvas'),
    };

    this.miniCtx = this.el.minimapCanvas.getContext('2d');
    this.bigCtx = this.el.bigMapCanvas.getContext('2d');
    this._miniImg = document.createElement('canvas');
    this._miniImg.width = WORLD_CONSTANTS.MASK_RES;
    this._miniImg.height = WORLD_CONSTANTS.MASK_RES;
    this._miniImgCtx = this._miniImg.getContext('2d');
    this._miniImgData = this._miniImgCtx.createImageData(WORLD_CONSTANTS.MASK_RES, WORLD_CONSTANTS.MASK_RES);

    this._bindEvents();
  }

  _bindEvents() {
    this.el.btnStart.addEventListener('click', () => this.cb.onStartNew());
    this.el.btnContinue.addEventListener('click', () => this.cb.onContinue());
    this.el.btnShop.addEventListener('click', () => this.cb.onToggleModal('shop-modal'));
    this.el.btnMap.addEventListener('click', () => this.cb.onToggleModal('map-modal'));
    this.el.btnHelp.addEventListener('click', () => this.cb.onToggleModal('help-modal'));
    this.el.btnTod.addEventListener('click', () => this.cb.onCycleTod());
    this.el.btnCam.addEventListener('click', () => this.cb.onToggleCamera());
    this.el.btnScan.addEventListener('click', () => this.cb.onScan());
    this.el.btnMute.addEventListener('click', () => this.cb.onToggleMute());
    this.el.btnAutoSweep.addEventListener('click', () => this.cb.onToggleAutoSweep());
    this.el.btnVehicle.addEventListener('click', () => this.cb.onToggleVehicle());
    this.el.btnGfx.addEventListener('click', () => this.cb.onToggleGfx());
    this.el.btnSaveNow.addEventListener('click', () => this.cb.onSaveNow());
    this.el.btnResetSave.addEventListener('click', () => this.cb.onResetSave());

    document.querySelectorAll('[data-close]').forEach((el) => {
      el.addEventListener('click', () => this.closeModal(el.getAttribute('data-close')));
    });

    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeTab = btn.getAttribute('data-tab');
        this.cb.onRefreshShop();
      });
    });
  }

  showTitleScreen(hasSave) {
    this.el.titleOverlay.classList.remove('hidden');
    this.el.hud.classList.add('hidden');
    this.el.crosshair.classList.remove('visible');
    this.el.worldMarkers.innerHTML = '';
    this._markerNodes.clear();
    this.el.btnContinue.classList.toggle('hidden', !hasSave);
  }

  hideTitleScreen() {
    this.el.titleOverlay.classList.add('hidden');
    this.el.hud.classList.remove('hidden');
  }

  isAnyModalOpen() {
    return (
      !this.el.shopModal.classList.contains('hidden') ||
      !this.el.mapModal.classList.contains('hidden') ||
      !this.el.helpModal.classList.contains('hidden')
    );
  }

  openModal(id) {
    this.closeAllModals();
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');
    if (id === 'shop-modal') this.cb.onRefreshShop();
    if (id === 'map-modal') this.cb.onRefreshMap();
  }

  closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  }

  closeAllModals() {
    this.el.shopModal.classList.add('hidden');
    this.el.mapModal.classList.add('hidden');
    this.el.helpModal.classList.add('hidden');
  }

  setMuteIcon(muted) {
    this.el.btnMute.textContent = muted ? '🔇' : '🔊';
  }

  setTodLabel(label) {
    this.el.todBadge.textContent = label;
  }

  setGfxLabel(label) {
    this.el.btnGfx.textContent = `Grafik: ${label}`;
  }

  setPointerModeText(fpsLocked) {
    this.el.crosshair.classList.toggle('visible', fpsLocked && !this.isAnyModalOpen());
    this.el.controlModeHint.innerHTML = fpsLocked
      ? 'FPS Modu Aktif: <b>ESC</b> Fareyi Serbest Bırak · <b>Sol Tık</b> Süpür · <b>T</b> Güneş Saati'
      : 'Serbest İmleç: <b>Sol Tık</b> Süpür · <b>Sağ Tık Sürükle</b> Bakış · <b>T</b> Güneş Saati · <b>P</b> FPS Kilidi';
  }

  buildHotbar(state) {
    this.el.toolSlots.innerHTML = '';
    TOOLS.forEach((tool) => {
      const unlocked = state.unlockedTools.includes(tool.id);
      const active = state.activeTool === tool.id;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `tool-slot${active ? ' active' : ''}${unlocked ? '' : ' locked'}`;
      btn.title = unlocked ? `${tool.name} (${tool.key})` : `${tool.name} — Mağazadan aç (${tool.cost} ₡)`;
      btn.innerHTML = `<span class="hk">${tool.key}</span><span class="an">${tool.short}</span>`;
      btn.addEventListener('click', () => {
        if (unlocked) this.cb.onSelectTool(tool.id);
        else this.openModal('shop-modal');
      });
      this.el.toolSlots.appendChild(btn);
    });
  }

  updateHUD(state, telemetry, sectorMeta, sectorPct, activeMilestone, milestoneVal, cargo, tankCap, isVehicle, autoSweep, combo, rocketProg, rocketTarget, promptText) {
    const phase = getPhaseForPercent(telemetry.terraPercent);
    document.documentElement.style.setProperty('--accent', phase.accent);

    this.el.sectorName.textContent = sectorMeta.name;
    this.el.sectorPct.textContent = `${sectorPct.toFixed(1)}%`;
    this.el.sectorBar.style.width = `${Math.min(100, sectorPct)}%`;

    this.el.rocketVal.textContent = `${Math.floor(rocketProg)} / ${Math.round(rocketTarget)} kg`;
    this.el.rocketBar.style.width = `${Math.min(100, (rocketProg / rocketTarget) * 100)}%`;

    this.el.phaseLabel.textContent = phase.short;
    this.el.terraPct.textContent = `${telemetry.terraPercent.toFixed(1)}%`;
    this.el.terraBar.style.width = `${Math.min(100, telemetry.terraPercent)}%`;

    this.el.telTemp.textContent = `${telemetry.tempC >= 0 ? '+' : ''}${telemetry.tempC.toFixed(1)}°C`;
    this.el.telPress.textContent = `${Math.round(telemetry.pressureMbar)} mbar`;
    this.el.telO2.textContent = `${telemetry.o2Pct.toFixed(2)}%`;
    this.el.telWater.textContent = telemetry.waterLabel;

    this.el.creditsVal.textContent = `${Math.floor(state.credits).toLocaleString('tr-TR')} ₡`;

    if (activeMilestone) {
      this.el.missionTitle.textContent = activeMilestone.title;
      this.el.missionDesc.textContent = activeMilestone.desc;
      this.el.missionReward.textContent = `+${activeMilestone.reward} ₡`;
      const mp = Math.min(100, (milestoneVal / activeMilestone.target) * 100);
      this.el.missionBar.style.width = `${mp}%`;
      this.el.missionProg.textContent = `${Math.min(activeMilestone.target, Math.floor(milestoneVal))} / ${activeMilestone.target}`;
    } else {
      this.el.missionTitle.textContent = 'Tüm Görevler Tamamlandı!';
      this.el.missionDesc.textContent = 'Mars artık yaşanabilir mavi bir dünya.';
      this.el.missionReward.textContent = '★';
      this.el.missionBar.style.width = '100%';
      this.el.missionProg.textContent = '100%';
    }

    const ratio = tankCap > 0 ? Math.min(1, cargo / tankCap) : 0;
    this.el.tankTitle.textContent = isVehicle ? 'ARAÇ TANKI' : 'REGOLİT TANKI';
    this.el.tankVal.textContent = `${cargo.toFixed(1)} / ${tankCap} kg`;
    this.el.tankBar.style.width = `${ratio * 100}%`;
    this.el.tankStatus.classList.toggle('hidden', ratio < 0.88);
    if (combo >= 2) {
      this.el.comboBadge.textContent = `COMBO ×${combo}`;
      this.el.comboBadge.classList.remove('hidden');
    } else {
      this.el.comboBadge.classList.add('hidden');
    }

    this.el.btnAutoSweep.classList.toggle('active', autoSweep);
    this.el.btnVehicle.classList.toggle('active', isVehicle);

    if (promptText) {
      this.el.contextPrompt.textContent = promptText;
      this.el.contextPrompt.classList.remove('hidden');
    } else {
      this.el.contextPrompt.classList.add('hidden');
    }
  }

  updateWorldMarkers(camera, waypoints, focusPos) {
    if (this.isAnyModalOpen()) {
      this.el.worldMarkers.style.opacity = '0';
      return;
    }
    this.el.worldMarkers.style.opacity = '1';
    const w = window.innerWidth;
    const h = window.innerHeight;
    const activeIds = new Set();

    for (const wp of waypoints) {
      const dist = Math.hypot(wp.x - focusPos.x, wp.z - focusPos.z);
      if (wp.kind !== 'depot' && dist > 92) continue;

      this._projVec.set(wp.x, wp.y, wp.z).project(camera);
      if (this._projVec.z > 1 || this._projVec.z < -1) continue;

      const sx = (this._projVec.x * 0.5 + 0.5) * w;
      const sy = (-this._projVec.y * 0.5 + 0.5) * h;
      if (sx < 40 || sx > w - 40 || sy < 90 || sy > h - 120) continue;

      activeIds.add(wp.id);
      let node = this._markerNodes.get(wp.id);
      if (!node) {
        node = document.createElement('div');
        node.className = `w-marker ${wp.kind}`;
        node.innerHTML = `<span class="wm-diamond"></span><span class="wm-label"></span>`;
        this.el.worldMarkers.appendChild(node);
        this._markerNodes.set(wp.id, node);
      }
      node.style.left = `${sx}px`;
      node.style.top = `${sy}px`;
      const pctStr = wp.pct > 0 ? ` · ${wp.pct}%` : '';
      node.querySelector('.wm-label').textContent = `${wp.label} · ${Math.round(dist)}m${pctStr}`;
    }

    for (const [id, node] of this._markerNodes.entries()) {
      if (!activeIds.has(id)) {
        node.remove();
        this._markerNodes.delete(id);
      }
    }
  }

  spawnFloatingPopup(camera, worldPos, text, color = '#ffd166') {
    const v = this._projVec.set(worldPos.x, worldPos.y, worldPos.z).project(camera);
    if (v.z > 1 || v.z < -1) return;
    const sx = (v.x * 0.5 + 0.5) * window.innerWidth;
    const sy = (-v.y * 0.5 + 0.5) * window.innerHeight;
    const el = document.createElement('div');
    el.className = 'float-pop';
    el.style.left = `${Math.max(60, Math.min(window.innerWidth - 60, sx))}px`;
    el.style.top = `${Math.max(80, Math.min(window.innerHeight - 130, sy))}px`;
    el.style.color = color;
    el.textContent = text;
    this.el.floatingPopups.appendChild(el);
    setTimeout(() => el.remove(), 1260);
  }

  renderShop(state, metrics) {
    this.el.shopCredits.textContent = `${Math.floor(state.credits).toLocaleString('tr-TR')} ₡`;
    const box = this.el.shopContent;
    box.innerHTML = '';

    const makeCard = ({ name, badge, badgeOk, desc, stats, btnLabel, disabled, secondary, owned, onClick }) => {
      const card = document.createElement('div');
      card.className = `shop-item${owned ? ' owned' : ''}`;
      card.innerHTML = `
        <div class="si-head">
          <div class="si-name">${name}</div>
          ${badge ? `<span class="si-badge${badgeOk ? ' ok' : ''}">${badge}</span>` : ''}
        </div>
        <div class="si-desc">${desc}</div>
        ${stats ? `<div class="si-stats">${stats}</div>` : ''}
      `;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `si-btn${secondary ? ' secondary' : ''}`;
      btn.textContent = btnLabel;
      btn.disabled = Boolean(disabled);
      btn.addEventListener('click', onClick);
      card.appendChild(btn);
      box.appendChild(card);
    };

    if (this.activeTab === 'tools') {
      TOOLS.forEach((t) => {
        const owned = state.unlockedTools.includes(t.id);
        const equipped = state.activeTool === t.id;
        makeCard({
          name: t.name,
          badge: equipped ? 'Kuşanıldı' : owned ? 'Sahipsin' : `Tuş ${t.key}`,
          badgeOk: owned,
          desc: t.desc,
          stats: `Çap: ${(t.radius * 2).toFixed(1)}m · Güç: ${t.power.toFixed(1)} · Verim: ${t.collectMult}×`,
          btnLabel: equipped ? 'Aktif Alet' : owned ? 'Kuşan' : `Satın Al (${t.cost} ₡)`,
          disabled: equipped || (!owned && state.credits < t.cost),
          secondary: owned && !equipped,
          owned,
          onClick: () => (owned ? this.cb.onSelectTool(t.id) : this.cb.onBuyTool(t.id)),
        });
      });
    } else if (this.activeTab === 'suit') {
      SUIT_UPGRADES.forEach((u) => {
        const lvl = state.suitLevels[u.id] || 0;
        const isMax = lvl >= u.values.length - 1;
        const nextCost = isMax ? 0 : u.costs[lvl + 1];
        makeCard({
          name: u.name,
          badge: `Sv. ${lvl + 1}/${u.values.length}`,
          badgeOk: isMax,
          desc: u.desc,
          stats: `Mevcut: ${u.values[lvl]} ${u.unit}${!isMax ? ` → ${u.values[lvl + 1]} ${u.unit}` : ''}`,
          btnLabel: isMax ? 'Maksimum Seviye' : `Geliştir (${nextCost} ₡)`,
          disabled: isMax || state.credits < nextCost,
          owned: isMax,
          onClick: () => this.cb.onBuySuitUpgrade(u.id),
        });
      });
    } else if (this.activeTab === 'vehicles') {
      VEHICLES.forEach((v) => {
        const owned = state.unlockedVehicles.includes(v.id);
        makeCard({
          name: v.name,
          badge: owned ? 'Garajda Hazır' : 'Kilitli',
          badgeOk: owned,
          desc: v.desc,
          stats: `Genişlik: ${v.sweepWidth}m · Tank: ${v.tankCap} kg · Hız: ${v.maxSpeed} m/s`,
          btnLabel: owned ? 'Aracı Sür (F)' : `Satın Al (${v.cost} ₡)`,
          disabled: !owned && state.credits < v.cost,
          secondary: owned,
          owned,
          onClick: () => (owned ? this.cb.onMountVehicle(v.id) : this.cb.onBuyVehicle(v.id)),
        });
      });
    } else if (this.activeTab === 'automation') {
      AUTOMATION.forEach((a) => {
        const count = state.botCounts[a.id] || 0;
        const isMax = count >= a.maxCount;
        const cost = getCostForTier(a.baseCost, a.costScale, count);
        makeCard({
          name: a.name,
          badge: `${count} / ${a.maxCount}`,
          badgeOk: count > 0,
          desc: a.desc,
          stats: `Çap: ${(a.sweepRadius * 2).toFixed(1)}m · Tank: ${a.tankCap} kg · Hız: ${a.speed} m/s`,
          btnLabel: isMax ? 'Maksimum Sayı' : `Konuşlandır (${cost} ₡)`,
          disabled: isMax || state.credits < cost,
          owned: isMax,
          onClick: () => this.cb.onBuyBot(a.id),
        });
      });
    } else if (this.activeTab === 'structures') {
      STRUCTURES.forEach((s) => {
        const count = state.structureCounts[s.id] || 0;
        const isMax = count >= s.maxCount;
        const cost = getCostForTier(s.baseCost, s.costScale, count);
        makeCard({
          name: s.name,
          badge: `${count} / ${s.maxCount}`,
          badgeOk: count > 0,
          desc: s.desc,
          stats: s.terraBonus > 0 ? `Bonus: +${s.terraBonus}% Dünyalaştırma` : 'Konumunuza kurulur · Hızlı seyahat noktası',
          btnLabel: isMax ? 'Tamamlandı' : s.placeable ? `Buraya Kur (${cost} ₡)` : `İnşa Et (${cost} ₡)`,
          disabled: isMax || state.credits < cost,
          owned: isMax,
          onClick: () => this.cb.onBuyStructure(s.id),
        });
      });
    } else if (this.activeTab === 'milestones') {
      MILESTONES.forEach((m) => {
        const done = state.completedMilestones.includes(m.id);
        const cur = metrics[m.type] || 0;
        makeCard({
          name: m.title,
          badge: done ? 'Tamamlandı' : `+${m.reward} ₡`,
          badgeOk: done,
          desc: m.desc,
          stats: `İlerleme: ${Math.min(m.target, Math.floor(cur))} / ${m.target}`,
          btnLabel: done ? 'Ödül Alındı' : 'Devam Ediyor',
          disabled: true,
          owned: done,
          onClick: () => {},
        });
      });
    }
  }

  _drawMaskToOffscreen(terrain, waterLevel) {
    const res = WORLD_CONSTANTS.MASK_RES;
    const d = this._miniImgData.data;
    const half = WORLD_CONSTANTS.TERRAIN_SIZE * 0.5;
    const step = WORLD_CONSTANTS.TERRAIN_SIZE / res;

    for (let z = 0; z < res; z++) {
      const wz = -half + (z + 0.5) * step;
      for (let x = 0; x < res; x++) {
        const wx = -half + (x + 0.5) * step;
        const pIdx = z * res + x;
        const dIdx = pIdx * 4;
        if (Math.hypot(wx, wz) > WORLD_CONSTANTS.PLAYABLE_RADIUS) {
          d[dIdx] = 46; d[dIdx + 1] = 30; d[dIdx + 2] = 24; d[dIdx + 3] = 255;
          continue;
        }
        const h = terrain.maskHeights[pIdx];
        if (waterLevel > -7.0 && h < waterLevel) {
          d[dIdx] = 42; d[dIdx + 1] = 128; d[dIdx + 2] = 188; d[dIdx + 3] = 255;
          continue;
        }
        const clean = terrain.maskData[dIdx] / 255;
        const veg = terrain.maskData[dIdx + 1] / 255;
        let r = 176 * (1 - clean) + 58 * clean;
        let g = 96 * (1 - clean) + 48 * clean;
        let b = 58 * (1 - clean) + 42 * clean;
        r = r * (1 - veg) + 72 * veg;
        g = g * (1 - veg) + 148 * veg;
        b = b * (1 - veg) + 64 * veg;
        d[dIdx] = r; d[dIdx + 1] = g; d[dIdx + 2] = b; d[dIdx + 3] = 255;
      }
    }
    this._miniImgCtx.putImageData(this._miniImgData, 0, 0);
  }

  _drawOverlayMarkers(ctx, size, focusPos, yaw, depots, bots, waypoints = []) {
    const scale = size / WORLD_CONSTANTS.TERRAIN_SIZE;
    const half = size * 0.5;
    const toMap = (wx, wz) => ({ x: half + wx * scale, y: half + wz * scale });

    // Geysers & Relics dots
    for (const wp of waypoints) {
      const p = toMap(wp.x, wp.z);
      ctx.fillStyle = wp.kind === 'geyser' ? '#52dcff' : '#ffae33';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const dep of depots) {
      const p = toMap(dep.x, dep.z);
      ctx.fillStyle = dep.isBase ? '#46e0b8' : '#f2c94c';
      ctx.beginPath();
      ctx.arc(p.x, p.y, dep.isBase ? 4.5 : 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#64e0e0';
    for (const b of bots) {
      const p = toMap(b.pos.x, b.pos.z);
      ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
    }

    const pp = toMap(focusPos.x, focusPos.z);
    ctx.save();
    ctx.translate(pp.x, pp.y);
    ctx.rotate(-yaw);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#0c1016';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -6.5);
    ctx.lineTo(4.5, 4.5);
    ctx.lineTo(0, 2);
    ctx.lineTo(-4.5, 4.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  updateMinimap(dt, terrain, waterLevel, focusPos, yaw, depots, bots, waypoints = [], force = false) {
    this.minimapTimer -= dt;
    if (!force && this.minimapTimer > 0) return;
    this.minimapTimer = 0.24;

    this._drawMaskToOffscreen(terrain, waterLevel);
    const ms = this.el.minimapCanvas.width;
    this.miniCtx.clearRect(0, 0, ms, ms);
    this.miniCtx.drawImage(this._miniImg, 0, 0, ms, ms);
    this._drawOverlayMarkers(this.miniCtx, ms, focusPos, yaw, depots, bots, waypoints);

    if (!this.el.mapModal.classList.contains('hidden')) {
      this.renderBigMap(terrain, waterLevel, focusPos, yaw, depots, bots, waypoints);
    }
  }

  renderBigMap(terrain, waterLevel, focusPos, yaw, depots, bots, waypoints = []) {
    this._drawMaskToOffscreen(terrain, waterLevel);
    const bs = this.el.bigMapCanvas.width;
    this.bigCtx.clearRect(0, 0, bs, bs);
    this.bigCtx.drawImage(this._miniImg, 0, 0, bs, bs);

    const scale = bs / WORLD_CONSTANTS.TERRAIN_SIZE;
    const half = bs * 0.5;
    this.bigCtx.font = 'bold 11px system-ui, sans-serif';
    this.bigCtx.textAlign = 'center';
    SECTORS.forEach((s) => {
      const px = half + s.center.x * scale;
      const py = half + s.center.z * scale;
      this.bigCtx.fillStyle = 'rgba(0,0,0,0.65)';
      this.bigCtx.fillText(s.short, px + 1, py + 1);
      this.bigCtx.fillStyle = '#f2f5f8';
      this.bigCtx.fillText(s.short, px, py);
    });

    this._drawOverlayMarkers(this.bigCtx, bs, focusPos, yaw, depots, bots, waypoints);

    this.el.mapSectorList.innerHTML = '';
    SECTORS.forEach((s) => {
      const pct = terrain.getSectorCleanPercent(s.id);
      const row = document.createElement('div');
      row.className = 'sector-row';
      row.innerHTML = `
        <div class="sr-top"><span>${s.name}</span><span class="mono accent">${pct.toFixed(1)}%</span></div>
        <div class="thin-bar"><div class="thin-bar-fill" style="width:${pct}%"></div></div>
      `;
      this.el.mapSectorList.appendChild(row);
    });

    this.el.fastTravelList.innerHTML = '';
    depots.forEach((dep) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ft-btn';
      btn.textContent = `⟶ ${dep.name}`;
      btn.addEventListener('click', () => {
        this.cb.onFastTravel(dep);
        this.closeModal('map-modal');
      });
      this.el.fastTravelList.appendChild(btn);
    });
  }

  toast(message, kind = 'default') {
    const el = document.createElement('div');
    el.className = `toast${kind === 'gold' ? ' gold-toast' : kind === 'ok' ? ' ok-toast' : ''}`;
    el.textContent = message;
    this.el.toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3400);
  }

  showPhaseBanner(phase) {
    this.el.pbKicker.textContent = `YENİ FAZ ULAŞILDI · FAZ ${phase.id}`;
    this.el.pbTitle.textContent = phase.name;
    this.el.pbDesc.textContent = phase.desc;
    this.el.phaseBanner.classList.remove('hidden');
    clearTimeout(this._pbTimer);
    this._pbTimer = setTimeout(() => this.el.phaseBanner.classList.add('hidden'), 5200);
  }
}
