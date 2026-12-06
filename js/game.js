/* ==========================================================================
   HAPPY LITTLE ROOM — Core 3D Game Engine (Three.js)
   Supports Free Tidy & Step-by-Step Routine modes, live EN/SI 3D plaques,
   progressive room brightening, zone-complete sparkles, gentle camera peek,
   touch & mouse drag-and-drop, and the Hero Exit Door unlock choreography.
   ========================================================================== */

(function (global) {
  'use strict';

  const Models = global.HLR.Models;
  const RoomBuilder = global.HLR.RoomBuilder;
  const Textures = global.HLR.Textures;
  const Audio = global.HLR.Audio;

  function pickText(val) {
    if (global.HLR && global.HLR.I18n) return global.HLR.I18n.pick(val);
    if (val && typeof val === 'object') return val.en || '';
    return val || '';
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function easeOutBack(t) {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  class HappyRoomEngine {
    constructor(canvas, callbacks) {
      this.canvas = canvas;
      this.cb = callbacks || {};

      this.mode = 'menu'; // 'menu' | 'playing' | 'celebrating'
      this.tidyMode = 'free'; // 'free' | 'routine'
      this.levelConfig = null;
      this.levelGroup = null;
      this.door = null;

      this.items = [];
      this.zones = [];
      this.zoneMap = new Map();
      this.zoneTotals = new Map();
      this.zoneFilled = new Map();
      this.routineSteps = [];
      this.currentStepIndex = 0;

      this.particles = [];
      this.particleGroup = new THREE.Group();

      // Gameplay state
      this.organizedCount = 0;
      this.totalCount = 0;
      this.mistakes = 0;
      this.streak = 0;
      this.isCompleted = false;

      // Drag state
      this.draggingItem = null;
      this.hoveredZone = null;
      this.activePointerId = null;
      this.pointerNDC = new THREE.Vector2();
      this.raycaster = new THREE.Raycaster();
      this.dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -1.15);
      this.dragTargetPos = new THREE.Vector3();
      this.dragCursorRing = null;

      // Camera target state + gentle user peek offset (-1, 0, +1)
      this.baseCamPos = new THREE.Vector3(0, 6.0, 10.4);
      this.baseLookAt = new THREE.Vector3(0, 1.35, -0.75);
      this.camCurrentPos = this.baseCamPos.clone();
      this.camCurrentLook = this.baseLookAt.clone();
      this.pointerParallax = new THREE.Vector2(0, 0);
      this.cameraPeek = 0;

      // Animation loop
      this.clock = new THREE.Clock();
      this.elapsed = 0;
      this.rafId = null;
      this.disposed = false;

      this._initThree();
      this._initLights();
      this._initDragRing();
      this._bindEvents();
      this._handleResize();
      this._startLoop();
    }

    _initThree() {
      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(0xdfeffa);
      this.scene.fog = new THREE.Fog(0xdfeffa, 24, 42);

      this.camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 65);
      this.camera.position.copy(this.baseCamPos);
      this.camera.lookAt(this.baseLookAt);

      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        powerPreference: 'high-performance'
      });
      this.renderer.outputEncoding = THREE.sRGBEncoding;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.05;
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      this.scene.add(this.particleGroup);
    }

    _initLights() {
      this.hemiLight = new THREE.HemisphereLight(0xfff9ef, 0xd4b996, 0.92);
      this.hemiLight.position.set(0, 12, 0);
      this.scene.add(this.hemiLight);

      const isMobile = (global.innerWidth || 1024) < 768;
      this.sunLight = new THREE.DirectionalLight(0xfff0d2, 0.98);
      this.sunLight.position.set(-4.8, 10.5, 6.8);
      this.sunLight.castShadow = true;
      this.sunLight.shadow.mapSize.width = isMobile ? 1024 : 2048;
      this.sunLight.shadow.mapSize.height = isMobile ? 1024 : 2048;
      this.sunLight.shadow.camera.near = 2;
      this.sunLight.shadow.camera.far = 26;
      this.sunLight.shadow.camera.left = -8.2;
      this.sunLight.shadow.camera.right = 8.2;
      this.sunLight.shadow.camera.top = 8.2;
      this.sunLight.shadow.camera.bottom = -8.2;
      this.sunLight.shadow.bias = -0.0005;
      this.sunLight.shadow.normalBias = 0.025;
      this.scene.add(this.sunLight);

      this.fillLight = new THREE.DirectionalLight(0xd9f0ff, 0.36);
      this.fillLight.position.set(6.5, 6.0, 4.0);
      this.scene.add(this.fillLight);
    }

    _initDragRing() {
      const ring = new THREE.Mesh(
        new THREE.PlaneGeometry(1.15, 1.15),
        new THREE.MeshBasicMaterial({
          map: Textures.glowRing('rgba(76, 201, 240, 0.92)'),
          transparent: true,
          opacity: 0,
          depthWrite: false
        })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.04;
      ring.visible = false;
      this.dragCursorRing = ring;
      this.scene.add(ring);
    }

    _bindEvents() {
      this._onResize = this._handleResize.bind(this);
      this._onPointerDown = this._handlePointerDown.bind(this);
      this._onPointerMove = this._handlePointerMove.bind(this);
      this._onPointerUp = this._handlePointerUp.bind(this);

      global.addEventListener('resize', this._onResize);
      this.canvas.addEventListener('pointerdown', this._onPointerDown, { passive: false });
      global.addEventListener('pointermove', this._onPointerMove, { passive: false });
      global.addEventListener('pointerup', this._onPointerUp);
      global.addEventListener('pointercancel', this._onPointerUp);
    }

    _handleResize() {
      const w = global.innerWidth || 1024;
      const h = global.innerHeight || 768;
      const aspect = w / Math.max(1, h);

      const maxDpr = w < 768 ? 1.5 : 2;
      this.renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, maxDpr));
      this.renderer.setSize(w, h, false);

      if (aspect >= 1.45) {
        this.camera.fov = 42;
        this.baseCamPos.set(0, 6.1, 10.6);
        this.baseLookAt.set(0, 1.38, -0.75);
      } else if (aspect >= 1.05) {
        this.camera.fov = 45;
        this.baseCamPos.set(0, 6.8, 11.8);
        this.baseLookAt.set(0, 1.35, -0.7);
      } else {
        const factor = clamp(1.05 / Math.max(aspect, 0.45), 1.05, 1.85);
        this.camera.fov = 50;
        this.baseCamPos.set(0, 6.8 * Math.pow(factor, 0.6), 11.4 * Math.pow(factor, 0.88));
        this.baseLookAt.set(0, 1.25, -0.55);
      }

      this.camera.aspect = aspect;
      this.camera.updateProjectionMatrix();
    }

    setMode(mode) {
      this.mode = mode;
      if (mode !== 'playing') {
        this._cancelDrag();
      }
    }

    setTidyMode(tidyMode) {
      this.tidyMode = tidyMode === 'routine' ? 'routine' : 'free';
      this._syncRoutineStep();
    }

    setCameraPeek(dir) {
      this.cameraPeek = clamp(dir || 0, -1, 1);
    }

    // Instantly updates all 3D furniture label plaques when switching EN <-> සිංහල!
    refreshLanguage() {
      for (let i = 0; i < this.zones.length; i++) {
        Models.updateZoneLabel(this.zones[i]);
      }
      this._notifyRoutineStep();
    }

    getActiveRoutineZone() {
      if (this.tidyMode !== 'routine' || this.routineSteps.length === 0) return null;
      const zid = this.routineSteps[this.currentStepIndex];
      return zid ? this.zoneMap.get(zid) || null : null;
    }

    getRoutineInfo() {
      if (this.tidyMode !== 'routine' || this.routineSteps.length === 0) return null;
      const zone = this.getActiveRoutineZone();
      return {
        step: Math.min(this.currentStepIndex + 1, this.routineSteps.length),
        totalSteps: this.routineSteps.length,
        zone: zone,
        allStepsDone: this.currentStepIndex >= this.routineSteps.length
      };
    }

    _syncRoutineStep() {
      if (!this.levelConfig) return;
      while (this.currentStepIndex < this.routineSteps.length) {
        const zid = this.routineSteps[this.currentStepIndex];
        const filled = this.zoneFilled.get(zid) || 0;
        const total = this.zoneTotals.get(zid) || 0;
        if (filled < total) break;
        this.currentStepIndex += 1;
      }
      this._notifyRoutineStep();
    }

    _notifyRoutineStep() {
      if (this.cb.onRoutineStepChange) {
        this.cb.onRoutineStepChange(this.getRoutineInfo());
      }
    }

    loadLevel(levelConfig, mode) {
      this._clearCurrentLevel();
      this.levelConfig = levelConfig;
      this.mode = mode || 'playing';
      this.cameraPeek = 0;

      this.organizedCount = 0;
      this.totalCount = levelConfig.items.length;
      this.mistakes = 0;
      this.streak = 0;
      this.isCompleted = false;

      const bgHex = levelConfig.skyBgColor || '#dfeffa';
      this.scene.background.set(bgHex);
      this.scene.fog.color.set(bgHex);

      this.levelGroup = new THREE.Group();
      this.scene.add(this.levelGroup);

      // 1. Build 3D Room + Exit Door
      const builtRoom = RoomBuilder.buildRoom(levelConfig);
      this.levelGroup.add(builtRoom.root);
      this.door = builtRoom.door;

      // 2. Build Interactive Drop-Zone Furniture
      this.zones = [];
      this.zoneMap.clear();
      this.zoneTotals.clear();
      this.zoneFilled.clear();
      levelConfig.zones.forEach((zCfg) => {
        const zObj = Models.createDropZoneFurniture(zCfg);
        this.levelGroup.add(zObj.group);
        this.zones.push(zObj);
        this.zoneMap.set(zCfg.id, zObj);
        this.zoneTotals.set(zCfg.id, 0);
        this.zoneFilled.set(zCfg.id, 0);
      });

      // 3. Build Messy Draggable 3D Objects
      this.items = [];
      levelConfig.items.forEach((iCfg, idx) => {
        const built = Models.createDraggableItem(iCfg);
        const startPos = new THREE.Vector3(iCfg.startPos[0], 0, iCfg.startPos[2]);
        const startRotY = iCfg.startRotY !== undefined ? iCfg.startRotY : ((idx * 1.17) % 1.4) - 0.7;

        built.group.position.copy(startPos);
        built.group.rotation.set(0, startRotY, 0);
        this.levelGroup.add(built.group);

        this.zoneTotals.set(iCfg.targetZone, (this.zoneTotals.get(iCfg.targetZone) || 0) + 1);

        const itemRecord = {
          id: iCfg.id,
          name: iCfg.name, // { en, si }
          colorTag: iCfg.colorTag || '#ff9f1c',
          targetZone: iCfg.targetZone,
          group: built.group,
          visual: built.visual,
          hitMesh: built.hitMesh,
          shadowBlob: built.shadowBlob,
          startPos: startPos.clone(),
          startRot: new THREE.Euler(0, startRotY, 0),
          placed: false,
          anim: null,
          bobOffset: idx * 0.95
        };
        this.items.push(itemRecord);
      });

      // 4. Initialize Step-by-Step Routine Steps
      const rawOrder = levelConfig.routineOrder || levelConfig.zones.map((z) => z.id);
      this.routineSteps = rawOrder.filter((zid) => (this.zoneTotals.get(zid) || 0) > 0);
      this.currentStepIndex = 0;

      // Reset cozy room lighting (brightens smoothly as room gets tidier!)
      this._updateRoomRadiance();

      this.camCurrentPos.copy(this.baseCamPos);
      this.camCurrentLook.copy(this.baseLookAt);
      this.camera.position.copy(this.baseCamPos);
      this.camera.lookAt(this.baseLookAt);

      if (this.cb.onProgressUpdate) {
        this.cb.onProgressUpdate(this.organizedCount, this.totalCount, false);
      }
      this._notifyRoutineStep();
    }

    _updateRoomRadiance() {
      const ratio = this.totalCount > 0 ? this.organizedCount / this.totalCount : 0;
      this.sunLight.intensity = 0.92 + ratio * 0.22;
      this.hemiLight.intensity = 0.88 + ratio * 0.16;
    }

    _clearCurrentLevel() {
      this._cancelDrag();
      this._clearParticles();
      if (this.levelGroup) {
        this.scene.remove(this.levelGroup);
        this.levelGroup.traverse((obj) => {
          if (obj.isMesh) {
            if (obj.geometry) obj.geometry.dispose();
            if (obj.material) {
              if (Array.isArray(obj.material)) {
                obj.material.forEach((m) => m.dispose());
              } else {
                obj.material.dispose();
              }
            }
          }
        });
        this.levelGroup = null;
      }
      this.items = [];
      this.zones = [];
      this.zoneMap.clear();
      this.zoneTotals.clear();
      this.zoneFilled.clear();
      this.routineSteps = [];
      this.door = null;
    }

    _clearParticles() {
      while (this.particleGroup.children.length > 0) {
        const p = this.particleGroup.children.pop();
        if (p.geometry) p.geometry.dispose();
        if (p.material) p.material.dispose();
      }
      this.particles = [];
    }

    worldToScreen(worldPos) {
      const v = worldPos.clone().project(this.camera);
      const rect = this.canvas.getBoundingClientRect();
      return {
        x: rect.left + (v.x * 0.5 + 0.5) * rect.width,
        y: rect.top + (-v.y * 0.5 + 0.5) * rect.height
      };
    }

    _updatePointerNDC(e) {
      const rect = this.canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
      this.pointerNDC.set(nx, ny);
      this.pointerParallax.set(clamp(nx, -1, 1), clamp(ny, -1, 1));
    }

    _handlePointerDown(e) {
      if (this.mode !== 'playing' || this.isCompleted) return;
      if (this.activePointerId !== null) return;

      Audio.unlock();
      this._updatePointerNDC(e);
      this.raycaster.setFromCamera(this.pointerNDC, this.camera);

      const activeMeshes = [];
      for (let i = 0; i < this.items.length; i++) {
        const it = this.items[i];
        if (!it.placed && (!it.anim || it.anim.type === 'hop')) {
          activeMeshes.push(it.hitMesh);
        }
      }

      const itemHits = this.raycaster.intersectObjects(activeMeshes, false);
      if (itemHits.length > 0) {
        e.preventDefault();
        const hitId = itemHits[0].object.userData.draggableId;
        const item = this.items.find((it) => it.id === hitId);
        if (item) {
          this._beginDrag(item, e.pointerId);
          return;
        }
      }

      if (this.door && !this.door.unlocked) {
        const doorHits = this.raycaster.intersectObject(this.door.hitMesh, false);
        if (doorHits.length > 0) {
          e.preventDefault();
          this.door.wobbleTimer = 0.55;
          Audio.playLockedDoor();
          const remaining = this.totalCount - this.organizedCount;
          if (this.cb.onLockedDoorTap) {
            this.cb.onLockedDoorTap(remaining);
          }
        }
      }
    }

    _beginDrag(item, pointerId) {
      this.draggingItem = item;
      this.activePointerId = pointerId;
      this.hoveredZone = null;
      item.anim = null;

      if (this.canvas.setPointerCapture && pointerId !== undefined) {
        try {
          this.canvas.setPointerCapture(pointerId);
        } catch (err) {}
      }

      this.canvas.style.cursor = 'grabbing';
      this.dragTargetPos.copy(item.group.position);
      this.dragTargetPos.y = 1.25;
      item.shadowBlob.visible = false;

      this.dragCursorRing.visible = true;
      this.dragCursorRing.material.opacity = 0.85;
      this.dragCursorRing.position.set(item.group.position.x, 0.04, item.group.position.z);

      Audio.playPickup();
      Audio.speak(pickText(item.name));

      if (this.cb.onItemSelect) {
        this.cb.onItemSelect(item);
      }
    }

    _handlePointerMove(e) {
      this._updatePointerNDC(e);
      if (this.mode !== 'playing') return;

      if (!this.draggingItem) {
        if (e.pointerType === 'mouse' && !this.isCompleted) {
          this.raycaster.setFromCamera(this.pointerNDC, this.camera);
          const pickables = this.items.filter((i) => !i.placed).map((i) => i.hitMesh);
          const hits = this.raycaster.intersectObjects(pickables, false);
          if (hits.length > 0) {
            this.canvas.style.cursor = 'grab';
          } else if (this.door && !this.door.unlocked && this.raycaster.intersectObject(this.door.hitMesh, false).length > 0) {
            this.canvas.style.cursor = 'pointer';
          } else {
            this.canvas.style.cursor = 'default';
          }
        }
        return;
      }

      if (e.pointerId !== this.activePointerId) return;
      e.preventDefault();

      this.raycaster.setFromCamera(this.pointerNDC, this.camera);
      const hitPt = new THREE.Vector3();
      if (this.raycaster.ray.intersectPlane(this.dragPlane, hitPt)) {
        this.dragTargetPos.set(
          clamp(hitPt.x, -4.55, 4.55),
          1.28,
          clamp(hitPt.z, -3.55, 3.35)
        );
      }

      const detected = this._detectDropZone(this.dragTargetPos);
      if (detected !== this.hoveredZone) {
        this.hoveredZone = detected;
        if (detected) {
          Audio.playHoverZone();
        }
      }

      if (this.hoveredZone) {
        this.dragTargetPos.y = Math.max(1.38, this.hoveredZone.labelLocalPos.y * 0.56);
      }
    }

    _detectDropZone(itemWorldPos) {
      const zoneMeshes = this.zones.map((z) => z.hitMesh);
      const hits = this.raycaster.intersectObjects(zoneMeshes, false);
      if (hits.length > 0) {
        const zid = hits[0].object.userData.zoneId;
        const found = this.zoneMap.get(zid);
        if (found) return found;
      }

      let bestZone = null;
      let bestDist = 1.55;
      for (let i = 0; i < this.zones.length; i++) {
        const z = this.zones[i];
        const zp = z.group.position;
        const dist = Math.hypot(itemWorldPos.x - zp.x, itemWorldPos.z - zp.z);
        if (dist < bestDist) {
          bestDist = dist;
          bestZone = z;
        }
      }
      return bestZone;
    }

    _handlePointerUp(e) {
      if (!this.draggingItem) return;
      if (e.pointerId !== undefined && e.pointerId !== this.activePointerId) return;

      const item = this.draggingItem;
      const dropZone = this.hoveredZone || this._detectDropZone(item.group.position);

      if (this.canvas.releasePointerCapture && this.activePointerId !== null) {
        try {
          this.canvas.releasePointerCapture(this.activePointerId);
        } catch (err) {}
      }

      this.draggingItem = null;
      this.hoveredZone = null;
      this.activePointerId = null;
      this.dragCursorRing.visible = false;
      this.canvas.style.cursor = 'default';

      if (this.cb.onItemDeselect) {
        this.cb.onItemDeselect(item);
      }

      if (!dropZone) {
        Audio.playSoftReturn();
        this._animateReturn(item, false);
        return;
      }

      // In Step-by-Step Routine Mode, guide the child to finish the active step first!
      if (this.tidyMode === 'routine') {
        const activeZone = this.getActiveRoutineZone();
        if (activeZone && item.targetZone !== activeZone.id) {
          Audio.playGentleError();
          this._animateReturn(item, true);
          activeZone.hintTimer = 3.6;
          if (this.cb.onWrongRoutineOrder) {
            this.cb.onWrongRoutineOrder(item, activeZone);
          }
          return;
        }
      }

      if (dropZone.id === item.targetZone) {
        this._handleCorrectDrop(item, dropZone);
      } else {
        this._handleWrongDrop(item, dropZone);
      }
    }

    _cancelDrag() {
      if (this.draggingItem) {
        const it = this.draggingItem;
        it.group.position.copy(it.startPos);
        it.group.rotation.copy(it.startRot);
        it.group.scale.setScalar(1);
        it.shadowBlob.visible = true;
      }
      this.draggingItem = null;
      this.hoveredZone = null;
      this.activePointerId = null;
      if (this.dragCursorRing) this.dragCursorRing.visible = false;
      this.canvas.style.cursor = 'default';
    }

    _handleCorrectDrop(item, zone) {
      item.placed = true;
      this.organizedCount += 1;
      this.streak += 1;

      const prevZoneFilled = this.zoneFilled.get(zone.id) || 0;
      const nextZoneFilled = prevZoneFilled + 1;
      this.zoneFilled.set(zone.id, nextZoneFilled);
      const zoneTotal = this.zoneTotals.get(zone.id) || 1;
      const zoneJustFinished = nextZoneFilled >= zoneTotal;

      this.zones.forEach((z) => {
        z.hintTimer = 0;
      });

      zone.group.updateMatrixWorld(true);
      const slotIdx = Math.min(zone.usedSlots, zone.slots.length - 1);
      zone.usedSlots += 1;
      const slot = zone.slots[slotIdx];

      const worldTargetPos = slot.pos.clone().applyMatrix4(zone.group.matrixWorld);
      const targetQuat = new THREE.Quaternion().setFromEuler(slot.rot);
      const zoneQuat = new THREE.Quaternion().setFromEuler(zone.group.rotation);
      targetQuat.premultiply(zoneQuat);
      const worldTargetEuler = new THREE.Euler().setFromQuaternion(targetQuat);

      item.shadowBlob.visible = false;
      item.anim = {
        type: 'place',
        t: 0,
        duration: 0.42,
        fromPos: item.group.position.clone(),
        toPos: worldTargetPos,
        fromRot: item.group.rotation.clone(),
        toRot: worldTargetEuler,
        fromScale: item.group.scale.x,
        toScale: slot.scale || 0.9
      };

      // Light up next 3D progress star on the arch above the Exit Door
      if (this.door && this.door.progressStars[this.organizedCount - 1]) {
        const ps = this.door.progressStars[this.organizedCount - 1];
        ps.lit = true;
        ps.mat.color.setHex(0xffd166);
        ps.mat.emissive.setHex(0xffb703);
        ps.mat.emissiveIntensity = 1.1;
      }

      // Gently brighten room sunlight as tidiness improves!
      this._updateRoomRadiance();

      this._spawnSparkleBurst(worldTargetPos, 18, [0x52b788, 0xffd166, 0x80ed99, 0xffffff]);
      Audio.playSuccess(this.streak - 1);

      const screenPos = this.worldToScreen(worldTargetPos.clone().add(new THREE.Vector3(0, 0.5, 0)));
      const allDone = this.organizedCount >= this.totalCount;

      if (this.cb.onCorrectPlacement) {
        this.cb.onCorrectPlacement(item, zone, screenPos, this.organizedCount, this.totalCount, this.streak);
      }

      // Extra celebration when an entire zone (shelf/basket/bin) becomes 100% tidy!
      if (zoneJustFinished && !allDone) {
        const zoneTop = zone.group.position.clone().add(new THREE.Vector3(0, 1.35, 0));
        this._spawnSparkleBurst(zoneTop, 22, [0xffd166, 0x4cc9f0, 0x52b788, 0xffffff]);
        Audio.playZoneComplete();
        const zoneScreen = this.worldToScreen(zoneTop);
        if (this.cb.onZoneComplete) {
          this.cb.onZoneComplete(zone, zoneScreen);
        }
      }

      // Advance Step-by-Step Routine if active step is complete
      if (this.tidyMode === 'routine') {
        const prevStep = this.currentStepIndex;
        this._syncRoutineStep();
        if (this.currentStepIndex > prevStep && !allDone && this.cb.onRoutineStepAdvance) {
          this.cb.onRoutineStepAdvance(this.getRoutineInfo());
        }
      }

      if (this.cb.onProgressUpdate) {
        this.cb.onProgressUpdate(this.organizedCount, this.totalCount, allDone);
      }

      if (allDone) {
        this._triggerDoorUnlockSequence();
      }
    }

    _handleWrongDrop(item, wrongZone) {
      this.mistakes += 1;
      this.streak = 0;

      Audio.playGentleError();
      this._animateReturn(item, true);

      const correctZone = this.zoneMap.get(item.targetZone);
      if (correctZone) {
        correctZone.hintTimer = 4.2;
      }

      if (this.cb.onWrongPlacement) {
        this.cb.onWrongPlacement(item, wrongZone, correctZone);
      }
    }

    _animateReturn(item, withWiggle) {
      item.anim = {
        type: 'return',
        t: 0,
        duration: 0.44,
        fromPos: item.group.position.clone(),
        toPos: item.startPos.clone(),
        fromRot: item.group.rotation.clone(),
        toRot: item.startRot.clone(),
        fromScale: item.group.scale.x,
        withWiggle: withWiggle
      };
    }

    // Friendly Hint button: respects Routine Mode step order when active!
    triggerHint() {
      if (this.mode !== 'playing' || this.isCompleted) return null;
      const activeZone = this.getActiveRoutineZone();
      let nextItem = null;
      if (activeZone) {
        nextItem = this.items.find((i) => !i.placed && i.targetZone === activeZone.id);
      }
      if (!nextItem) {
        nextItem = this.items.find((i) => !i.placed);
      }
      if (!nextItem) return null;
      const targetZone = this.zoneMap.get(nextItem.targetZone);
      if (!targetZone) return null;

      targetZone.hintTimer = 4.6;
      nextItem.anim = {
        type: 'hop',
        t: 0,
        duration: 0.65,
        basePos: nextItem.startPos.clone()
      };

      this._spawnSparkleBurst(
        targetZone.group.position.clone().add(new THREE.Vector3(0, 1.1, 0)),
        14,
        [0xffd166, 0xfff3b0, 0x4cc9f0]
      );

      Audio.playHint();
      return { item: nextItem, zone: targetZone };
    }

    _triggerDoorUnlockSequence() {
      this.isCompleted = true;
      this.mode = 'celebrating';
      this.cameraPeek = 0;

      setTimeout(() => {
        if (this.disposed || !this.door) return;

        this.door.unlocked = true;
        this.door.unlockAnimProgress = 0.001;
        this.door.statusOrbMat.color.setHex(0x38d39f);
        this.door.statusOrbMat.emissive.setHex(0x38d39f);
        this.door.statusOrbMat.emissiveIntensity = 1.4;

        Audio.playDoorUnlock();

        const lockWorld = new THREE.Vector3();
        this.door.padlock.getWorldPosition(lockWorld);
        this._spawnSparkleBurst(lockWorld, 32, [0xffd166, 0xfff3b0, 0x06d6a0, 0xffffff]);

        if (this.cb.onDoorUnlocked) {
          this.cb.onDoorUnlocked();
        }

        setTimeout(() => {
          if (this.disposed) return;
          this._spawnConfettiShower(82);
          Audio.playVictory();
          if (global.HLR && global.HLR.I18n) {
            Audio.speak(global.HLR.I18n.t('amazingTitle'));
          }
        }, 550);

        setTimeout(() => {
          if (this.disposed || !this.isCompleted) return;
          const stars = this.mistakes <= 2 ? 3 : 2;
          if (this.cb.onLevelComplete) {
            this.cb.onLevelComplete({
              level: this.levelConfig,
              stars: stars,
              mistakes: this.mistakes,
              organizedCount: this.organizedCount
            });
          }
        }, 1850);
      }, 420);
    }

    _spawnSparkleBurst(origin, count, colors) {
      const geo = new THREE.OctahedronGeometry(0.085, 0);
      for (let i = 0; i < count; i++) {
        const col = colors[i % colors.length];
        const m = new THREE.Mesh(
          geo.clone(),
          new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 1 })
        );
        m.position.copy(origin);
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.6 + Math.random() * 2.8;
        const vy = 1.8 + Math.random() * 2.9;
        this.particleGroup.add(m);
        this.particles.push({
          mesh: m,
          vel: new THREE.Vector3(Math.cos(angle) * speed, vy, Math.sin(angle) * speed),
          rotVel: new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6),
          gravity: -6.8,
          life: 0,
          maxLife: 0.72 + Math.random() * 0.42
        });
      }
    }

    _spawnConfettiShower(count) {
      const colors = [0xff595e, 0xffca3a, 0x8ac926, 0x1982c4, 0x9b5de5, 0xff758f, 0x4cc9f0];
      for (let i = 0; i < count; i++) {
        const isStar = i % 3 === 0;
        const geo = isStar ? new THREE.OctahedronGeometry(0.11, 0) : new THREE.BoxGeometry(0.14, 0.02, 0.22);
        const m = new THREE.Mesh(
          geo,
          new THREE.MeshBasicMaterial({ color: colors[i % colors.length], transparent: true, opacity: 1 })
        );
        m.position.set(
          (Math.random() - 0.5) * 7.8,
          4.2 + Math.random() * 2.4,
          (Math.random() - 0.5) * 5.2 - 0.6
        );
        this.particleGroup.add(m);
        this.particles.push({
          mesh: m,
          vel: new THREE.Vector3((Math.random() - 0.5) * 2.2, 0.6 + Math.random() * 1.4, (Math.random() - 0.5) * 2.0),
          rotVel: new THREE.Vector3(Math.random() * 7, Math.random() * 7, Math.random() * 7),
          gravity: -2.25,
          drag: 0.985,
          life: 0,
          maxLife: 2.6 + Math.random() * 1.4
        });
      }
    }

    _startLoop() {
      const tick = () => {
        if (this.disposed) return;
        this.rafId = global.requestAnimationFrame(tick);

        if (document.hidden) {
          this.clock.getDelta();
          return;
        }

        const dt = Math.min(this.clock.getDelta(), 0.05);
        this.elapsed += dt;
        this._update(dt);
        this.renderer.render(this.scene, this.camera);
      };
      this.rafId = global.requestAnimationFrame(tick);
    }

    _update(dt) {
      // 1. Camera choreography + gentle user peek angle
      let targetPos = this.baseCamPos.clone();
      let targetLook = this.baseLookAt.clone();

      if (this.mode === 'menu') {
        targetPos.x = Math.sin(this.elapsed * 0.34) * 1.55;
        targetPos.y = this.baseCamPos.y + Math.sin(this.elapsed * 0.5) * 0.22;
        targetLook.x = Math.sin(this.elapsed * 0.34) * 0.35;
      } else if (this.mode === 'celebrating' && this.door) {
        targetPos.x = this.baseCamPos.x + 1.15;
        targetPos.y = this.baseCamPos.y - 0.55;
        targetPos.z = this.baseCamPos.z - 0.9;
        targetLook.set(this.door.worldPos.x * 0.55, 1.85, -1.6);
      } else {
        targetPos.x += this.pointerParallax.x * 0.22 + this.cameraPeek * 2.6;
        targetPos.y += this.pointerParallax.y * 0.12;
        targetLook.x += this.cameraPeek * 0.75;
      }

      const camLerp = 1 - Math.exp(-3.8 * dt);
      this.camCurrentPos.lerp(targetPos, camLerp);
      this.camCurrentLook.lerp(targetLook, camLerp);
      this.camera.position.copy(this.camCurrentPos);
      this.camera.lookAt(this.camCurrentLook);

      // 2. Active Dragged Item Smooth Motion
      if (this.draggingItem) {
        const it = this.draggingItem;
        const follow = 1 - Math.exp(-18 * dt);
        it.group.position.lerp(this.dragTargetPos, follow);
        const s = THREE.MathUtils.lerp(it.group.scale.x, 1.16, follow);
        it.group.scale.setScalar(s);
        it.group.rotation.z = Math.sin(this.elapsed * 7.5) * 0.08;

        this.dragCursorRing.position.set(it.group.position.x, 0.04, it.group.position.z);
        const pulse = 1 + Math.sin(this.elapsed * 6) * 0.08;
        this.dragCursorRing.scale.setScalar(pulse);
      }

      // 3. Item Animations (Placement, Return, Hop, Routine Step Bounce / Idle Shimmer)
      const activeRoutineZone = this.getActiveRoutineZone();

      for (let i = 0; i < this.items.length; i++) {
        const it = this.items[i];
        if (it === this.draggingItem) continue;

        if (it.anim) {
          it.anim.t += dt / it.anim.duration;
          const p = Math.min(1, it.anim.t);

          if (it.anim.type === 'place') {
            const e = easeOutCubic(p);
            it.group.position.lerpVectors(it.anim.fromPos, it.anim.toPos, e);
            it.group.position.y += Math.sin(p * Math.PI) * 0.95;
            it.group.rotation.x = THREE.MathUtils.lerp(it.anim.fromRot.x, it.anim.toRot.x, e);
            it.group.rotation.y = THREE.MathUtils.lerp(it.anim.fromRot.y, it.anim.toRot.y, e);
            it.group.rotation.z = THREE.MathUtils.lerp(it.anim.fromRot.z, it.anim.toRot.z, e);
            const sc = THREE.MathUtils.lerp(it.anim.fromScale, it.anim.toScale, easeOutBack(p));
            it.group.scale.setScalar(sc);
            if (p >= 1) {
              it.group.position.copy(it.anim.toPos);
              it.group.rotation.copy(it.anim.toRot);
              it.group.scale.setScalar(it.anim.toScale);
              it.anim = null;
            }
          } else if (it.anim.type === 'return') {
            const e = easeOutCubic(p);
            it.group.position.lerpVectors(it.anim.fromPos, it.anim.toPos, e);
            it.group.position.y += Math.sin(p * Math.PI) * 0.45;
            it.group.rotation.x = THREE.MathUtils.lerp(it.anim.fromRot.x, it.anim.toRot.x, e);
            it.group.rotation.y = THREE.MathUtils.lerp(it.anim.fromRot.y, it.anim.toRot.y, e);
            it.group.rotation.z = it.anim.withWiggle ? Math.sin(p * Math.PI * 4) * 0.16 * (1 - p) : 0;
            it.group.scale.setScalar(THREE.MathUtils.lerp(it.anim.fromScale, 1, e));
            if (p >= 1) {
              it.group.position.copy(it.anim.toPos);
              it.group.rotation.copy(it.anim.toRot);
              it.group.scale.setScalar(1);
              it.shadowBlob.visible = true;
              it.anim = null;
            }
          } else if (it.anim.type === 'hop') {
            const bounce = Math.abs(Math.sin(p * Math.PI * 2)) * 0.45 * (1 - p * 0.35);
            it.group.position.set(it.anim.basePos.x, bounce, it.anim.basePos.z);
            it.group.scale.setScalar(1 + bounce * 0.2);
            if (p >= 1) {
              it.group.position.copy(it.anim.basePos);
              it.group.scale.setScalar(1);
              it.anim = null;
            }
          }
        } else if (!it.placed && this.mode === 'playing') {
          if (activeRoutineZone && it.targetZone === activeRoutineZone.id) {
            // Friendly inviting bounce on items needed for the CURRENT routine step!
            const stepBounce = Math.abs(Math.sin(this.elapsed * 3.4 + it.bobOffset)) * 0.09;
            it.group.position.y = stepBounce;
            it.group.scale.set(1, 1 + stepBounce * 0.45, 1);
          } else {
            it.group.position.y = 0;
            const wave = 1 + Math.sin(this.elapsed * 2.4 + it.bobOffset) * 0.018;
            it.group.scale.set(1, wave, 1);
          }
        }
      }

      // 4. Drop-Zone Hover Glow & Golden Hint Ring
      for (let i = 0; i < this.zones.length; i++) {
        const z = this.zones[i];
        const isHovered = this.hoveredZone === z;
        const targetOpacity = isHovered ? 0.92 : 0.0;
        z.highlightRing.material.opacity = THREE.MathUtils.lerp(z.highlightRing.material.opacity, targetOpacity, 1 - Math.exp(-12 * dt));
        if (isHovered) {
          z.highlightRing.rotation.z += dt * 1.4;
        }

        const targetScale = isHovered ? 1.045 : 1.0;
        const curS = THREE.MathUtils.lerp(z.visual.scale.x, targetScale, 1 - Math.exp(-12 * dt));
        z.visual.scale.setScalar(curS);

        // Warm golden hint pulse (also subtly pulses the active step zone in Routine Mode!)
        const isRoutineTarget = this.mode === 'playing' && !this.isCompleted && activeRoutineZone && activeRoutineZone.id === z.id;
        if (z.hintTimer > 0) {
          z.hintTimer = Math.max(0, z.hintTimer - dt);
          const pulse = 0.55 + Math.sin(this.elapsed * 7.5) * 0.4;
          z.hintRing.material.opacity = pulse * Math.min(1, z.hintTimer * 1.5);
          z.hintRing.rotation.z -= dt * 1.8;
          z.hintRing.scale.setScalar(1.0 + Math.sin(this.elapsed * 7.5) * 0.06);
        } else if (isRoutineTarget) {
          const gentle = 0.34 + Math.sin(this.elapsed * 3.2) * 0.16;
          z.hintRing.material.opacity = THREE.MathUtils.lerp(z.hintRing.material.opacity, gentle, 1 - Math.exp(-6 * dt));
          z.hintRing.rotation.z -= dt * 0.65;
          z.hintRing.scale.setScalar(1.0);
        } else if (z.hintRing.material.opacity > 0.01) {
          z.hintRing.material.opacity = THREE.MathUtils.lerp(z.hintRing.material.opacity, 0, 1 - Math.exp(-8 * dt));
        }
      }

      // 5. Hero Exit Door Animations
      if (this.door) {
        const d = this.door;

        for (let i = 0; i < d.progressStars.length; i++) {
          const ps = d.progressStars[i];
          if (ps.lit) {
            ps.mesh.rotation.y += dt * 2.4;
            const sc = 1.15 + Math.sin(this.elapsed * 4.5 + i) * 0.12;
            ps.mesh.scale.setScalar(sc);
          }
        }

        if (d.wobbleTimer > 0) {
          d.wobbleTimer = Math.max(0, d.wobbleTimer - dt);
          d.padlock.rotation.z = Math.sin(d.wobbleTimer * 42) * 0.26 * (d.wobbleTimer / 0.55);
        } else if (!d.unlocked) {
          d.padlock.rotation.z = 0;
        }

        if (d.unlocked && d.unlockAnimProgress < 1) {
          d.unlockAnimProgress = Math.min(1, d.unlockAnimProgress + dt * 0.62);
          const p = d.unlockAnimProgress;

          const lockPhase = clamp(p / 0.38, 0, 1);
          d.shackle.position.y = 0.12 + easeOutBack(lockPhase) * 0.14;
          if (p > 0.22) {
            const fade = clamp((p - 0.22) / 0.24, 0, 1);
            d.padlock.scale.setScalar(Math.max(0.001, 1 - fade));
            d.padlock.position.y = 1.32 + fade * 0.45;
            if (fade >= 1) d.padlock.visible = false;
          }

          const openPhase = clamp((p - 0.28) / 0.72, 0, 1);
          const easedOpen = easeOutCubic(openPhase);
          d.pivot.rotation.y = easedOpen * 1.62;
          d.auraMat.opacity = easedOpen * 0.55;
          d.portalLight.intensity = easedOpen * 2.6;
        } else if (d.unlocked) {
          d.auraMat.opacity = 0.46 + Math.sin(this.elapsed * 3.8) * 0.12;
          d.portalLight.intensity = 2.4 + Math.sin(this.elapsed * 3.8) * 0.35;
        }
      }

      // 6. 3D Particles
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.life += dt;
        if (pt.life >= pt.maxLife) {
          this.particleGroup.remove(pt.mesh);
          if (pt.mesh.geometry) pt.mesh.geometry.dispose();
          if (pt.mesh.material) pt.mesh.material.dispose();
          this.particles.splice(i, 1);
          continue;
        }

        pt.vel.y += pt.gravity * dt;
        if (pt.drag) {
          pt.vel.multiplyScalar(pt.drag);
        }
        pt.mesh.position.addScaledVector(pt.vel, dt);
        pt.mesh.rotation.x += pt.rotVel.x * dt;
        pt.mesh.rotation.y += pt.rotVel.y * dt;
        pt.mesh.rotation.z += pt.rotVel.z * dt;

        const remain = 1 - pt.life / pt.maxLife;
        if (remain < 0.3) {
          pt.mesh.material.opacity = remain / 0.3;
        }
      }
    }

    dispose() {
      this.disposed = true;
      if (this.rafId) global.cancelAnimationFrame(this.rafId);
      global.removeEventListener('resize', this._onResize);
      this.canvas.removeEventListener('pointerdown', this._onPointerDown);
      global.removeEventListener('pointermove', this._onPointerMove);
      global.removeEventListener('pointerup', this._onPointerUp);
      global.removeEventListener('pointercancel', this._onPointerUp);
      this._clearCurrentLevel();
      this.renderer.dispose();
    }
  }

  global.HLR = global.HLR || {};
  global.HLR.Engine = HappyRoomEngine;
})(window);
