/* ==========================================================================
   HAPPY LITTLE ROOM — 3D Room & Garden Builder + Hero Exit Door System
   Builds sunlit preschool rooms (and the outdoor garden for Level 8) with
   realistic walls, windows, curtains, rugs, framed art, baseboards, and
   the interactive Exit Door with 3D Golden Padlock & Progress Star Arch.
   ========================================================================== */

(function (global) {
  'use strict';

  const T = global.HLR.Textures;
  const Models = global.HLR.Models;

  function mat(color, opts) {
    return new THREE.MeshStandardMaterial(
      Object.assign({ color: color, roughness: 0.72, metalness: 0.03 }, opts || {})
    );
  }

  function addMesh(parent, geo, material, x, y, z, rx, ry, rz) {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x || 0, y || 0, z || 0);
    if (rx || ry || rz) m.rotation.set(rx || 0, ry || 0, rz || 0);
    parent.add(m);
    return m;
  }

  // Builds the interactive Exit Door (or Garden Gate for outdoor level)
  function buildExitDoor(levelConfig) {
    const isGarden = levelConfig.environment === 'garden';
    const doorRoot = new THREE.Group();
    doorRoot.name = 'exit_door_system';
    const doorPos = levelConfig.doorPosition || [3.35, 0, -4.12];
    doorRoot.position.set(doorPos[0], doorPos[1] || 0, doorPos[2]);

    const doorW = 1.72;
    const doorH = isGarden ? 2.55 : 3.25;

    // 1. Glowing golden sunlit portal behind the door (clearly in front of back wall face!)
    const portalMat = new THREE.MeshBasicMaterial({
      color: 0xfff3b0,
      transparent: true,
      opacity: 0.98
    });
    const portalBack = addMesh(
      doorRoot,
      new THREE.PlaneGeometry(doorW - 0.04, doorH - 0.04),
      portalMat,
      0,
      doorH / 2,
      -0.02
    );
    // Warm sunlit horizon inner portal glow plane
    const innerSunMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.65
    });
    addMesh(doorRoot, new THREE.CircleGeometry(0.55, 24), innerSunMat, 0, doorH * 0.58, -0.01);

    // Magical glowing aura frame (hidden while locked, glows brightly on unlock)
    const auraMat = new THREE.MeshBasicMaterial({
      color: 0xffd166,
      transparent: true,
      opacity: 0.0,
      side: THREE.DoubleSide
    });
    const glowFrame = addMesh(
      doorRoot,
      new THREE.PlaneGeometry(doorW + 0.65, doorH + 0.55),
      auraMat,
      0,
      doorH / 2,
      -0.03
    );
    glowFrame.userData.isHelper = true;

    // Warm point light inside doorway (intensifies when door unlocks!)
    const portalLight = new THREE.PointLight(0xffe066, 0.0, 8.5, 1.4);
    portalLight.position.set(0, doorH * 0.55, 0.65);
    doorRoot.add(portalLight);

    // 2. Wooden doorframe / garden gate posts
    const frameColor = levelConfig.doorFrameColor || (isGarden ? '#ffffff' : '#f7f1e5');
    const frameMat = mat(frameColor, { roughness: 0.55 });
    const postW = 0.17;
    addMesh(doorRoot, new THREE.BoxGeometry(postW, doorH + 0.16, 0.28), frameMat, -(doorW / 2 + postW / 2), (doorH + 0.16) / 2, 0.04);
    addMesh(doorRoot, new THREE.BoxGeometry(postW, doorH + 0.16, 0.28), frameMat, doorW / 2 + postW / 2, (doorH + 0.16) / 2, 0.04);
    if (!isGarden) {
      addMesh(doorRoot, new THREE.BoxGeometry(doorW + postW * 2 + 0.12, 0.22, 0.30), frameMat, 0, doorH + 0.11, 0.04);
    } else {
      // Cute garden arbor arch over the gate
      addMesh(doorRoot, new THREE.TorusGeometry(doorW / 2 + 0.08, 0.09, 10, 24, Math.PI), frameMat, 0, doorH + 0.05, 0.04);
      addMesh(doorRoot, new THREE.SphereGeometry(0.14, 12, 12), frameMat, -(doorW / 2 + postW / 2), doorH + 0.20, 0.04);
      addMesh(doorRoot, new THREE.SphereGeometry(0.14, 12, 12), frameMat, doorW / 2 + postW / 2, doorH + 0.20, 0.04);
    }

    // 3. Hinged Door Leaf Pivot (hinged on right edge; swings forward +Z cleanly on unlock!)
    const doorPivot = new THREE.Group();
    doorPivot.position.set(doorW / 2, 0, 0.08);
    doorRoot.add(doorPivot);

    const doorColor = levelConfig.doorColor || (isGarden ? '#d9985a' : '#f4a261');
    const doorLeafMat = mat(0xffffff, {
      map: T.furnitureWood(doorColor),
      roughness: 0.52
    });
    const panelMat = mat(levelConfig.doorPanelColor || '#ffcb85', { roughness: 0.58 });
    const brassMat = mat(0xffca3a, { roughness: 0.25, metalness: 0.65 });

    if (isGarden) {
      // Charming wooden picket garden gate
      addMesh(doorPivot, new THREE.BoxGeometry(doorW - 0.06, 0.18, 0.10), doorLeafMat, -doorW / 2, 0.45, 0);
      addMesh(doorPivot, new THREE.BoxGeometry(doorW - 0.06, 0.18, 0.10), doorLeafMat, -doorW / 2, 1.85, 0);
      for (let i = 0; i < 6; i++) {
        const px = -doorW + 0.22 + i * 0.26;
        addMesh(doorPivot, new THREE.BoxGeometry(0.19, doorH - 0.25, 0.09), doorLeafMat, px, (doorH - 0.25) / 2 + 0.08, 0);
        addMesh(doorPivot, new THREE.ConeGeometry(0.13, 0.22, 4), doorLeafMat, px, doorH - 0.08, 0, 0, Math.PI / 4, 0);
      }
    } else {
      // Realistic cozy paneled preschool wooden door
      addMesh(doorPivot, new THREE.BoxGeometry(doorW - 0.04, doorH - 0.04, 0.12), doorLeafMat, -doorW / 2, doorH / 2, 0);
      // Decorative recessed upper & lower molding panels
      addMesh(doorPivot, new THREE.BoxGeometry(doorW - 0.42, 1.05, 0.15), panelMat, -doorW / 2, 2.38, 0);
      addMesh(doorPivot, new THREE.BoxGeometry(doorW - 0.42, 1.05, 0.15), panelMat, -doorW / 2, 0.90, 0);
      // Cute golden star emblem on upper door panel
      addMesh(doorPivot, new THREE.CylinderGeometry(0.24, 0.24, 0.05, 5), brassMat, -doorW / 2, 2.38, 0.09, Math.PI / 2, 0, 0);
    }

    // Brass doorknob on the left side of the leaf (opposite the right hinge)
    addMesh(doorPivot, new THREE.CylinderGeometry(0.05, 0.05, 0.10, 12), brassMat, -doorW + 0.28, 1.48, 0.09, Math.PI / 2, 0, 0);
    addMesh(doorPivot, new THREE.SphereGeometry(0.105, 14, 14), brassMat, -doorW + 0.28, 1.48, 0.17);

    // 4. Detailed 3D Golden Padlock hanging on the door handle!
    const padlockGroup = new THREE.Group();
    padlockGroup.position.set(-doorW + 0.28, 1.32, 0.24);
    doorPivot.add(padlockGroup);

    const lockBodyMat = mat(0xffb703, { roughness: 0.28, metalness: 0.55, emissive: 0x7a4b00, emissiveIntensity: 0.12 });
    const shackleMat = mat(0xdbe4ee, { roughness: 0.22, metalness: 0.78 });
    const keyholeMat = mat(0x3a2510, { roughness: 0.5 });

    // Shackle (moves up when unlocking!)
    const shackle = addMesh(padlockGroup, new THREE.TorusGeometry(0.12, 0.032, 10, 18, Math.PI), shackleMat, 0, 0.12, 0);
    // Lock body
    addMesh(padlockGroup, new THREE.BoxGeometry(0.32, 0.28, 0.13), lockBodyMat, 0, -0.02, 0);
    // Keyhole
    addMesh(padlockGroup, new THREE.CircleGeometry(0.038, 12), keyholeMat, 0, 0.01, 0.068);
    addMesh(padlockGroup, new THREE.PlaneGeometry(0.036, 0.08), keyholeMat, 0, -0.04, 0.068);

    // Status indicator light orb above the lock (warm coral when locked -> bright emerald when unlocked)
    const statusOrbMat = new THREE.MeshStandardMaterial({
      color: 0xff595e,
      emissive: 0xff595e,
      emissiveIntensity: 0.75,
      roughness: 0.25
    });
    const statusOrb = addMesh(doorRoot, new THREE.SphereGeometry(0.12, 14, 12), statusOrbMat, 0, doorH + 0.34, 0.18);

    // 5. Progress Star Arch above the Door (one glowing star per required item!)
    const itemCount = (levelConfig.items || []).length;
    const progressStars = [];
    const starArchY = doorH + 0.62;
    for (let i = 0; i < itemCount; i++) {
      const t = itemCount > 1 ? i / (itemCount - 1) : 0.5;
      const sx = (t - 0.5) * Math.min(2.1, Math.max(1.2, itemCount * 0.23));
      const sy = starArchY + Math.sin(t * Math.PI) * 0.26;
      const starMat = new THREE.MeshStandardMaterial({
        color: 0x8e9aaf,
        emissive: 0x000000,
        emissiveIntensity: 0,
        roughness: 0.35
      });
      const star = addMesh(
        doorRoot,
        new THREE.OctahedronGeometry(0.095, 0),
        starMat,
        sx,
        sy,
        0.18
      );
      progressStars.push({ mesh: star, mat: starMat, lit: false });
    }

    // Generous click collider for the Exit Door (so clicking locked door gives friendly feedback!)
    const hitMesh = new THREE.Mesh(
      new THREE.BoxGeometry(doorW + 0.3, doorH + 0.4, 0.65),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitMesh.position.set(0, doorH / 2, 0.15);
    hitMesh.userData.isHelper = true;
    hitMesh.userData.isDoor = true;
    doorRoot.add(hitMesh);

    doorRoot.traverse((o) => {
      if (o.isMesh && !o.userData.isHelper) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });

    return {
      root: doorRoot,
      pivot: doorPivot,
      padlock: padlockGroup,
      shackle: shackle,
      statusOrb: statusOrb,
      statusOrbMat: statusOrbMat,
      glowFrame: glowFrame,
      auraMat: auraMat,
      portalLight: portalLight,
      portalBack: portalBack,
      progressStars: progressStars,
      hitMesh: hitMesh,
      worldPos: new THREE.Vector3(doorPos[0], 1.8, doorPos[2]),
      unlocked: false,
      unlockAnimProgress: 0,
      wobbleTimer: 0
    };
  }

  // Builds a cozy indoor preschool room OR sunny outdoor garden
  function buildRoom(levelConfig) {
    const root = new THREE.Group();
    root.name = `room_level_${levelConfig.id}`;
    const isGarden = levelConfig.environment === 'garden';

    const W = 10.6; // X: -5.3 .. +5.3
    const D = 8.6;  // Z: -4.3 .. +4.3
    const H = 5.2;  // Wall height

    // --- 1. FLOOR ---
    let floorTex;
    if (isGarden) {
      floorTex = T.gardenGrass();
    } else if (levelConfig.floorStyle === 'tile') {
      floorTex = T.tileFloor(levelConfig.floorColorA || '#fffaf0', levelConfig.floorColorB || '#d8f3dc', 5, 4);
    } else {
      floorTex = T.woodFloor(levelConfig.floorColorA || '#e7c391', levelConfig.floorColorB || 'rgba(148, 96, 46, 0.14)', 3, 3);
    }
    const floorMat = mat(0xffffff, { map: floorTex, roughness: isGarden ? 0.92 : 0.65 });
    const floor = addMesh(root, new THREE.PlaneGeometry(W + (isGarden ? 8 : 0.4), D + (isGarden ? 6 : 0.4)), floorMat, 0, 0, 0, -Math.PI / 2, 0, 0);
    floor.receiveShadow = true;

    if (isGarden) {
      // Stepping stones path leading up to the Garden Gate!
      const stoneMat = mat(0xd8d2c5, { roughness: 0.85 });
      const stones = [
        [0.4, 2.2], [1.2, 1.2], [2.0, 0.1], [2.6, -1.1], [3.1, -2.3], [3.3, -3.3]
      ];
      stones.forEach(([sx, sz], i) => {
        const st = addMesh(root, new THREE.CylinderGeometry(0.42 + (i % 2) * 0.08, 0.46, 0.06, 12), stoneMat, sx, 0.03, sz);
        st.receiveShadow = true;
      });

      // Sunny white wooden picket fences around left, back, and right edges
      const fenceMat = mat(0xfffaf2, { roughness: 0.6 });
      const buildFenceSegment = (x1, z1, x2, z2) => {
        const dx = x2 - x1;
        const dz = z2 - z1;
        const len = Math.hypot(dx, dz);
        const angle = Math.atan2(dx, dz);
        const seg = new THREE.Group();
        seg.position.set((x1 + x2) / 2, 0, (z1 + z2) / 2);
        seg.rotation.y = angle + Math.PI / 2;
        addMesh(seg, new THREE.BoxGeometry(len, 0.14, 0.08), fenceMat, 0, 0.55, 0);
        addMesh(seg, new THREE.BoxGeometry(len, 0.14, 0.08), fenceMat, 0, 1.55, 0);
        const count = Math.max(2, Math.floor(len / 0.36));
        for (let i = 0; i <= count; i++) {
          const px = -len / 2 + (i / count) * len;
          addMesh(seg, new THREE.BoxGeometry(0.22, 1.95, 0.08), fenceMat, px, 0.98, 0.03);
          addMesh(seg, new THREE.ConeGeometry(0.155, 0.24, 4), fenceMat, px, 2.06, 0.03, 0, Math.PI / 4, 0);
        }
        seg.traverse((o) => {
          if (o.isMesh) {
            o.castShadow = true;
            o.receiveShadow = true;
          }
        });
        root.add(seg);
      };

      // Back fence left of gate, left fence, right fence
      buildFenceSegment(-5.2, -4.12, 2.30, -4.12);
      buildFenceSegment(4.42, -4.12, 5.2, -4.12);
      buildFenceSegment(-5.2, -4.12, -5.2, 3.6);
      buildFenceSegment(5.2, -4.12, 5.2, 3.6);

      // Painted sunny backdrop sky & hills behind garden fence
      const skyBoard = addMesh(
        root,
        new THREE.PlaneGeometry(24, 11),
        new THREE.MeshBasicMaterial({ map: T.windowSky('sunny') }),
        0,
        4.6,
        -6.8
      );
      skyBoard.userData.isHelper = true;
    } else {
      // --- 2. COZY INDOOR WALLS & BASEBOARDS ---
      const wallTex = T.wallpaper(
        levelConfig.wallColor || '#fff8eb',
        levelConfig.wallAccent || '#e5f2ff',
        levelConfig.wallPattern || 'stripes'
      );
      const wallMat = mat(0xffffff, { map: wallTex, roughness: 0.82 });
      const sideWallMat = mat(levelConfig.sideWallColor || levelConfig.wallColor || '#fff5e4', { roughness: 0.85 });
      const trimMat = mat(0xfffdf8, { roughness: 0.55 });

      // Back wall
      const backWall = addMesh(root, new THREE.BoxGeometry(W + 0.4, H, 0.24), wallMat, 0, H / 2, -D / 2);
      backWall.receiveShadow = true;
      // Left wall
      const leftWall = addMesh(root, new THREE.BoxGeometry(0.24, H, D + 0.4), sideWallMat, -W / 2, H / 2, 0);
      leftWall.receiveShadow = true;
      // Right wall
      const rightWall = addMesh(root, new THREE.BoxGeometry(0.24, H, D + 0.4), sideWallMat, W / 2, H / 2, 0);
      rightWall.receiveShadow = true;

      // White baseboards & crown trim
      addMesh(root, new THREE.BoxGeometry(W, 0.26, 0.08), trimMat, 0, 0.13, -D / 2 + 0.14);
      addMesh(root, new THREE.BoxGeometry(0.08, 0.26, D), trimMat, -W / 2 + 0.14, 0.13, 0);
      addMesh(root, new THREE.BoxGeometry(0.08, 0.26, D), trimMat, W / 2 - 0.14, 0.13, 0);

      addMesh(root, new THREE.BoxGeometry(W + 0.2, 0.18, 0.18), trimMat, 0, H - 0.09, -D / 2 + 0.15);
      addMesh(root, new THREE.BoxGeometry(0.18, 0.18, D + 0.2), trimMat, -W / 2 + 0.15, H - 0.09, 0);
      addMesh(root, new THREE.BoxGeometry(0.18, 0.18, D + 0.2), trimMat, W / 2 - 0.15, H - 0.09, 0);

      // --- 3. SUNNY FRAMED WINDOW WITH CURTAINS ---
      if (levelConfig.showWindow !== false) {
        const winX = levelConfig.windowX !== undefined ? levelConfig.windowX : -0.45;
        const winY = 2.95;
        const winZ = -D / 2 + 0.15;
        const winW = 2.55;
        const winH = 1.90;

        const winGroup = new THREE.Group();
        winGroup.position.set(winX, winY, winZ);

        // Glowing sunlit outdoor vista pane
        const skyMat = new THREE.MeshBasicMaterial({ map: T.windowSky(levelConfig.skyTheme || 'sunny') });
        addMesh(winGroup, new THREE.PlaneGeometry(winW - 0.18, winH - 0.18), skyMat, 0, 0, 0.02);

        // White window frame + cross mullions + sill
        addMesh(winGroup, new THREE.BoxGeometry(winW + 0.16, 0.14, 0.14), trimMat, 0, winH / 2, 0.04);
        addMesh(winGroup, new THREE.BoxGeometry(winW + 0.28, 0.16, 0.24), trimMat, 0, -winH / 2, 0.08);
        addMesh(winGroup, new THREE.BoxGeometry(0.14, winH + 0.14, 0.14), trimMat, -winW / 2, 0, 0.04);
        addMesh(winGroup, new THREE.BoxGeometry(0.14, winH + 0.14, 0.14), trimMat, winW / 2, 0, 0.04);
        addMesh(winGroup, new THREE.BoxGeometry(0.08, winH - 0.1, 0.08), trimMat, 0, 0, 0.06);
        addMesh(winGroup, new THREE.BoxGeometry(winW - 0.1, 0.08, 0.08), trimMat, 0, 0.05, 0.06);

        // Cute pastel curtains & rod
        const curtainMat = mat(levelConfig.curtainColor || '#a8dadc', { roughness: 0.88 });
        const rodMat = mat(0xdca970, { roughness: 0.5 });
        addMesh(winGroup, new THREE.CylinderGeometry(0.035, 0.035, winW + 0.95, 10), rodMat, 0, winH / 2 + 0.18, 0.14, 0, 0, Math.PI / 2);
        addMesh(winGroup, new THREE.SphereGeometry(0.075, 10, 10), rodMat, -(winW / 2 + 0.48), winH / 2 + 0.18, 0.14);
        addMesh(winGroup, new THREE.SphereGeometry(0.075, 10, 10), rodMat, winW / 2 + 0.48, winH / 2 + 0.18, 0.14);

        addMesh(winGroup, new THREE.CylinderGeometry(0.16, 0.24, winH + 0.35, 12), curtainMat, -(winW / 2 + 0.14), -0.02, 0.14);
        addMesh(winGroup, new THREE.CylinderGeometry(0.16, 0.24, winH + 0.35, 12), curtainMat, winW / 2 + 0.14, -0.02, 0.14);

        root.add(winGroup);
      }

      // --- 4. COZY CENTER CARPET / RUG ---
      if (levelConfig.rug) {
        const rc = levelConfig.rug;
        const rugTex = T.rug(rc.primary || '#fff3dc', rc.secondary || '#a9d7f5', rc.style || 'striped');
        const rugMat = mat(0xffffff, { map: rugTex, roughness: 0.94 });
        let rugMesh;
        if (rc.round) {
          rugMesh = addMesh(root, new THREE.CylinderGeometry(rc.radius || 2.55, rc.radius || 2.55, 0.026, 36), rugMat, rc.x || -0.1, 0.013, rc.z || 0.7);
        } else {
          rugMesh = addMesh(root, new THREE.BoxGeometry(rc.w || 5.4, 0.026, rc.d || 3.8), rugMat, rc.x || -0.1, 0.013, rc.z || 0.75);
        }
        rugMesh.receiveShadow = true;
      }

      // --- 5. FRAMED WALL ART ---
      (levelConfig.wallArt || []).forEach((art) => {
        const frame = new THREE.Group();
        frame.position.set(art.pos[0], art.pos[1], art.pos[2]);
        if (art.rotY) frame.rotation.y = art.rotY;
        const fWood = mat(0xffffff, { map: T.furnitureWood('#e0aa72'), roughness: 0.55 });
        const pic = mat(0xffffff, { map: T.wallArt(art.kind || 'rainbow'), roughness: 0.7 });
        const sz = art.size || 1.05;
        addMesh(frame, new THREE.BoxGeometry(sz + 0.14, sz + 0.14, 0.07), fWood, 0, 0, 0);
        addMesh(frame, new THREE.PlaneGeometry(sz - 0.04, sz - 0.04), pic, 0, 0, 0.04);
        root.add(frame);
      });
    }

    // --- 6. AMBIENT DECOR FURNITURE ---
    (levelConfig.decor || []).forEach((d) => {
      const piece = Models.createDecorPiece(d);
      root.add(piece);
    });

    // --- 7. HERO EXIT DOOR SYSTEM ---
    const door = buildExitDoor(levelConfig);
    root.add(door.root);

    return {
      root: root,
      door: door
    };
  }

  global.HLR = global.HLR || {};
  global.HLR.RoomBuilder = {
    buildRoom
  };
})(window);
