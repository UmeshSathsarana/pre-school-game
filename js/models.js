/* ==========================================================================
   HAPPY LITTLE ROOM — 3D Preschool Models & Furniture Factory
   Every model has its local origin at bottom-center (y = 0) so floor and
   furniture slot placement is always exact with zero clipping or floating.
   ========================================================================== */

(function (global) {
  'use strict';

  const T = global.HLR.Textures;

  // Shared material helper
  function mat(color, opts) {
    const cfg = Object.assign(
      {
        color: color,
        roughness: 0.62,
        metalness: 0.04
      },
      opts || {}
    );
    return new THREE.MeshStandardMaterial(cfg);
  }

  function enableShadows(root, cast, receive) {
    const doCast = cast !== false;
    const doRecv = receive !== false;
    root.traverse((obj) => {
      if (obj.isMesh && !obj.userData.isHelper) {
        obj.castShadow = doCast;
        obj.receiveShadow = doRecv;
      }
    });
  }

  function addMesh(parent, geo, material, x, y, z, rx, ry, rz) {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x || 0, y || 0, z || 0);
    if (rx || ry || rz) m.rotation.set(rx || 0, ry || 0, rz || 0);
    parent.add(m);
    return m;
  }

  function addContactShadow(group, radius) {
    const r = radius || 0.52;
    const geo = new THREE.PlaneGeometry(r * 2.1, r * 2.1);
    const m = new THREE.Mesh(
      geo,
      new THREE.MeshBasicMaterial({
        map: T.contactShadow(),
        transparent: true,
        depthWrite: false,
        opacity: 0.65
      })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.015;
    m.userData.isHelper = true;
    group.add(m);
    return m;
  }

  // ========================================================================
  // 1. DRAGGABLE 3D PRESCHOOL OBJECTS (35+ Distinct Multi-Part Models)
  // ========================================================================

  const ITEM_BUILDERS = {
    teddy_bear(opts) {
      const g = new THREE.Group();
      const fur = mat(opts.color || 0xb57a4a, { roughness: 0.92 });
      const snout = mat(0xe8c7a3, { roughness: 0.88 });
      const dark = mat(0x2b1d14, { roughness: 0.35 });
      const bow = mat(0xef476f, { roughness: 0.55 });

      // Plump body
      const body = addMesh(g, new THREE.SphereGeometry(0.28, 18, 16), fur, 0, 0.31, 0);
      body.scale.set(1.0, 1.12, 0.9);
      addMesh(g, new THREE.SphereGeometry(0.18, 14, 12), snout, 0, 0.31, 0.16);

      // Head
      addMesh(g, new THREE.SphereGeometry(0.24, 18, 16), fur, 0, 0.69, 0.02);
      // Ears
      addMesh(g, new THREE.SphereGeometry(0.095, 12, 12), fur, -0.19, 0.88, 0.0);
      addMesh(g, new THREE.SphereGeometry(0.095, 12, 12), fur, 0.19, 0.88, 0.0);
      addMesh(g, new THREE.SphereGeometry(0.055, 10, 10), snout, -0.19, 0.88, 0.05);
      addMesh(g, new THREE.SphereGeometry(0.055, 10, 10), snout, 0.19, 0.88, 0.05);

      // Snout & button eyes
      const muzzle = addMesh(g, new THREE.SphereGeometry(0.105, 14, 12), snout, 0, 0.64, 0.21);
      muzzle.scale.set(1.15, 0.88, 0.85);
      addMesh(g, new THREE.SphereGeometry(0.036, 10, 10), dark, 0, 0.67, 0.29);
      addMesh(g, new THREE.SphereGeometry(0.028, 10, 10), dark, -0.09, 0.74, 0.21);
      addMesh(g, new THREE.SphereGeometry(0.028, 10, 10), dark, 0.09, 0.74, 0.21);

      // Arms & Legs (seated teddy pose)
      addMesh(g, new THREE.CapsuleGeometry(0.075, 0.16, 6, 10), fur, -0.29, 0.42, 0.07, 0.4, 0, 0.45);
      addMesh(g, new THREE.CapsuleGeometry(0.075, 0.16, 6, 10), fur, 0.29, 0.42, 0.07, 0.4, 0, -0.45);
      addMesh(g, new THREE.CapsuleGeometry(0.088, 0.15, 6, 10), fur, -0.16, 0.10, 0.18, Math.PI / 2.2, 0, 0.15);
      addMesh(g, new THREE.CapsuleGeometry(0.088, 0.15, 6, 10), fur, 0.16, 0.10, 0.18, Math.PI / 2.2, 0, -0.15);

      // Cute red bow tie
      addMesh(g, new THREE.SphereGeometry(0.042, 10, 10), bow, 0, 0.50, 0.23);
      addMesh(g, new THREE.ConeGeometry(0.07, 0.12, 8), bow, -0.07, 0.50, 0.23, 0, 0, -Math.PI / 2);
      addMesh(g, new THREE.ConeGeometry(0.07, 0.12, 8), bow, 0.07, 0.50, 0.23, 0, 0, Math.PI / 2);

      return g;
    },

    plush_bunny(opts) {
      const g = new THREE.Group();
      const fur = mat(opts.color || 0xf8e9f0, { roughness: 0.9 });
      const pink = mat(0xff9ebb, { roughness: 0.85 });
      const dark = mat(0x33222b, { roughness: 0.35 });

      const body = addMesh(g, new THREE.SphereGeometry(0.24, 16, 14), fur, 0, 0.27, 0);
      body.scale.set(1.0, 1.15, 0.95);
      addMesh(g, new THREE.SphereGeometry(0.21, 16, 14), fur, 0, 0.61, 0.02);

      // Long bunny ears
      const earGeo = new THREE.CapsuleGeometry(0.055, 0.24, 6, 10);
      addMesh(g, earGeo, fur, -0.09, 0.92, 0, -0.08, 0, 0.18);
      addMesh(g, earGeo, fur, 0.09, 0.92, 0, -0.08, 0, -0.18);
      const innerEarGeo = new THREE.CapsuleGeometry(0.032, 0.17, 6, 8);
      addMesh(g, innerEarGeo, pink, -0.09, 0.91, 0.03, -0.08, 0, 0.18);
      addMesh(g, innerEarGeo, pink, 0.09, 0.91, 0.03, -0.08, 0, -0.18);

      // Face
      addMesh(g, new THREE.SphereGeometry(0.025, 10, 10), dark, -0.08, 0.65, 0.19);
      addMesh(g, new THREE.SphereGeometry(0.025, 10, 10), dark, 0.08, 0.65, 0.19);
      addMesh(g, new THREE.SphereGeometry(0.03, 10, 10), pink, 0, 0.60, 0.21);

      // Paws + fluffy tail
      addMesh(g, new THREE.SphereGeometry(0.09, 12, 10), fur, -0.15, 0.09, 0.16);
      addMesh(g, new THREE.SphereGeometry(0.09, 12, 10), fur, 0.15, 0.09, 0.16);
      addMesh(g, new THREE.SphereGeometry(0.09, 10, 10), fur, 0, 0.16, -0.22);

      return g;
    },

    yellow_duck() {
      const g = new THREE.Group();
      const yellow = mat(0xffd43b, { roughness: 0.35 });
      const orange = mat(0xff7b00, { roughness: 0.45 });
      const dark = mat(0x222222, { roughness: 0.25 });

      const body = addMesh(g, new THREE.SphereGeometry(0.26, 18, 14), yellow, 0, 0.22, -0.02);
      body.scale.set(1.0, 0.85, 1.25);
      addMesh(g, new THREE.SphereGeometry(0.18, 16, 14), yellow, 0, 0.50, 0.16);

      // Wings & tail
      const wingL = addMesh(g, new THREE.SphereGeometry(0.13, 12, 10), yellow, -0.23, 0.25, -0.02);
      wingL.scale.set(0.45, 0.72, 1.15);
      const wingR = addMesh(g, new THREE.SphereGeometry(0.13, 12, 10), yellow, 0.23, 0.25, -0.02);
      wingR.scale.set(0.45, 0.72, 1.15);
      addMesh(g, new THREE.ConeGeometry(0.09, 0.18, 10), yellow, 0, 0.31, -0.32, -0.9, 0, 0);

      // Beak & eyes
      const beak = addMesh(g, new THREE.SphereGeometry(0.085, 12, 10), orange, 0, 0.47, 0.34);
      beak.scale.set(1.15, 0.55, 1.0);
      addMesh(g, new THREE.SphereGeometry(0.024, 10, 10), dark, -0.08, 0.55, 0.30);
      addMesh(g, new THREE.SphereGeometry(0.024, 10, 10), dark, 0.08, 0.55, 0.30);
      return g;
    },

    red_ball(opts) {
      const g = new THREE.Group();
      const primary = mat(opts.color || 0xef476f, { roughness: 0.28, metalness: 0.05 });
      const stripe = mat(0xfff6d6, { roughness: 0.3 });
      const dot = mat(0xffd166, { roughness: 0.3 });

      addMesh(g, new THREE.SphereGeometry(0.32, 22, 18), primary, 0, 0.32, 0);
      addMesh(g, new THREE.TorusGeometry(0.315, 0.036, 10, 28), stripe, 0, 0.32, 0, Math.PI / 2, 0, 0);
      addMesh(g, new THREE.SphereGeometry(0.085, 12, 12), dot, 0, 0.62, 0);
      return g;
    },

    story_book(opts) {
      const g = new THREE.Group();
      const coverColor = opts.colorHex || '#ef476f';
      const label = opts.label || '★';
      const coverMat = mat(0xffffff, { map: T.bookCover(coverColor, label), roughness: 0.52 });
      const spineMat = mat(coverColor, { roughness: 0.58 });
      const pageMat = mat(0xfff9ec, { roughness: 0.85 });

      const w = opts.wide ? 0.62 : 0.48;
      const d = opts.wide ? 0.48 : 0.60;
      const h = 0.13;

      // Book lying flat on floor nicely angled
      const pages = addMesh(g, new THREE.BoxGeometry(w - 0.04, h - 0.03, d - 0.04), pageMat, 0.015, h / 2, 0);
      pages.castShadow = true;
      // Top & bottom covers
      addMesh(g, new THREE.BoxGeometry(w, 0.022, d), coverMat, 0, h - 0.011, 0);
      addMesh(g, new THREE.BoxGeometry(w, 0.022, d), spineMat, 0, 0.011, 0);
      // Rounded spine
      addMesh(g, new THREE.CylinderGeometry(h / 2, h / 2, d, 12), spineMat, -w / 2, h / 2, 0, Math.PI / 2, 0, 0);

      return g;
    },

    blue_shoes(opts) {
      const g = new THREE.Group();
      const mainCol = mat(opts.color || 0x3a86ff, { roughness: 0.6 });
      const soleCol = mat(0xfaf8f5, { roughness: 0.72 });
      const laceCol = mat(0xffffff, { roughness: 0.8 });

      function buildSingleShoe(xOffset, yaw) {
        const sg = new THREE.Group();
        sg.position.set(xOffset, 0, 0);
        sg.rotation.y = yaw;
        // White sneaker sole
        const sole = addMesh(sg, new THREE.BoxGeometry(0.22, 0.065, 0.44), soleCol, 0, 0.033, 0);
        sole.scale.set(1, 1, 1);
        addMesh(sg, new THREE.CylinderGeometry(0.11, 0.11, 0.065, 14), soleCol, 0, 0.033, 0.21);
        // Upper body & heel collar
        addMesh(sg, new THREE.BoxGeometry(0.20, 0.15, 0.28), mainCol, 0, 0.13, -0.05);
        const toe = addMesh(sg, new THREE.SphereGeometry(0.11, 14, 12), mainCol, 0, 0.10, 0.17);
        toe.scale.set(0.95, 0.72, 1.15);
        addMesh(sg, new THREE.SphereGeometry(0.085, 12, 10), soleCol, 0, 0.085, 0.23);
        // Laces
        addMesh(sg, new THREE.BoxGeometry(0.13, 0.02, 0.03), laceCol, 0, 0.18, 0.06);
        addMesh(sg, new THREE.BoxGeometry(0.13, 0.02, 0.03), laceCol, 0, 0.16, 0.12);
        // Collar hole
        addMesh(sg, new THREE.CylinderGeometry(0.068, 0.068, 0.03, 12), mat(0x283858), 0, 0.20, -0.09);
        g.add(sg);
      }

      buildSingleShoe(-0.15, 0.12);
      buildSingleShoe(0.15, -0.16);
      return g;
    },

    red_boots(opts) {
      const g = new THREE.Group();
      const bootCol = mat(opts.color || 0xe63946, { roughness: 0.32 });
      const trimCol = mat(0xffd166, { roughness: 0.45 });
      const soleCol = mat(0x3b3330, { roughness: 0.75 });

      function buildBoot(xOff, yaw) {
        const bg = new THREE.Group();
        bg.position.set(xOff, 0, 0);
        bg.rotation.y = yaw;
        addMesh(bg, new THREE.BoxGeometry(0.21, 0.06, 0.36), soleCol, 0, 0.03, 0.05);
        addMesh(bg, new THREE.CylinderGeometry(0.105, 0.095, 0.36, 14), bootCol, 0, 0.23, -0.04);
        const toe = addMesh(bg, new THREE.SphereGeometry(0.105, 14, 12), bootCol, 0, 0.10, 0.15);
        toe.scale.set(1, 0.75, 1.15);
        addMesh(bg, new THREE.TorusGeometry(0.105, 0.024, 8, 16), trimCol, 0, 0.40, -0.04, Math.PI / 2, 0, 0);
        g.add(bg);
      }

      buildBoot(-0.15, 0.1);
      buildBoot(0.15, -0.15);
      return g;
    },

    wooden_blocks() {
      const g = new THREE.Group();
      const s = 0.26;
      const mkCube = (letter, bg, border, x, y, z, ry) => {
        const face = mat(0xffffff, { map: T.alphabetBlockFace(letter, bg, border), roughness: 0.58 });
        addMesh(g, new THREE.BoxGeometry(s, s, s), face, x, y, z, 0, ry || 0, 0);
      };
      mkCube('A', '#fff6dc', '#ef476f', -0.15, s / 2, 0.05, 0.18);
      mkCube('B', '#e6f7ff', '#118ab2', 0.16, s / 2, -0.04, -0.22);
      mkCube('C', '#edffe6', '#06a77d', 0.01, s * 1.5, 0.0, 0.35);
      return g;
    },

    brick_stack() {
      const g = new THREE.Group();
      const colors = [0xff595e, 0xffca3a, 0x8ac926, 0x1982c4];
      colors.forEach((col, i) => {
        const m = mat(col, { roughness: 0.35 });
        const y = 0.075 + i * 0.15;
        const rot = i % 2 === 0 ? 0.08 : -0.12;
        addMesh(g, new THREE.BoxGeometry(0.46 - i * 0.04, 0.14, 0.24), m, 0, y, 0, 0, rot, 0);
        // Studs on top brick
        if (i === colors.length - 1) {
          addMesh(g, new THREE.CylinderGeometry(0.04, 0.04, 0.04, 10), m, -0.09, y + 0.08, 0);
          addMesh(g, new THREE.CylinderGeometry(0.04, 0.04, 0.04, 10), m, 0.09, y + 0.08, 0);
        }
      });
      return g;
    },

    rainbow_rings() {
      const g = new THREE.Group();
      const wood = mat(0xdca970, { roughness: 0.65 });
      addMesh(g, new THREE.CylinderGeometry(0.24, 0.27, 0.06, 18), wood, 0, 0.03, 0);
      addMesh(g, new THREE.CylinderGeometry(0.045, 0.055, 0.56, 12), wood, 0, 0.30, 0);
      const cols = [0xef476f, 0xff9f1c, 0xffd166, 0x06d6a0, 0x118ab2];
      cols.forEach((col, i) => {
        const r = 0.20 - i * 0.025;
        addMesh(g, new THREE.TorusGeometry(r, 0.052, 12, 22), mat(col, { roughness: 0.4 }), 0, 0.10 + i * 0.095, 0, Math.PI / 2, 0, 0);
      });
      addMesh(g, new THREE.SphereGeometry(0.08, 14, 12), mat(0x9b5de5, { roughness: 0.38 }), 0, 0.60, 0);
      return g;
    },

    blue_car(opts) {
      const g = new THREE.Group();
      const bodyMat = mat(opts.color || 0x3a86ff, { roughness: 0.32, metalness: 0.12 });
      const glassMat = mat(0xd8f3ff, { roughness: 0.18, metalness: 0.1 });
      const wheelMat = mat(0x2f2f38, { roughness: 0.78 });
      const hubMat = mat(0xffd166, { roughness: 0.4 });
      const lightMat = mat(0xfff3b0, { emissive: 0xffe066, emissiveIntensity: 0.25 });

      // Main chassis
      addMesh(g, new THREE.BoxGeometry(0.46, 0.18, 0.76), bodyMat, 0, 0.18, 0);
      // Cabin
      addMesh(g, new THREE.BoxGeometry(0.38, 0.18, 0.38), bodyMat, 0, 0.34, -0.05);
      addMesh(g, new THREE.BoxGeometry(0.39, 0.12, 0.32), glassMat, 0, 0.35, -0.05);
      // Headlights
      addMesh(g, new THREE.SphereGeometry(0.045, 10, 10), lightMat, -0.14, 0.19, 0.38);
      addMesh(g, new THREE.SphereGeometry(0.045, 10, 10), lightMat, 0.14, 0.19, 0.38);
      // 4 Wheels
      const wheelPos = [[-0.24, 0.11, 0.22], [0.24, 0.11, 0.22], [-0.24, 0.11, -0.22], [0.24, 0.11, -0.22]];
      wheelPos.forEach(([x, y, z]) => {
        addMesh(g, new THREE.CylinderGeometry(0.11, 0.11, 0.08, 16), wheelMat, x, y, z, 0, 0, Math.PI / 2);
        addMesh(g, new THREE.CylinderGeometry(0.05, 0.05, 0.09, 10), hubMat, x, y, z, 0, 0, Math.PI / 2);
      });
      return g;
    },

    red_train() {
      const g = new THREE.Group();
      const red = mat(0xe63946, { roughness: 0.38 });
      const blue = mat(0x457b9d, { roughness: 0.45 });
      const yellow = mat(0xffd166, { roughness: 0.42 });
      const wheelMat = mat(0x2d2d34, { roughness: 0.7 });

      addMesh(g, new THREE.BoxGeometry(0.42, 0.12, 0.78), blue, 0, 0.14, 0);
      addMesh(g, new THREE.CylinderGeometry(0.16, 0.16, 0.42, 16), red, 0, 0.30, 0.14, Math.PI / 2, 0, 0);
      addMesh(g, new THREE.BoxGeometry(0.38, 0.34, 0.28), red, 0, 0.36, -0.20);
      addMesh(g, new THREE.BoxGeometry(0.44, 0.06, 0.34), yellow, 0, 0.55, -0.20);
      // Funnel
      addMesh(g, new THREE.CylinderGeometry(0.08, 0.05, 0.20, 12), yellow, 0, 0.50, 0.22);
      // Wheels
      [[-0.22, 0.10, 0.22], [0.22, 0.10, 0.22], [-0.22, 0.10, -0.20], [0.22, 0.10, -0.20]].forEach(([x, y, z]) => {
        addMesh(g, new THREE.CylinderGeometry(0.10, 0.10, 0.06, 14), wheelMat, x, y, z, 0, 0, Math.PI / 2);
      });
      return g;
    },

    toy_robot() {
      const g = new THREE.Group();
      const metal = mat(0x56cfe1, { roughness: 0.32, metalness: 0.25 });
      const accent = mat(0xff9f1c, { roughness: 0.4 });
      const screen = mat(0x264653, { roughness: 0.2 });
      const eye = mat(0x80ffdb, { emissive: 0x48bfe3, emissiveIntensity: 0.4 });

      // Legs
      addMesh(g, new THREE.BoxGeometry(0.11, 0.22, 0.14), accent, -0.11, 0.11, 0);
      addMesh(g, new THREE.BoxGeometry(0.11, 0.22, 0.14), accent, 0.11, 0.11, 0);
      // Torso
      addMesh(g, new THREE.BoxGeometry(0.38, 0.34, 0.24), metal, 0, 0.38, 0);
      addMesh(g, new THREE.BoxGeometry(0.24, 0.14, 0.04), screen, 0, 0.40, 0.12);
      // Arms
      addMesh(g, new THREE.CapsuleGeometry(0.048, 0.18, 6, 8), accent, -0.25, 0.38, 0, 0, 0, 0.2);
      addMesh(g, new THREE.CapsuleGeometry(0.048, 0.18, 6, 8), accent, 0.25, 0.38, 0, 0, 0, -0.2);
      // Head + antenna
      addMesh(g, new THREE.BoxGeometry(0.30, 0.24, 0.24), metal, 0, 0.68, 0);
      addMesh(g, new THREE.SphereGeometry(0.036, 10, 10), eye, -0.075, 0.70, 0.12);
      addMesh(g, new THREE.SphereGeometry(0.036, 10, 10), eye, 0.075, 0.70, 0.12);
      addMesh(g, new THREE.CylinderGeometry(0.015, 0.015, 0.14, 8), accent, 0, 0.86, 0);
      addMesh(g, new THREE.SphereGeometry(0.045, 10, 10), mat(0xef476f), 0, 0.94, 0);
      return g;
    },

    xylophone() {
      const g = new THREE.Group();
      const wood = mat(0xd49c64, { roughness: 0.6 });
      addMesh(g, new THREE.BoxGeometry(0.70, 0.07, 0.36), wood, 0, 0.04, 0);
      const cols = [0xef476f, 0xff9f1c, 0xffd166, 0x06d6a0, 0x118ab2, 0x9b5de5];
      cols.forEach((col, i) => {
        const len = 0.34 - i * 0.025;
        addMesh(g, new THREE.BoxGeometry(0.085, 0.035, len), mat(col, { roughness: 0.35 }), -0.26 + i * 0.104, 0.095, 0);
      });
      // Mallet
      addMesh(g, new THREE.CylinderGeometry(0.012, 0.012, 0.36, 8), wood, 0.10, 0.14, 0.24, 0, 0, Math.PI / 2 - 0.15);
      addMesh(g, new THREE.SphereGeometry(0.036, 10, 10), mat(0xef476f), 0.28, 0.14, 0.24);
      return g;
    },

    toy_drum() {
      const g = new THREE.Group();
      const shell = mat(0xff6b6b, { roughness: 0.42 });
      const head = mat(0xfff9e8, { roughness: 0.7 });
      const rim = mat(0xffd166, { roughness: 0.35 });

      addMesh(g, new THREE.CylinderGeometry(0.28, 0.28, 0.32, 22), shell, 0, 0.16, 0);
      addMesh(g, new THREE.CylinderGeometry(0.27, 0.27, 0.03, 22), head, 0, 0.325, 0);
      addMesh(g, new THREE.TorusGeometry(0.28, 0.026, 8, 22), rim, 0, 0.32, 0, Math.PI / 2, 0, 0);
      addMesh(g, new THREE.TorusGeometry(0.28, 0.026, 8, 22), rim, 0, 0.03, 0, Math.PI / 2, 0, 0);
      // Crossed drumsticks on top
      const stick = mat(0xdca970);
      addMesh(g, new THREE.CylinderGeometry(0.014, 0.014, 0.42, 8), stick, 0, 0.36, 0, Math.PI / 2, 0.4, 0);
      addMesh(g, new THREE.CylinderGeometry(0.014, 0.014, 0.42, 8), stick, 0, 0.37, 0, Math.PI / 2, -0.4, 0);
      return g;
    },

    pencil(opts) {
      const g = new THREE.Group();
      const bodyCol = mat(opts.color || 0xffd166, { roughness: 0.48 });
      const wood = mat(0xf3cfa4, { roughness: 0.75 });
      const tip = mat(0x3a3a40, { roughness: 0.5 });
      const eraser = mat(0xff8fab, { roughness: 0.72 });
      const metal = mat(0xd9d9d9, { roughness: 0.3, metalness: 0.65 });

      // Tilted slightly upright/diagonal so it's big, chunky, and easy to see on floor
      const p = new THREE.Group();
      p.position.y = 0.09;
      p.rotation.z = Math.PI / 2 - 0.14;
      addMesh(p, new THREE.CylinderGeometry(0.06, 0.06, 0.56, 6), bodyCol, 0, 0, 0);
      addMesh(p, new THREE.ConeGeometry(0.06, 0.16, 6), wood, 0, 0.36, 0);
      addMesh(p, new THREE.ConeGeometry(0.024, 0.065, 6), tip, 0, 0.42, 0);
      addMesh(p, new THREE.CylinderGeometry(0.062, 0.062, 0.07, 12), metal, 0, -0.31, 0);
      addMesh(p, new THREE.CylinderGeometry(0.058, 0.058, 0.09, 12), eraser, 0, -0.38, 0);
      g.add(p);
      return g;
    },

    crayon(opts) {
      const g = new THREE.Group();
      const col = mat(opts.color || 0xef476f, { roughness: 0.42 });
      const wrap = mat(0xfff7e6, { roughness: 0.75 });
      const band = mat(0x333333, { roughness: 0.7 });

      const p = new THREE.Group();
      p.position.y = 0.085;
      p.rotation.z = Math.PI / 2 - 0.1;
      addMesh(p, new THREE.CylinderGeometry(0.072, 0.072, 0.50, 14), col, 0, 0, 0);
      addMesh(p, new THREE.CylinderGeometry(0.075, 0.075, 0.28, 14), wrap, 0, -0.02, 0);
      addMesh(p, new THREE.CylinderGeometry(0.077, 0.077, 0.035, 14), band, 0, 0.08, 0);
      addMesh(p, new THREE.CylinderGeometry(0.077, 0.077, 0.035, 14), band, 0, -0.12, 0);
      addMesh(p, new THREE.ConeGeometry(0.072, 0.16, 14), col, 0, 0.33, 0);
      g.add(p);
      return g;
    },

    paintbrush(opts) {
      const g = new THREE.Group();
      const handle = mat(opts.color || 0x2ec4b6, { roughness: 0.45 });
      const metal = mat(0xe2e2e2, { roughness: 0.28, metalness: 0.7 });
      const bristle = mat(0x6d4c3d, { roughness: 0.85 });
      const paintTip = mat(0xff595e, { roughness: 0.3 });

      const p = new THREE.Group();
      p.position.y = 0.085;
      p.rotation.z = Math.PI / 2 - 0.12;
      addMesh(p, new THREE.CylinderGeometry(0.048, 0.032, 0.56, 12), handle, 0, -0.04, 0);
      addMesh(p, new THREE.CylinderGeometry(0.056, 0.05, 0.10, 12), metal, 0, 0.28, 0);
      addMesh(p, new THREE.ConeGeometry(0.06, 0.17, 12), bristle, 0, 0.40, 0);
      addMesh(p, new THREE.SphereGeometry(0.045, 10, 10), paintTip, 0, 0.46, 0);
      g.add(p);
      return g;
    },

    scissors() {
      const g = new THREE.Group();
      const handle = mat(0xff9f1c, { roughness: 0.45 });
      const blade = mat(0xcfd8dc, { roughness: 0.25, metalness: 0.75 });
      const pin = mat(0x555555, { metalness: 0.6 });

      const s = new THREE.Group();
      s.position.y = 0.06;
      addMesh(s, new THREE.TorusGeometry(0.095, 0.028, 8, 16), handle, -0.16, 0, -0.10, Math.PI / 2, 0, 0);
      addMesh(s, new THREE.TorusGeometry(0.095, 0.028, 8, 16), handle, -0.16, 0, 0.10, Math.PI / 2, 0, 0);
      addMesh(s, new THREE.BoxGeometry(0.36, 0.025, 0.055), blade, 0.12, 0.01, -0.02, 0, 0.16, 0);
      addMesh(s, new THREE.BoxGeometry(0.36, 0.025, 0.055), blade, 0.12, -0.01, 0.02, 0, -0.16, 0);
      addMesh(s, new THREE.CylinderGeometry(0.026, 0.026, 0.05, 10), pin, -0.02, 0, 0);
      g.add(s);
      return g;
    },

    glue_stick() {
      const g = new THREE.Group();
      addMesh(g, new THREE.CylinderGeometry(0.11, 0.11, 0.40, 16), mat(0xffffff, { roughness: 0.45 }), 0, 0.22, 0);
      addMesh(g, new THREE.CylinderGeometry(0.114, 0.114, 0.20, 16), mat(0x9b5de5, { roughness: 0.42 }), 0, 0.22, 0);
      addMesh(g, new THREE.CylinderGeometry(0.118, 0.118, 0.14, 16), mat(0xffd166, { roughness: 0.35 }), 0, 0.48, 0);
      addMesh(g, new THREE.CylinderGeometry(0.116, 0.116, 0.06, 16), mat(0xff6b6b, { roughness: 0.4 }), 0, 0.03, 0);
      return g;
    },

    paint_palette() {
      const g = new THREE.Group();
      const wood = mat(0xe6be8a, { roughness: 0.58 });
      const base = addMesh(g, new THREE.CylinderGeometry(0.34, 0.34, 0.05, 22), wood, 0, 0.035, 0);
      base.scale.set(1.15, 1, 0.9);
      const blobs = [
        [0xef476f, -0.20, 0.08, -0.08],
        [0xff9f1c, -0.08, 0.08, -0.19],
        [0xffd166, 0.10, 0.08, -0.18],
        [0x06d6a0, 0.22, 0.08, -0.05],
        [0x118ab2, 0.16, 0.08, 0.14],
        [0x9b5de5, -0.02, 0.08, 0.18]
      ];
      blobs.forEach(([col, x, y, z]) => {
        const b = addMesh(g, new THREE.SphereGeometry(0.065, 12, 10), mat(col, { roughness: 0.25 }), x, y, z);
        b.scale.set(1, 0.55, 1);
      });
      return g;
    },

    watercolor_box() {
      const g = new THREE.Group();
      addMesh(g, new THREE.BoxGeometry(0.62, 0.08, 0.34), mat(0xfafaff, { roughness: 0.38 }), 0, 0.04, 0);
      const cols = [0xef476f, 0xff9f1c, 0xffd166, 0x06d6a0, 0x118ab2, 0x9b5de5];
      cols.forEach((c, i) => {
        const cx = -0.22 + (i % 3) * 0.22;
        const cz = i < 3 ? -0.07 : 0.07;
        addMesh(g, new THREE.CylinderGeometry(0.058, 0.058, 0.03, 14), mat(c, { roughness: 0.3 }), cx, 0.085, cz);
      });
      return g;
    },

    // Clothes
    tshirt(opts) {
      const g = new THREE.Group();
      const cloth = mat(opts.color || 0xff758f, { roughness: 0.88 });
      const trim = mat(0xffffff, { roughness: 0.85 });

      // Neatly folded / slightly puffy kids shirt
      addMesh(g, new THREE.BoxGeometry(0.52, 0.13, 0.56), cloth, 0, 0.07, 0);
      addMesh(g, new THREE.BoxGeometry(0.24, 0.11, 0.24), cloth, -0.32, 0.065, -0.12, 0, 0.28, 0);
      addMesh(g, new THREE.BoxGeometry(0.24, 0.11, 0.24), cloth, 0.32, 0.065, -0.12, 0, -0.28, 0);
      addMesh(g, new THREE.TorusGeometry(0.11, 0.025, 8, 16), trim, 0, 0.135, -0.20, Math.PI / 2, 0, 0);
      // Cute star emblem on chest
      addMesh(g, new THREE.CylinderGeometry(0.085, 0.085, 0.02, 5), mat(0xffe66d), 0, 0.14, 0.04);
      return g;
    },

    jacket(opts) {
      const g = new THREE.Group();
      const cloth = mat(opts.color || 0xe63946, { roughness: 0.82 });
      const zip = mat(0xffd166, { roughness: 0.4 });
      const cuff = mat(0xfff1e6, { roughness: 0.85 });

      addMesh(g, new THREE.BoxGeometry(0.56, 0.16, 0.60), cloth, 0, 0.08, 0);
      addMesh(g, new THREE.BoxGeometry(0.26, 0.13, 0.26), cloth, -0.34, 0.075, -0.10, 0, 0.22, 0);
      addMesh(g, new THREE.BoxGeometry(0.26, 0.13, 0.26), cloth, 0.34, 0.075, -0.10, 0, -0.22, 0);
      addMesh(g, new THREE.BoxGeometry(0.04, 0.02, 0.58), zip, 0, 0.165, 0);
      addMesh(g, new THREE.BoxGeometry(0.22, 0.05, 0.10), cuff, 0, 0.175, -0.24);
      return g;
    },

    jeans() {
      const g = new THREE.Group();
      const denim = mat(0x457b9d, { roughness: 0.9 });
      const stitch = mat(0xffd166, { roughness: 0.8 });
      addMesh(g, new THREE.BoxGeometry(0.54, 0.12, 0.26), denim, 0, 0.06, -0.16);
      addMesh(g, new THREE.BoxGeometry(0.22, 0.11, 0.42), denim, -0.15, 0.058, 0.14, 0, 0.06, 0);
      addMesh(g, new THREE.BoxGeometry(0.22, 0.11, 0.42), denim, 0.15, 0.058, 0.14, 0, -0.06, 0);
      addMesh(g, new THREE.BoxGeometry(0.50, 0.02, 0.04), stitch, 0, 0.125, -0.24);
      return g;
    },

    cozy_socks() {
      const g = new THREE.Group();
      const sockA = mat(0x9b5de5, { roughness: 0.92 });
      const stripe = mat(0xffd166, { roughness: 0.9 });
      const toe = mat(0xff8fab, { roughness: 0.9 });

      const buildSock = (x, yaw) => {
        const sg = new THREE.Group();
        sg.position.set(x, 0.065, 0);
        sg.rotation.y = yaw;
        addMesh(sg, new THREE.CapsuleGeometry(0.065, 0.20, 6, 10), sockA, 0, 0, -0.08, Math.PI / 2, 0, 0);
        addMesh(sg, new THREE.CapsuleGeometry(0.065, 0.14, 6, 10), sockA, 0.07, 0, 0.08, Math.PI / 2, 0, -0.95);
        addMesh(sg, new THREE.CylinderGeometry(0.068, 0.068, 0.04, 12), stripe, 0, 0, -0.16, Math.PI / 2, 0, 0);
        addMesh(sg, new THREE.SphereGeometry(0.066, 10, 10), toe, 0.15, 0, 0.14);
        g.add(sg);
      };
      buildSock(-0.14, 0.25);
      buildSock(0.14, -0.35);
      return g;
    },

    sun_hat(opts) {
      const g = new THREE.Group();
      const straw = mat(opts.color || 0xffd166, { roughness: 0.78 });
      const ribbon = mat(0xef476f, { roughness: 0.65 });
      addMesh(g, new THREE.CylinderGeometry(0.38, 0.42, 0.04, 24), straw, 0, 0.03, 0);
      addMesh(g, new THREE.SphereGeometry(0.22, 18, 14, 0, Math.PI * 2, 0, Math.PI / 2), straw, 0, 0.05, 0);
      addMesh(g, new THREE.TorusGeometry(0.22, 0.028, 8, 22), ribbon, 0, 0.08, 0, Math.PI / 2, 0, 0);
      return g;
    },

    striped_scarf() {
      const g = new THREE.Group();
      const c1 = mat(0x06d6a0, { roughness: 0.9 });
      const c2 = mat(0xfff3b0, { roughness: 0.9 });
      addMesh(g, new THREE.TorusGeometry(0.22, 0.075, 10, 20), c1, 0, 0.08, 0, Math.PI / 2, 0, 0);
      addMesh(g, new THREE.BoxGeometry(0.14, 0.06, 0.36), c1, 0.16, 0.05, 0.20, 0, -0.35, 0);
      addMesh(g, new THREE.BoxGeometry(0.145, 0.065, 0.08), c2, 0.20, 0.052, 0.28, 0, -0.35, 0);
      addMesh(g, new THREE.BoxGeometry(0.145, 0.065, 0.08), c2, 0.11, 0.052, 0.10, 0, -0.35, 0);
      return g;
    },

    // Kitchen
    red_apple() {
      const g = new THREE.Group();
      const red = mat(0xe63946, { roughness: 0.26, metalness: 0.04 });
      const stem = mat(0x6f4e37, { roughness: 0.8 });
      const leaf = mat(0x52b788, { roughness: 0.55 });
      const apple = addMesh(g, new THREE.SphereGeometry(0.24, 18, 16), red, 0, 0.23, 0);
      apple.scale.set(1.06, 0.96, 1.06);
      addMesh(g, new THREE.CylinderGeometry(0.02, 0.026, 0.12, 8), stem, 0, 0.48, 0, 0, 0, 0.18);
      const lf = addMesh(g, new THREE.SphereGeometry(0.08, 10, 8), leaf, 0.08, 0.48, 0, 0.2, 0, -0.45);
      lf.scale.set(1.3, 0.3, 0.7);
      return g;
    },

    yellow_banana() {
      const g = new THREE.Group();
      const yel = mat(0xffe135, { roughness: 0.38 });
      const tip = mat(0x6c584c, { roughness: 0.85 });
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.26, 0.12, 0),
        new THREE.Vector3(-0.08, 0.07, 0.05),
        new THREE.Vector3(0.12, 0.10, 0.02),
        new THREE.Vector3(0.28, 0.24, -0.04)
      ]);
      addMesh(g, new THREE.TubeGeometry(curve, 16, 0.075, 10, false), yel, 0, 0.02, 0);
      addMesh(g, new THREE.SphereGeometry(0.045, 8, 8), tip, -0.27, 0.14, 0);
      addMesh(g, new THREE.CylinderGeometry(0.025, 0.04, 0.09, 8), tip, 0.30, 0.28, -0.05, 0, 0, -0.45);
      return g;
    },

    orange_fruit() {
      const g = new THREE.Group();
      addMesh(g, new THREE.SphereGeometry(0.23, 18, 16), mat(0xff8c00, { roughness: 0.52 }), 0, 0.23, 0);
      addMesh(g, new THREE.CylinderGeometry(0.03, 0.03, 0.04, 8), mat(0x3a7d44), 0, 0.46, 0);
      const lf = addMesh(g, new THREE.SphereGeometry(0.07, 10, 8), mat(0x52b788), 0.07, 0.47, 0, 0, 0, -0.35);
      lf.scale.set(1.2, 0.3, 0.7);
      return g;
    },

    blue_mug() {
      const g = new THREE.Group();
      const ceramic = mat(0x4ea8de, { roughness: 0.22 });
      const inside = mat(0xfff9ef, { roughness: 0.28 });
      addMesh(g, new THREE.CylinderGeometry(0.20, 0.18, 0.36, 20), ceramic, 0, 0.18, 0);
      addMesh(g, new THREE.CylinderGeometry(0.17, 0.17, 0.03, 18), inside, 0, 0.35, 0);
      addMesh(g, new THREE.TorusGeometry(0.11, 0.032, 8, 16, Math.PI), ceramic, 0.19, 0.19, 0, 0, 0, -Math.PI / 2);
      return g;
    },

    yellow_plate() {
      const g = new THREE.Group();
      const plate = mat(0xffd166, { roughness: 0.26 });
      const center = mat(0xfffdf2, { roughness: 0.28 });
      addMesh(g, new THREE.CylinderGeometry(0.34, 0.26, 0.06, 24), plate, 0, 0.03, 0);
      addMesh(g, new THREE.CylinderGeometry(0.23, 0.23, 0.02, 22), center, 0, 0.055, 0);
      return g;
    },

    wooden_spoon() {
      const g = new THREE.Group();
      const wood = mat(0xd49b5a, { roughness: 0.65 });
      const s = new THREE.Group();
      s.position.y = 0.05;
      addMesh(s, new THREE.CylinderGeometry(0.028, 0.034, 0.56, 10), wood, 0.06, 0, 0, 0, 0, Math.PI / 2);
      const bowl = addMesh(s, new THREE.SphereGeometry(0.12, 14, 12), wood, -0.28, 0.01, 0);
      bowl.scale.set(1.25, 0.42, 0.92);
      g.add(s);
      return g;
    },

    milk_carton() {
      const g = new THREE.Group();
      const white = mat(0xffffff, { roughness: 0.48 });
      const blue = mat(0x4cc9f0, { roughness: 0.48 });
      addMesh(g, new THREE.BoxGeometry(0.28, 0.42, 0.28), white, 0, 0.21, 0);
      addMesh(g, new THREE.BoxGeometry(0.29, 0.14, 0.29), blue, 0, 0.22, 0);
      // Gable roof top
      const roof = addMesh(g, new THREE.ConeGeometry(0.20, 0.16, 4), blue, 0, 0.50, 0, 0, Math.PI / 4, 0);
      roof.scale.set(1, 1, 1);
      addMesh(g, new THREE.BoxGeometry(0.28, 0.06, 0.04), white, 0, 0.58, 0);
      return g;
    },

    // Garden
    flower_pot(opts) {
      const g = new THREE.Group();
      const terra = mat(0xd9734e, { roughness: 0.78 });
      const soil = mat(0x5c3d2e, { roughness: 0.95 });
      const stem = mat(0x40916c, { roughness: 0.65 });
      const petal = mat(opts.petalColor || 0xff758f, { roughness: 0.52 });
      const center = mat(0xffd166, { roughness: 0.45 });

      addMesh(g, new THREE.CylinderGeometry(0.22, 0.16, 0.28, 16), terra, 0, 0.14, 0);
      addMesh(g, new THREE.CylinderGeometry(0.24, 0.23, 0.06, 16), terra, 0, 0.28, 0);
      addMesh(g, new THREE.CylinderGeometry(0.19, 0.19, 0.04, 14), soil, 0, 0.29, 0);

      // Stem + leaves
      addMesh(g, new THREE.CylinderGeometry(0.022, 0.025, 0.36, 8), stem, 0, 0.48, 0);
      const lf1 = addMesh(g, new THREE.SphereGeometry(0.08, 10, 8), stem, -0.08, 0.44, 0, 0, 0, 0.5);
      lf1.scale.set(1.3, 0.35, 0.7);
      const lf2 = addMesh(g, new THREE.SphereGeometry(0.08, 10, 8), stem, 0.08, 0.48, 0, 0, 0, -0.5);
      lf2.scale.set(1.3, 0.35, 0.7);

      // Blossom
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        addMesh(g, new THREE.SphereGeometry(0.075, 10, 10), petal, Math.cos(a) * 0.10, 0.68 + Math.sin(a) * 0.04, Math.sin(a) * 0.10);
      }
      addMesh(g, new THREE.SphereGeometry(0.08, 12, 12), center, 0, 0.69, 0);
      return g;
    },

    orange_carrot() {
      const g = new THREE.Group();
      const org = mat(0xff7b00, { roughness: 0.52 });
      const grn = mat(0x52b788, { roughness: 0.65 });
      const c = new THREE.Group();
      c.position.y = 0.09;
      c.rotation.z = Math.PI / 2 - 0.12;
      addMesh(c, new THREE.ConeGeometry(0.11, 0.54, 14), org, 0, 0, 0);
      addMesh(c, new THREE.ConeGeometry(0.06, 0.18, 8), grn, -0.04, -0.34, 0, 0, 0, 0.35);
      addMesh(c, new THREE.ConeGeometry(0.06, 0.18, 8), grn, 0.04, -0.34, 0, 0, 0, -0.35);
      addMesh(c, new THREE.ConeGeometry(0.055, 0.20, 8), grn, 0, -0.36, 0.04, 0.3, 0, 0);
      g.add(c);
      return g;
    },

    strawberry_basket() {
      const g = new THREE.Group();
      const box = mat(0xd4a373, { roughness: 0.8 });
      const berry = mat(0xe63946, { roughness: 0.35 });
      const leaf = mat(0x52b788, { roughness: 0.6 });
      addMesh(g, new THREE.BoxGeometry(0.42, 0.18, 0.36), box, 0, 0.09, 0);
      [[-0.10, 0.23, -0.06], [0.10, 0.23, -0.05], [0, 0.24, 0.08], [-0.08, 0.28, 0.02], [0.09, 0.27, 0.04]].forEach(([x, y, z]) => {
        addMesh(g, new THREE.SphereGeometry(0.085, 12, 10), berry, x, y, z);
        addMesh(g, new THREE.CylinderGeometry(0.04, 0.01, 0.03, 6), leaf, x, y + 0.08, z);
      });
      return g;
    },

    mini_shovel() {
      const g = new THREE.Group();
      const handle = mat(0xff9f1c, { roughness: 0.45 });
      const metal = mat(0x8ecae6, { roughness: 0.32, metalness: 0.45 });
      const s = new THREE.Group();
      s.position.y = 0.06;
      addMesh(s, new THREE.CylinderGeometry(0.036, 0.036, 0.34, 10), handle, -0.18, 0, 0, 0, 0, Math.PI / 2);
      addMesh(s, new THREE.SphereGeometry(0.048, 10, 10), handle, -0.35, 0, 0);
      const scoop = addMesh(s, new THREE.BoxGeometry(0.30, 0.04, 0.20), metal, 0.14, 0, 0);
      scoop.rotation.x = 0.1;
      addMesh(s, new THREE.ConeGeometry(0.11, 0.14, 4), metal, 0.33, 0, 0, 0, Math.PI / 4, -Math.PI / 2);
      g.add(s);
      return g;
    },

    garden_gloves() {
      const g = new THREE.Group();
      const cloth = mat(0x72efdd, { roughness: 0.85 });
      const cuff = mat(0xffb703, { roughness: 0.82 });
      const mkGlove = (x, ry) => {
        const gl = new THREE.Group();
        gl.position.set(x, 0.045, 0);
        gl.rotation.y = ry;
        addMesh(gl, new THREE.BoxGeometry(0.22, 0.07, 0.26), cloth, 0, 0, 0);
        addMesh(gl, new THREE.BoxGeometry(0.24, 0.075, 0.09), cuff, 0, 0, -0.16);
        addMesh(gl, new THREE.BoxGeometry(0.08, 0.06, 0.12), cloth, 0.13, 0, 0.02, 0, -0.5, 0);
        g.add(gl);
      };
      mkGlove(-0.15, 0.15);
      mkGlove(0.15, -0.2);
      return g;
    },

    watering_can() {
      const g = new THREE.Group();
      const can = mat(0x52b788, { roughness: 0.36, metalness: 0.12 });
      const rose = mat(0xffd166, { roughness: 0.35, metalness: 0.2 });

      addMesh(g, new THREE.CylinderGeometry(0.21, 0.24, 0.36, 18), can, 0, 0.18, 0);
      addMesh(g, new THREE.CylinderGeometry(0.032, 0.055, 0.42, 10), can, 0.28, 0.26, 0, 0, 0, -0.95);
      addMesh(g, new THREE.CylinderGeometry(0.08, 0.04, 0.08, 12), rose, 0.45, 0.38, 0, 0, 0, -0.95);
      addMesh(g, new THREE.TorusGeometry(0.17, 0.028, 8, 18, Math.PI * 1.25), can, -0.16, 0.24, 0, 0, 0, Math.PI * 0.45);
      return g;
    },

    // School Routine, Bathroom Hygiene, Eco Recycling & Mealtime Objects (Levels 11–15)
    lunch_box(opts) {
      const g = new THREE.Group();
      const box = mat(opts.color || 0xff9f1c, { roughness: 0.38 });
      const lid = mat(0xfff5d6, { roughness: 0.35 });
      const latch = mat(0xef476f, { roughness: 0.4 });
      addMesh(g, new THREE.BoxGeometry(0.52, 0.20, 0.38), box, 0, 0.10, 0);
      addMesh(g, new THREE.BoxGeometry(0.54, 0.06, 0.40), lid, 0, 0.22, 0);
      addMesh(g, new THREE.BoxGeometry(0.14, 0.08, 0.05), latch, 0, 0.18, 0.20);
      addMesh(g, new THREE.TorusGeometry(0.10, 0.022, 8, 14, Math.PI), latch, 0, 0.25, 0);
      return g;
    },

    water_bottle(opts) {
      const g = new THREE.Group();
      const body = mat(opts.color || 0x4cc9f0, { roughness: 0.26 });
      const cap = mat(0xffd166, { roughness: 0.35 });
      const band = mat(0xffffff, { roughness: 0.55 });
      addMesh(g, new THREE.CylinderGeometry(0.13, 0.13, 0.42, 18), body, 0, 0.21, 0);
      addMesh(g, new THREE.CylinderGeometry(0.135, 0.135, 0.10, 18), band, 0, 0.22, 0);
      addMesh(g, new THREE.CylinderGeometry(0.095, 0.12, 0.09, 16), cap, 0, 0.46, 0);
      addMesh(g, new THREE.CylinderGeometry(0.032, 0.032, 0.10, 10), mat(0xef476f), 0.03, 0.54, 0, 0, 0, -0.2);
      return g;
    },

    pencil_case(opts) {
      const g = new THREE.Group();
      const bag = mat(opts.color || 0x9b5de5, { roughness: 0.72 });
      const zip = mat(0xffd166, { roughness: 0.35 });
      addMesh(g, new THREE.CapsuleGeometry(0.12, 0.36, 8, 14), bag, 0, 0.12, 0, 0, 0, Math.PI / 2);
      addMesh(g, new THREE.BoxGeometry(0.42, 0.025, 0.04), zip, 0, 0.23, 0);
      addMesh(g, new THREE.SphereGeometry(0.038, 10, 10), zip, 0.23, 0.23, 0);
      return g;
    },

    umbrella(opts) {
      const g = new THREE.Group();
      const canopy = mat(opts.color || 0xff5d8f, { roughness: 0.52 });
      const handle = mat(0xffd166, { roughness: 0.42 });
      const u = new THREE.Group();
      u.position.y = 0.09;
      u.rotation.z = Math.PI / 2 - 0.08;
      addMesh(u, new THREE.ConeGeometry(0.11, 0.52, 12), canopy, 0, 0.10, 0);
      addMesh(u, new THREE.CylinderGeometry(0.022, 0.022, 0.24, 10), handle, 0, -0.22, 0);
      addMesh(u, new THREE.TorusGeometry(0.065, 0.022, 8, 14, Math.PI), handle, 0.065, -0.34, 0, 0, 0, Math.PI);
      g.add(u);
      return g;
    },

    toothbrush(opts) {
      const g = new THREE.Group();
      const handle = mat(opts.color || 0x4cc9f0, { roughness: 0.32 });
      const bristle = mat(0xffffff, { roughness: 0.8 });
      const tip = mat(0xff758f, { roughness: 0.7 });
      const b = new THREE.Group();
      b.position.y = 0.06;
      addMesh(b, new THREE.BoxGeometry(0.58, 0.055, 0.075), handle, 0, 0, 0);
      addMesh(b, new THREE.BoxGeometry(0.14, 0.09, 0.065), bristle, 0.22, 0.06, 0);
      addMesh(b, new THREE.BoxGeometry(0.05, 0.095, 0.065), tip, 0.26, 0.062, 0);
      g.add(b);
      return g;
    },

    toothpaste() {
      const g = new THREE.Group();
      const tube = mat(0xffffff, { roughness: 0.38 });
      const stripe = mat(0x3a86ff, { roughness: 0.35 });
      const cap = mat(0xef476f, { roughness: 0.35 });
      const t = new THREE.Group();
      t.position.y = 0.08;
      addMesh(t, new THREE.CylinderGeometry(0.075, 0.095, 0.44, 14), tube, -0.04, 0, 0, 0, 0, Math.PI / 2);
      addMesh(t, new THREE.CylinderGeometry(0.082, 0.09, 0.16, 14), stripe, -0.04, 0, 0, 0, 0, Math.PI / 2);
      addMesh(t, new THREE.CylinderGeometry(0.048, 0.058, 0.10, 12), cap, 0.23, 0, 0, 0, 0, Math.PI / 2);
      g.add(t);
      return g;
    },

    soap_bar(opts) {
      const g = new THREE.Group();
      const soap = mat(opts.color || 0xffafcc, { roughness: 0.28 });
      const bubble = mat(0xe8f9ff, { roughness: 0.12, transparent: true, opacity: 0.78 });
      const bar = addMesh(g, new THREE.SphereGeometry(0.22, 16, 14), soap, 0, 0.09, 0);
      bar.scale.set(1.25, 0.45, 0.85);
      addMesh(g, new THREE.SphereGeometry(0.055, 10, 10), bubble, 0.16, 0.19, 0.08);
      addMesh(g, new THREE.SphereGeometry(0.038, 10, 10), bubble, 0.22, 0.24, 0.02);
      addMesh(g, new THREE.SphereGeometry(0.042, 10, 10), bubble, -0.14, 0.18, -0.06);
      return g;
    },

    folded_towel(opts) {
      const g = new THREE.Group();
      const cloth = mat(opts.color || 0x4ea8de, { roughness: 0.92 });
      const stripe = mat(0xffffff, { roughness: 0.9 });
      addMesh(g, new THREE.BoxGeometry(0.54, 0.10, 0.40), cloth, 0, 0.05, 0);
      addMesh(g, new THREE.BoxGeometry(0.52, 0.10, 0.38), cloth, 0, 0.15, 0);
      addMesh(g, new THREE.BoxGeometry(0.53, 0.03, 0.39), stripe, 0, 0.11, 0);
      addMesh(g, new THREE.CylinderGeometry(0.05, 0.05, 0.38, 10), cloth, -0.26, 0.10, 0, Math.PI / 2, 0, 0);
      return g;
    },

    toy_boat() {
      const g = new THREE.Group();
      const hull = mat(0xef476f, { roughness: 0.35 });
      const deck = mat(0xffd166, { roughness: 0.42 });
      const sail = mat(0xffffff, { roughness: 0.75 });
      const mast = mat(0xd49b5a, { roughness: 0.65 });
      addMesh(g, new THREE.BoxGeometry(0.36, 0.14, 0.48), hull, 0, 0.07, -0.04);
      const bow = addMesh(g, new THREE.CylinderGeometry(0.18, 0.14, 0.14, 3), hull, 0, 0.07, 0.28, 0, Math.PI, 0);
      bow.scale.set(1.04, 1, 1.15);
      addMesh(g, new THREE.BoxGeometry(0.28, 0.06, 0.44), deck, 0, 0.16, 0);
      addMesh(g, new THREE.CylinderGeometry(0.022, 0.022, 0.48, 8), mast, 0, 0.40, 0);
      addMesh(g, new THREE.BoxGeometry(0.03, 0.34, 0.28), sail, 0, 0.44, 0.12);
      return g;
    },

    paper_ball() {
      const g = new THREE.Group();
      const paper = mat(0xf6f4ee, { roughness: 0.92 });
      const crease = mat(0xdce6f2, { roughness: 0.9 });
      addMesh(g, new THREE.DodecahedronGeometry(0.22, 0), paper, 0, 0.21, 0, 0.4, 0.6, 0.2);
      addMesh(g, new THREE.DodecahedronGeometry(0.16, 0), crease, 0.10, 0.18, 0.08, -0.3, 0.2, 0.5);
      return g;
    },

    cardboard_box() {
      const g = new THREE.Group();
      const kraft = mat(0xcfa06d, { roughness: 0.88 });
      const tape = mat(0xeed7b0, { roughness: 0.6 });
      addMesh(g, new THREE.BoxGeometry(0.46, 0.34, 0.40), kraft, 0, 0.17, 0);
      addMesh(g, new THREE.BoxGeometry(0.47, 0.04, 0.10), tape, 0, 0.33, 0);
      addMesh(g, new THREE.BoxGeometry(0.10, 0.12, 0.41), tape, 0, 0.29, 0);
      return g;
    },

    plastic_bottle() {
      const g = new THREE.Group();
      const plastic = mat(0x90e0ef, { roughness: 0.15, transparent: true, opacity: 0.86 });
      const label = mat(0x00b4d8, { roughness: 0.45 });
      const cap = mat(0x0077b6, { roughness: 0.38 });
      addMesh(g, new THREE.CylinderGeometry(0.12, 0.12, 0.42, 16), plastic, 0, 0.21, 0);
      addMesh(g, new THREE.CylinderGeometry(0.125, 0.125, 0.14, 16), label, 0, 0.22, 0);
      addMesh(g, new THREE.CylinderGeometry(0.055, 0.115, 0.11, 14), plastic, 0, 0.47, 0);
      addMesh(g, new THREE.CylinderGeometry(0.06, 0.06, 0.06, 12), cap, 0, 0.55, 0);
      return g;
    },

    banana_peel() {
      const g = new THREE.Group();
      const yel = mat(0xffd43b, { roughness: 0.52 });
      const tip = mat(0x6b4f3a, { roughness: 0.85 });
      addMesh(g, new THREE.SphereGeometry(0.075, 10, 10), tip, 0, 0.18, 0);
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const p = new THREE.Group();
        p.rotation.y = a;
        const petal = addMesh(p, new THREE.CapsuleGeometry(0.048, 0.24, 6, 8), yel, 0.14, 0.08, 0, 0, 0, -1.15);
        petal.castShadow = true;
        g.add(p);
      }
      return g;
    },

    apple_core() {
      const g = new THREE.Group();
      const red = mat(0xe63946, { roughness: 0.35 });
      const flesh = mat(0xfff3d1, { roughness: 0.72 });
      const stem = mat(0x6f4e37, { roughness: 0.8 });
      addMesh(g, new THREE.CylinderGeometry(0.15, 0.17, 0.08, 14), red, 0, 0.04, 0);
      addMesh(g, new THREE.CylinderGeometry(0.065, 0.065, 0.24, 12), flesh, 0, 0.20, 0);
      addMesh(g, new THREE.CylinderGeometry(0.17, 0.14, 0.09, 14), red, 0, 0.35, 0);
      addMesh(g, new THREE.CylinderGeometry(0.018, 0.022, 0.10, 8), stem, 0, 0.44, 0, 0, 0, 0.2);
      return g;
    },

    soup_bowl() {
      const g = new THREE.Group();
      const bowl = mat(0xff758f, { roughness: 0.25 });
      const inside = mat(0xfff9ec, { roughness: 0.28 });
      addMesh(g, new THREE.CylinderGeometry(0.28, 0.18, 0.18, 22), bowl, 0, 0.09, 0);
      addMesh(g, new THREE.CylinderGeometry(0.24, 0.24, 0.03, 20), inside, 0, 0.175, 0);
      return g;
    }
  };

  function createDraggableItem(itemConfig) {
    const builder = ITEM_BUILDERS[itemConfig.model] || ITEM_BUILDERS.red_ball;
    const visual = builder(itemConfig.modelOpts || {});
    if (itemConfig.scale) {
      visual.scale.setScalar(itemConfig.scale);
    }
    enableShadows(visual, true, true);

    const wrapper = new THREE.Group();
    wrapper.name = `item_${itemConfig.id}`;
    wrapper.add(visual);

    // Measure bounding box for generous touch-friendly hit proxy
    const bbox = new THREE.Box3().setFromObject(visual);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    bbox.getSize(size);
    bbox.getCenter(center);

    const hitW = Math.max(size.x + 0.34, 0.72);
    const hitH = Math.max(size.y + 0.34, 0.68);
    const hitD = Math.max(size.z + 0.34, 0.72);
    const hitMesh = new THREE.Mesh(
      new THREE.BoxGeometry(hitW, hitH, hitD),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitMesh.position.copy(center);
    hitMesh.userData.isHelper = true;
    hitMesh.userData.draggableId = itemConfig.id;
    wrapper.add(hitMesh);

    const shadowRadius = Math.max(size.x, size.z) * 0.56 + 0.14;
    const shadowBlob = addContactShadow(wrapper, shadowRadius);

    return {
      group: wrapper,
      visual: visual,
      hitMesh: hitMesh,
      shadowBlob: shadowBlob,
      radius: Math.max(size.x, size.z) * 0.5
    };
  }

  // ========================================================================
  // 2. DROP-ZONE FURNITURE BUILDERS
  // ========================================================================

  function createHighlightHalo(width, depth, colorHex) {
    const r = Math.max(width, depth) * 0.88 + 0.42;
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(r * 2, r * 2),
      new THREE.MeshBasicMaterial({
        map: T.glowRing(colorHex || 'rgba(72, 224, 134, 0.95)'),
        transparent: true,
        opacity: 0.0,
        depthWrite: false
      })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = 0.025;
    mesh.userData.isHelper = true;
    return mesh;
  }

  function pickText(val, fallback) {
    if (global.HLR && global.HLR.I18n) {
      return global.HLR.I18n.pick(val) || fallback || '';
    }
    if (val && typeof val === 'object') return val.en || fallback || '';
    return val || fallback || '';
  }

  function addZonePlaque(group, textVal, y, z, bgHex, ringHex) {
    const label = pickText(textVal, '');
    const bg = bgHex || '#fffaf0';
    const ring = ringHex || '#f4a261';
    const tex = T.zoneBadge(label, bg, ring);
    const plaque = new THREE.Mesh(
      new THREE.PlaneGeometry(1.12, 0.46),
      new THREE.MeshBasicMaterial({ map: tex, transparent: true })
    );
    plaque.position.set(0, y, z);
    plaque.userData.isHelper = true;
    group.add(plaque);
    group.userData.plaqueInfo = { mesh: plaque, bgHex: bg, ringHex: ring };
    return plaque;
  }

  function updateZoneLabel(zoneObj) {
    if (!zoneObj || !zoneObj.plaqueInfo) return;
    const label = pickText(zoneObj.shortLabel, pickText(zoneObj.name, ''));
    const tex = T.zoneBadge(label, zoneObj.plaqueInfo.bgHex, zoneObj.plaqueInfo.ringHex);
    zoneObj.plaqueInfo.mesh.material.map = tex;
    zoneObj.plaqueInfo.mesh.material.needsUpdate = true;
  }

  const ZONE_BUILDERS = {
    toy_basket(cfg) {
      const g = new THREE.Group();
      const wickerMat = mat(0xffffff, { map: T.wicker('#dfa86c', '#be8144'), roughness: 0.85 });
      const rimMat = mat(cfg.accentColor || '#ff9f1c', { roughness: 0.55 });
      const cushionMat = mat(0xfff5dc, { roughness: 0.92 });

      // Tapered rounded woven toy basket
      addMesh(g, new THREE.CylinderGeometry(0.76, 0.58, 0.78, 22, 1, true), wickerMat, 0, 0.40, 0);
      addMesh(g, new THREE.CylinderGeometry(0.57, 0.57, 0.06, 20), cushionMat, 0, 0.05, 0);
      addMesh(g, new THREE.CylinderGeometry(0.68, 0.58, 0.22, 20), cushionMat, 0, 0.18, 0);
      addMesh(g, new THREE.TorusGeometry(0.76, 0.072, 10, 26), rimMat, 0, 0.79, 0, Math.PI / 2, 0, 0);
      // Side handles
      addMesh(g, new THREE.TorusGeometry(0.14, 0.032, 8, 16, Math.PI), rimMat, -0.76, 0.80, 0, 0, Math.PI / 2, 0);
      addMesh(g, new THREE.TorusGeometry(0.14, 0.032, 8, 16, Math.PI), rimMat, 0.76, 0.80, 0, 0, Math.PI / 2, 0);

      addZonePlaque(g, cfg.shortLabel || 'Toys', 0.42, 0.72, '#fff9ec', cfg.accentColor || '#ff9f1c');

      return {
        group: g,
        hitSize: [1.85, 1.55, 1.85],
        hitCenter: [0, 0.65, 0],
        labelY: 1.55,
        slots: [
          { pos: new THREE.Vector3(-0.26, 0.28, 0.06), rot: new THREE.Euler(0, 0.3, 0), scale: 0.85 },
          { pos: new THREE.Vector3(0.26, 0.28, 0.05), rot: new THREE.Euler(0, -0.35, 0), scale: 0.85 },
          { pos: new THREE.Vector3(0.0, 0.32, -0.22), rot: new THREE.Euler(0, 0.08, 0), scale: 0.82 },
          { pos: new THREE.Vector3(0.0, 0.46, 0.16), rot: new THREE.Euler(0, -0.15, 0), scale: 0.8 }
        ]
      };
    },

    bookshelf(cfg) {
      const g = new THREE.Group();
      const wood = mat(0xffffff, { map: T.furnitureWood(cfg.woodColor || '#d79e65'), roughness: 0.6 });
      const back = mat(cfg.backColor || '#fff4e0', { roughness: 0.8 });
      const accent = mat(cfg.accentColor || '#4cc9f0', { roughness: 0.55 });

      // Frame
      addMesh(g, new THREE.BoxGeometry(1.70, 2.15, 0.08), back, 0, 1.08, -0.30);
      addMesh(g, new THREE.BoxGeometry(0.12, 2.20, 0.68), wood, -0.82, 1.10, 0);
      addMesh(g, new THREE.BoxGeometry(0.12, 2.20, 0.68), wood, 0.82, 1.10, 0);
      // Shelves (base, lower, mid, top)
      [0.08, 0.72, 1.40, 2.14].forEach((sy) => {
        addMesh(g, new THREE.BoxGeometry(1.74, 0.10, 0.70), wood, 0, sy, 0);
      });
      // Cute top decorative accent strip & mini potted plant
      addMesh(g, new THREE.BoxGeometry(1.76, 0.12, 0.06), accent, 0, 2.22, 0.33);
      addMesh(g, new THREE.CylinderGeometry(0.14, 0.10, 0.20, 12), mat(0xef8354), 0.52, 2.28, 0);
      addMesh(g, new THREE.SphereGeometry(0.17, 12, 10), mat(0x52b788), 0.52, 2.46, 0);

      // A few decorative background books on the very bottom shelf so it feels authentic
      const decoCols = [0xffb4a2, 0xb5ead7, 0xc7ceea];
      decoCols.forEach((c, i) => {
        addMesh(g, new THREE.BoxGeometry(0.12, 0.44, 0.36), mat(c), -0.58 + i * 0.14, 0.35, -0.05);
      });

      addZonePlaque(g, cfg.shortLabel || 'Books', 2.42, 0.24, '#eef8ff', cfg.accentColor || '#3a86ff');

      return {
        group: g,
        hitSize: [2.05, 2.45, 1.25],
        hitCenter: [0, 1.18, 0.1],
        labelY: 2.75,
        slots: [
          { pos: new THREE.Vector3(-0.46, 1.70, 0.04), rot: new THREE.Euler(0, 0.06, Math.PI / 2), scale: 0.9 },
          { pos: new THREE.Vector3(-0.14, 1.70, 0.04), rot: new THREE.Euler(0, -0.04, Math.PI / 2), scale: 0.9 },
          { pos: new THREE.Vector3(0.20, 1.70, 0.04), rot: new THREE.Euler(0, 0.04, Math.PI / 2), scale: 0.9 },
          { pos: new THREE.Vector3(-0.34, 1.02, 0.04), rot: new THREE.Euler(0, 0.03, Math.PI / 2), scale: 0.9 },
          { pos: new THREE.Vector3(0.06, 1.02, 0.04), rot: new THREE.Euler(0, -0.05, Math.PI / 2), scale: 0.9 },
          { pos: new THREE.Vector3(0.42, 1.02, 0.04), rot: new THREE.Euler(0, 0.02, Math.PI / 2), scale: 0.9 }
        ]
      };
    },

    color_shelf(cfg) {
      // Dedicated color-coded bookshelf cubby for Level 5 Color Recognition!
      const g = new THREE.Group();
      const accentHex = cfg.accentColor || '#ef476f';
      const bodyMat = mat(accentHex, { roughness: 0.48 });
      const innerMat = mat(0xfffdf7, { roughness: 0.78 });

      addMesh(g, new THREE.BoxGeometry(1.36, 1.48, 0.08), innerMat, 0, 0.74, -0.28);
      addMesh(g, new THREE.BoxGeometry(0.11, 1.54, 0.64), bodyMat, -0.66, 0.77, 0);
      addMesh(g, new THREE.BoxGeometry(0.11, 1.54, 0.64), bodyMat, 0.66, 0.77, 0);
      addMesh(g, new THREE.BoxGeometry(1.42, 0.11, 0.66), bodyMat, 0, 0.06, 0);
      addMesh(g, new THREE.BoxGeometry(1.42, 0.10, 0.66), bodyMat, 0, 0.78, 0);
      addMesh(g, new THREE.BoxGeometry(1.42, 0.12, 0.68), bodyMat, 0, 1.50, 0);

      addZonePlaque(g, cfg.shortLabel || 'Color', 1.82, 0.24, '#ffffff', accentHex);

      return {
        group: g,
        hitSize: [1.65, 1.85, 1.15],
        hitCenter: [0, 0.82, 0.05],
        labelY: 2.15,
        slots: [
          { pos: new THREE.Vector3(-0.24, 1.07, 0.04), rot: new THREE.Euler(0, 0.05, Math.PI / 2), scale: 0.88 },
          { pos: new THREE.Vector3(0.24, 1.07, 0.04), rot: new THREE.Euler(0, -0.05, Math.PI / 2), scale: 0.88 },
          { pos: new THREE.Vector3(0.0, 0.13, 0.05), rot: new THREE.Euler(0, 0.04, 0), scale: 0.88 }
        ]
      };
    },

    shoe_rack(cfg) {
      const g = new THREE.Group();
      const wood = mat(0xffffff, { map: T.furnitureWood('#e0ae77'), roughness: 0.62 });
      const matRug = mat(cfg.accentColor || '#a2d2ff', { roughness: 0.92 });

      // Welcome mat beneath
      addMesh(g, new THREE.BoxGeometry(1.66, 0.03, 0.90), matRug, 0, 0.015, 0.06);
      // Slatted 2-tier wooden bench rack
      addMesh(g, new THREE.BoxGeometry(0.10, 0.92, 0.64), wood, -0.72, 0.46, 0);
      addMesh(g, new THREE.BoxGeometry(0.10, 0.92, 0.64), wood, 0.72, 0.46, 0);
      [0.24, 0.78].forEach((sy) => {
        for (let i = -2; i <= 2; i++) {
          addMesh(g, new THREE.BoxGeometry(1.46, 0.05, 0.09), wood, 0, sy, i * 0.12);
        }
      });

      addZonePlaque(g, cfg.shortLabel || 'Shoes', 1.18, 0.22, '#f0f7ff', cfg.accentColor || '#3a86ff');

      return {
        group: g,
        hitSize: [1.88, 1.38, 1.25],
        hitCenter: [0, 0.56, 0.05],
        labelY: 1.50,
        slots: [
          { pos: new THREE.Vector3(-0.34, 0.81, 0.02), rot: new THREE.Euler(0, 0, 0), scale: 0.95 },
          { pos: new THREE.Vector3(0.34, 0.81, 0.02), rot: new THREE.Euler(0, 0, 0), scale: 0.95 },
          { pos: new THREE.Vector3(-0.34, 0.27, 0.02), rot: new THREE.Euler(0, 0, 0), scale: 0.95 },
          { pos: new THREE.Vector3(0.34, 0.27, 0.02), rot: new THREE.Euler(0, 0, 0), scale: 0.95 }
        ]
      };
    },

    wardrobe(cfg) {
      const g = new THREE.Group();
      const bodyMat = mat(cfg.bodyColor || '#ffdfec', { roughness: 0.58 });
      const trimMat = mat(0xffffff, { map: T.furnitureWood('#e5b887'), roughness: 0.55 });
      const insideMat = mat(0xfff8ee, { roughness: 0.8 });
      const knobMat = mat(0xffd166, { roughness: 0.3, metalness: 0.3 });

      // Main cabinet shell (open center interior so clothes visibly sit inside!)
      addMesh(g, new THREE.BoxGeometry(1.76, 2.38, 0.08), insideMat, 0, 1.22, -0.38);
      addMesh(g, new THREE.BoxGeometry(0.12, 2.42, 0.84), bodyMat, -0.84, 1.22, 0);
      addMesh(g, new THREE.BoxGeometry(0.12, 2.42, 0.84), bodyMat, 0.84, 1.22, 0);
      addMesh(g, new THREE.BoxGeometry(1.86, 0.14, 0.90), trimMat, 0, 2.44, 0);
      addMesh(g, new THREE.BoxGeometry(1.82, 0.16, 0.86), trimMat, 0, 0.10, 0);
      // Inner shelves
      addMesh(g, new THREE.BoxGeometry(1.60, 0.07, 0.72), trimMat, 0, 0.76, -0.02);
      addMesh(g, new THREE.BoxGeometry(1.60, 0.07, 0.72), trimMat, 0, 1.48, -0.02);
      // Hanging rod
      addMesh(g, new THREE.CylinderGeometry(0.026, 0.026, 1.56, 10), knobMat, 0, 2.15, 0, 0, 0, Math.PI / 2);

      // Friendly open double doors angled wide outward so kids see right inside
      const doorL = new THREE.Group();
      doorL.position.set(-0.82, 1.28, 0.40);
      doorL.rotation.y = -1.75;
      addMesh(doorL, new THREE.BoxGeometry(0.76, 2.16, 0.07), bodyMat, 0.38, 0, 0);
      addMesh(doorL, new THREE.SphereGeometry(0.065, 10, 10), knobMat, 0.66, 0, 0.06);
      g.add(doorL);

      const doorR = new THREE.Group();
      doorR.position.set(0.82, 1.28, 0.40);
      doorR.rotation.y = 1.75;
      addMesh(doorR, new THREE.BoxGeometry(0.76, 2.16, 0.07), bodyMat, -0.38, 0, 0);
      addMesh(doorR, new THREE.SphereGeometry(0.065, 10, 10), knobMat, -0.66, 0, 0.06);
      g.add(doorR);

      addZonePlaque(g, cfg.shortLabel || 'Wardrobe', 2.74, 0.25, '#fff5f9', cfg.accentColor || '#ff758f');

      return {
        group: g,
        hitSize: [2.20, 2.65, 1.35],
        hitCenter: [0, 1.28, 0.15],
        labelY: 3.05,
        slots: [
          { pos: new THREE.Vector3(-0.38, 1.52, 0.02), rot: new THREE.Euler(0, 0.08, 0), scale: 0.88 },
          { pos: new THREE.Vector3(0.36, 1.52, 0.02), rot: new THREE.Euler(0, -0.08, 0), scale: 0.88 },
          { pos: new THREE.Vector3(-0.36, 0.80, 0.04), rot: new THREE.Euler(0, 0.05, 0), scale: 0.88 },
          { pos: new THREE.Vector3(0.36, 0.80, 0.04), rot: new THREE.Euler(0, -0.05, 0), scale: 0.88 },
          { pos: new THREE.Vector3(0.0, 0.20, 0.06), rot: new THREE.Euler(0, 0, 0), scale: 0.88 }
        ]
      };
    },

    storage_box(cfg) {
      const g = new THREE.Group();
      const boxCol = mat(cfg.accentColor || '#ffd166', { roughness: 0.48 });
      const trimCol = mat(0xffffff, { map: T.furnitureWood('#e7bd84'), roughness: 0.55 });
      const inside = mat(0xfff9e6, { roughness: 0.85 });

      // Hollow open-top toy/block cubby crate
      addMesh(g, new THREE.BoxGeometry(1.44, 0.08, 1.04), inside, 0, 0.08, 0);
      addMesh(g, new THREE.BoxGeometry(1.48, 0.72, 0.09), boxCol, 0, 0.38, 0.48);
      addMesh(g, new THREE.BoxGeometry(1.48, 0.72, 0.09), boxCol, 0, 0.38, -0.48);
      addMesh(g, new THREE.BoxGeometry(0.09, 0.72, 1.04), boxCol, -0.70, 0.38, 0);
      addMesh(g, new THREE.BoxGeometry(0.09, 0.72, 1.04), boxCol, 0.70, 0.38, 0);
      // Top rim & cute corner posts
      addMesh(g, new THREE.BoxGeometry(1.56, 0.09, 0.13), trimCol, 0, 0.76, 0.49);
      addMesh(g, new THREE.BoxGeometry(1.56, 0.09, 0.13), trimCol, 0, 0.76, -0.49);
      addMesh(g, new THREE.BoxGeometry(0.13, 0.09, 1.12), trimCol, -0.72, 0.76, 0);
      addMesh(g, new THREE.BoxGeometry(0.13, 0.09, 1.12), trimCol, 0.72, 0.76, 0);

      addZonePlaque(g, cfg.shortLabel || 'Blocks', 0.40, 0.54, '#fffdf5', cfg.accentColor || '#f4a261');

      return {
        group: g,
        hitSize: [1.85, 1.45, 1.45],
        hitCenter: [0, 0.56, 0],
        labelY: 1.42,
        slots: [
          { pos: new THREE.Vector3(-0.32, 0.15, 0.05), rot: new THREE.Euler(0, 0.2, 0), scale: 0.92 },
          { pos: new THREE.Vector3(0.32, 0.15, -0.02), rot: new THREE.Euler(0, -0.2, 0), scale: 0.92 },
          { pos: new THREE.Vector3(0.0, 0.15, 0.12), rot: new THREE.Euler(0, 0.1, 0), scale: 0.88 },
          { pos: new THREE.Vector3(-0.08, 0.42, -0.08), rot: new THREE.Euler(0, 0.35, 0), scale: 0.85 }
        ]
      };
    },

    pencil_holder(cfg) {
      // Cute preschool study desk with colorful ceramic pencil cup on top!
      const g = new THREE.Group();
      const wood = mat(0xffffff, { map: T.furnitureWood('#e6bc8a'), roughness: 0.58 });
      const legMat = mat(0xfff9ef, { roughness: 0.6 });
      const cupMat = mat(cfg.accentColor || '#4cc9f0', { roughness: 0.32 });
      const rimMat = mat(0xffd166, { roughness: 0.35 });

      // Little kid's desk
      addMesh(g, new THREE.BoxGeometry(1.56, 0.10, 0.92), wood, 0, 1.02, 0);
      [[-0.68, 0.51, -0.36], [0.68, 0.51, -0.36], [-0.68, 0.51, 0.36], [0.68, 0.51, 0.36]].forEach(([x, y, z]) => {
        addMesh(g, new THREE.CylinderGeometry(0.055, 0.045, 1.02, 10), legMat, x, y, z);
      });
      // Cute ceramic pencil cup sitting proudly on desk
      addMesh(g, new THREE.CylinderGeometry(0.24, 0.21, 0.44, 18), cupMat, 0, 1.29, 0);
      addMesh(g, new THREE.TorusGeometry(0.24, 0.032, 8, 20), rimMat, 0, 1.50, 0, Math.PI / 2, 0, 0);
      // Smiling face on the cup!
      addMesh(g, new THREE.SphereGeometry(0.025, 8, 8), mat(0x2b2d42), -0.075, 1.32, 0.22);
      addMesh(g, new THREE.SphereGeometry(0.025, 8, 8), mat(0x2b2d42), 0.075, 1.32, 0.22);
      addMesh(g, new THREE.TorusGeometry(0.055, 0.014, 6, 12, Math.PI), mat(0x2b2d42), 0, 1.28, 0.22, 0, 0, Math.PI);

      addZonePlaque(g, cfg.shortLabel || 'Pencils', 1.88, 0.16, '#eefaff', cfg.accentColor || '#00b4d8');

      return {
        group: g,
        hitSize: [1.80, 1.95, 1.25],
        hitCenter: [0, 1.05, 0],
        labelY: 2.25,
        slots: [
          { pos: new THREE.Vector3(-0.08, 1.48, 0.02), rot: new THREE.Euler(0.12, 0.2, -Math.PI / 2 + 0.18), scale: 0.9 },
          { pos: new THREE.Vector3(0.08, 1.48, -0.02), rot: new THREE.Euler(-0.1, -0.2, -Math.PI / 2 - 0.14), scale: 0.9 },
          { pos: new THREE.Vector3(0.0, 1.48, 0.06), rot: new THREE.Euler(0.14, 0, -Math.PI / 2 + 0.04), scale: 0.9 },
          { pos: new THREE.Vector3(-0.04, 1.48, -0.06), rot: new THREE.Euler(-0.14, 0.3, -Math.PI / 2 - 0.08), scale: 0.9 }
        ]
      };
    },

    low_shelf(cfg) {
      // Versatile preschool display shelf (Toy Garage, Pantry Shelf, Paint Shelf, Hat Shelf, Music Stand)
      const g = new THREE.Group();
      const wood = mat(0xffffff, { map: T.furnitureWood(cfg.woodColor || '#e2b27e'), roughness: 0.58 });
      const accent = mat(cfg.accentColor || '#06d6a0', { roughness: 0.5 });

      addMesh(g, new THREE.BoxGeometry(1.76, 1.30, 0.07), mat(0xfffaf0), 0, 0.68, -0.32);
      addMesh(g, new THREE.BoxGeometry(0.11, 1.38, 0.72), wood, -0.84, 0.69, 0);
      addMesh(g, new THREE.BoxGeometry(0.11, 1.38, 0.72), wood, 0.84, 0.69, 0);
      addMesh(g, new THREE.BoxGeometry(1.80, 0.09, 0.74), wood, 0, 0.08, 0);
      addMesh(g, new THREE.BoxGeometry(1.80, 0.09, 0.74), wood, 0, 0.72, 0);
      addMesh(g, new THREE.BoxGeometry(1.84, 0.11, 0.78), accent, 0, 1.36, 0);

      addZonePlaque(g, cfg.shortLabel || 'Shelf', 1.72, 0.24, '#f4fff9', cfg.accentColor || '#06d6a0');

      return {
        group: g,
        hitSize: [2.05, 1.80, 1.25],
        hitCenter: [0, 0.84, 0.05],
        labelY: 2.08,
        slots: [
          { pos: new THREE.Vector3(-0.44, 1.42, 0.02), rot: new THREE.Euler(0, 0.15, 0), scale: 0.92 },
          { pos: new THREE.Vector3(0.42, 1.42, 0.02), rot: new THREE.Euler(0, -0.15, 0), scale: 0.92 },
          { pos: new THREE.Vector3(-0.42, 0.77, 0.04), rot: new THREE.Euler(0, 0.1, 0), scale: 0.9 },
          { pos: new THREE.Vector3(0.42, 0.77, 0.04), rot: new THREE.Euler(0, -0.1, 0), scale: 0.9 }
        ]
      };
    },

    fruit_basket(cfg) {
      // Woven wide fruit bowl on a cute kitchen side table
      const g = new THREE.Group();
      const tableWood = mat(0xffffff, { map: T.furnitureWood('#e8c396'), roughness: 0.58 });
      const wickerMat = mat(0xffffff, { map: T.wicker('#dca468', '#b87a3d'), roughness: 0.82 });

      // Little kitchen table
      addMesh(g, new THREE.CylinderGeometry(0.74, 0.74, 0.09, 22), tableWood, 0, 0.92, 0);
      addMesh(g, new THREE.CylinderGeometry(0.11, 0.15, 0.88, 14), mat(0xfffdf7), 0, 0.44, 0);
      addMesh(g, new THREE.CylinderGeometry(0.46, 0.48, 0.07, 18), mat(0xfffdf7), 0, 0.04, 0);

      // Woven fruit bowl on top
      addMesh(g, new THREE.CylinderGeometry(0.56, 0.34, 0.28, 20), wickerMat, 0, 1.10, 0);
      addMesh(g, new THREE.TorusGeometry(0.56, 0.045, 8, 22), mat(0xf4a261), 0, 1.23, 0, Math.PI / 2, 0, 0);

      addZonePlaque(g, cfg.shortLabel || 'Fruits', 1.62, 0.20, '#fff7ed', cfg.accentColor || '#ff7b00');

      return {
        group: g,
        hitSize: [1.65, 1.75, 1.65],
        hitCenter: [0, 0.85, 0],
        labelY: 1.98,
        slots: [
          { pos: new THREE.Vector3(-0.20, 1.12, 0.08), rot: new THREE.Euler(0, 0.3, 0), scale: 0.92 },
          { pos: new THREE.Vector3(0.20, 1.12, 0.06), rot: new THREE.Euler(0, -0.4, 0), scale: 0.92 },
          { pos: new THREE.Vector3(0.0, 1.14, -0.16), rot: new THREE.Euler(0, 0.15, 0), scale: 0.92 },
          { pos: new THREE.Vector3(0.0, 1.32, 0.04), rot: new THREE.Euler(0, 0.5, 0), scale: 0.9 }
        ]
      };
    },

    dish_rack(cfg) {
      // Wooden countertop + pastel dish drying rack
      const g = new THREE.Group();
      const cabinet = mat(0xd8f3dc, { roughness: 0.55 });
      const top = mat(0xffffff, { map: T.furnitureWood('#e5bc8a'), roughness: 0.5 });
      const rack = mat(0x4ea8de, { roughness: 0.4 });

      addMesh(g, new THREE.BoxGeometry(1.66, 0.96, 0.86), cabinet, 0, 0.48, 0);
      addMesh(g, new THREE.BoxGeometry(1.74, 0.10, 0.92), top, 0, 0.99, 0);
      // Rack tray + side rails
      addMesh(g, new THREE.BoxGeometry(1.26, 0.06, 0.64), mat(0xffffff), 0, 1.07, 0);
      addMesh(g, new THREE.BoxGeometry(1.28, 0.26, 0.05), rack, 0, 1.20, -0.30);
      addMesh(g, new THREE.BoxGeometry(0.05, 0.26, 0.64), rack, -0.62, 1.20, 0);
      addMesh(g, new THREE.BoxGeometry(0.05, 0.26, 0.64), rack, 0.62, 1.20, 0);

      addZonePlaque(g, cfg.shortLabel || 'Dishes', 1.66, 0.20, '#eefaff', cfg.accentColor || '#4ea8de');

      return {
        group: g,
        hitSize: [1.90, 1.75, 1.25],
        hitCenter: [0, 0.88, 0],
        labelY: 2.02,
        slots: [
          { pos: new THREE.Vector3(-0.38, 1.11, 0.08), rot: new THREE.Euler(0, 0.1, 0), scale: 0.92 },
          { pos: new THREE.Vector3(0.38, 1.11, 0.08), rot: new THREE.Euler(0, -0.1, 0), scale: 0.92 },
          { pos: new THREE.Vector3(-0.14, 1.11, -0.10), rot: new THREE.Euler(0, 0.05, 0), scale: 0.88 },
          { pos: new THREE.Vector3(0.20, 1.11, -0.10), rot: new THREE.Euler(0, -0.05, 0), scale: 0.88 }
        ]
      };
    },

    flower_bed(cfg) {
      // Raised wooden planter box for Level 8 Garden
      const g = new THREE.Group();
      const wood = mat(0xffffff, { map: T.furnitureWood('#c98c53'), roughness: 0.72 });
      const soil = mat(0x5e3c28, { roughness: 0.95 });

      addMesh(g, new THREE.BoxGeometry(1.86, 0.56, 1.02), wood, 0, 0.28, 0);
      addMesh(g, new THREE.BoxGeometry(1.94, 0.09, 1.10), wood, 0, 0.58, 0);
      addMesh(g, new THREE.BoxGeometry(1.70, 0.08, 0.86), soil, 0, 0.57, 0);

      addZonePlaque(g, cfg.shortLabel || 'Flowers', 1.05, 0.45, '#f2ffe8', cfg.accentColor || '#52b788');

      return {
        group: g,
        hitSize: [2.10, 1.45, 1.35],
        hitCenter: [0, 0.65, 0],
        labelY: 1.50,
        slots: [
          { pos: new THREE.Vector3(-0.48, 0.60, 0.02), rot: new THREE.Euler(0, 0.2, 0), scale: 1.0 },
          { pos: new THREE.Vector3(0.48, 0.60, 0.02), rot: new THREE.Euler(0, -0.2, 0), scale: 1.0 },
          { pos: new THREE.Vector3(0.0, 0.60, -0.04), rot: new THREE.Euler(0, 0, 0), scale: 1.0 }
        ]
      };
    },

    garden_bench(cfg) {
      // Rustic garden potting bench for watering can & tools
      const g = new THREE.Group();
      const wood = mat(0xffffff, { map: T.furnitureWood('#d89c60'), roughness: 0.68 });
      const accent = mat(cfg.accentColor || '#52b788', { roughness: 0.62 });

      addMesh(g, new THREE.BoxGeometry(1.72, 0.10, 0.88), wood, 0, 0.96, 0);
      addMesh(g, new THREE.BoxGeometry(1.62, 0.08, 0.78), wood, 0, 0.34, 0);
      [[-0.76, 0.48, -0.34], [0.76, 0.48, -0.34], [-0.76, 0.48, 0.34], [0.76, 0.48, 0.34]].forEach(([x, y, z]) => {
        addMesh(g, new THREE.BoxGeometry(0.11, 0.96, 0.11), accent, x, y, z);
      });
      // Backboard strip
      addMesh(g, new THREE.BoxGeometry(1.72, 0.46, 0.08), accent, 0, 1.24, -0.40);

      addZonePlaque(g, cfg.shortLabel || 'Tools', 1.62, -0.26, '#f2fff5', cfg.accentColor || '#2a9d8f');

      return {
        group: g,
        hitSize: [1.95, 1.75, 1.25],
        hitCenter: [0, 0.86, 0],
        labelY: 1.98,
        slots: [
          { pos: new THREE.Vector3(-0.42, 1.02, 0.04), rot: new THREE.Euler(0, 0.2, 0), scale: 0.95 },
          { pos: new THREE.Vector3(0.38, 1.02, 0.04), rot: new THREE.Euler(0, -0.2, 0), scale: 0.95 },
          { pos: new THREE.Vector3(0.0, 1.02, -0.06), rot: new THREE.Euler(0, 0.05, 0), scale: 0.92 }
        ]
      };
    },

    // NEW FURNITURE FOR LEVELS 11–15 (School Routine, Bathroom Hygiene, Eco Sorting, Laundry)
    school_bag_station(cfg) {
      const g = new THREE.Group();
      const wood = mat(0xffffff, { map: T.furnitureWood('#e5ba86'), roughness: 0.58 });
      const bagCol = mat(cfg.accentColor || '#3a86ff', { roughness: 0.72 });
      const pocketCol = mat(0xffd166, { roughness: 0.65 });
      const strapCol = mat(0x264653, { roughness: 0.8 });

      // Kids wooden bench
      addMesh(g, new THREE.BoxGeometry(1.70, 0.10, 0.96), wood, 0, 0.66, 0);
      [[-0.74, 0.33, -0.36], [0.74, 0.33, -0.36], [-0.74, 0.33, 0.36], [0.74, 0.33, 0.36]].forEach(([x, y, z]) => {
        addMesh(g, new THREE.CylinderGeometry(0.055, 0.05, 0.66, 10), wood, x, y, z);
      });
      // Cute open Preschool School Backpack sitting on bench
      addMesh(g, new THREE.BoxGeometry(0.92, 0.88, 0.44), bagCol, 0, 1.15, -0.14);
      addMesh(g, new THREE.BoxGeometry(0.68, 0.42, 0.14), pocketCol, 0, 0.96, 0.12);
      addMesh(g, new THREE.TorusGeometry(0.14, 0.032, 8, 16, Math.PI), strapCol, 0, 1.60, -0.14);

      addZonePlaque(g, cfg.shortLabel || 'School Bag', 2.04, 0.16, '#eef7ff', cfg.accentColor || '#3a86ff');

      return {
        group: g,
        hitSize: [1.95, 2.05, 1.35],
        hitCenter: [0, 1.02, 0],
        labelY: 2.35,
        slots: [
          { pos: new THREE.Vector3(-0.34, 0.72, 0.24), rot: new THREE.Euler(0, 0.12, 0), scale: 0.85 },
          { pos: new THREE.Vector3(0.36, 0.72, 0.24), rot: new THREE.Euler(0, -0.12, 0), scale: 0.85 },
          { pos: new THREE.Vector3(-0.56, 0.72, -0.05), rot: new THREE.Euler(0, 0.2, 0), scale: 0.82 },
          { pos: new THREE.Vector3(0.56, 0.72, -0.05), rot: new THREE.Euler(0, -0.2, 0), scale: 0.82 },
          { pos: new THREE.Vector3(0.0, 0.74, 0.30), rot: new THREE.Euler(0, 0.05, 0), scale: 0.8 }
        ]
      };
    },

    sink_vanity(cfg) {
      const g = new THREE.Group();
      const cab = mat(cfg.bodyColor || '#d8f3ff', { roughness: 0.5 });
      const top = mat(0xffffff, { roughness: 0.25 });
      const chrome = mat(0xd8e2ea, { roughness: 0.18, metalness: 0.78 });
      const cup = mat(cfg.accentColor || '#4cc9f0', { roughness: 0.35 });

      addMesh(g, new THREE.BoxGeometry(1.74, 0.96, 0.86), cab, 0, 0.48, 0);
      addMesh(g, new THREE.BoxGeometry(1.82, 0.09, 0.92), top, 0, 0.99, 0);
      // Ceramic sink basin + faucet
      addMesh(g, new THREE.CylinderGeometry(0.34, 0.26, 0.10, 20), mat(0xe3f6ff, { roughness: 0.18 }), 0, 1.02, 0.06);
      addMesh(g, new THREE.CylinderGeometry(0.036, 0.042, 0.32, 12), chrome, 0, 1.18, -0.24);
      addMesh(g, new THREE.TorusGeometry(0.11, 0.028, 8, 16, Math.PI), chrome, 0, 1.32, -0.14, 0, Math.PI / 2, 0);
      // Cute rinse cup on right side
      addMesh(g, new THREE.CylinderGeometry(0.11, 0.09, 0.20, 14), cup, 0.56, 1.13, -0.10);

      addZonePlaque(g, cfg.shortLabel || 'Sink', 1.72, 0.16, '#eefaff', cfg.accentColor || '#4cc9f0');

      return {
        group: g,
        hitSize: [1.95, 1.85, 1.25],
        hitCenter: [0, 0.90, 0],
        labelY: 2.08,
        slots: [
          { pos: new THREE.Vector3(-0.52, 1.04, 0.12), rot: new THREE.Euler(0, 0.15, 0), scale: 0.92 },
          { pos: new THREE.Vector3(0.52, 1.04, 0.16), rot: new THREE.Euler(0, -0.15, 0), scale: 0.92 },
          { pos: new THREE.Vector3(-0.46, 1.04, -0.16), rot: new THREE.Euler(0, 0.1, 0), scale: 0.9 },
          { pos: new THREE.Vector3(0.0, 1.05, 0.28), rot: new THREE.Euler(0, 0, 0), scale: 0.9 }
        ]
      };
    },

    towel_rack(cfg) {
      const g = new THREE.Group();
      const wood = mat(0xffffff, { map: T.furnitureWood('#e2b37e'), roughness: 0.58 });
      const bar = mat(cfg.accentColor || '#ff758f', { roughness: 0.45 });

      addMesh(g, new THREE.BoxGeometry(1.56, 0.10, 0.72), wood, 0, 0.12, 0);
      addMesh(g, new THREE.BoxGeometry(0.10, 1.48, 0.64), wood, -0.72, 0.80, 0);
      addMesh(g, new THREE.BoxGeometry(0.10, 1.48, 0.64), wood, 0.72, 0.80, 0);
      addMesh(g, new THREE.BoxGeometry(1.48, 0.09, 0.64), wood, 0, 0.78, 0);
      addMesh(g, new THREE.CylinderGeometry(0.04, 0.04, 1.44, 12), bar, 0, 1.38, 0.10, 0, 0, Math.PI / 2);
      addMesh(g, new THREE.CylinderGeometry(0.04, 0.04, 1.44, 12), bar, 0, 1.18, -0.14, 0, 0, Math.PI / 2);

      addZonePlaque(g, cfg.shortLabel || 'Towels', 1.82, 0.18, '#fff2f7', cfg.accentColor || '#ff758f');

      return {
        group: g,
        hitSize: [1.85, 1.85, 1.20],
        hitCenter: [0, 0.86, 0],
        labelY: 2.15,
        slots: [
          { pos: new THREE.Vector3(-0.34, 0.83, 0.02), rot: new THREE.Euler(0, 0.06, 0), scale: 0.92 },
          { pos: new THREE.Vector3(0.34, 0.83, 0.02), rot: new THREE.Euler(0, -0.06, 0), scale: 0.92 },
          { pos: new THREE.Vector3(0.0, 0.18, 0.04), rot: new THREE.Euler(0, 0, 0), scale: 0.92 }
        ]
      };
    },

    laundry_hamper(cfg) {
      const g = new THREE.Group();
      const wickerMat = mat(cfg.bodyColor || '#ede0ff', { map: T.wicker('#e0d4f7', '#c5b4e8'), roughness: 0.86 });
      const rimMat = mat(cfg.accentColor || '#9b5de5', { roughness: 0.5 });

      addMesh(g, new THREE.CylinderGeometry(0.68, 0.56, 1.05, 22, 1, true), wickerMat, 0, 0.54, 0);
      addMesh(g, new THREE.CylinderGeometry(0.55, 0.55, 0.06, 18), mat(0xffffff), 0, 0.05, 0);
      addMesh(g, new THREE.TorusGeometry(0.68, 0.065, 10, 24), rimMat, 0, 1.06, 0, Math.PI / 2, 0, 0);

      addZonePlaque(g, cfg.shortLabel || 'Laundry', 0.56, 0.68, '#f8f2ff', cfg.accentColor || '#9b5de5');

      return {
        group: g,
        hitSize: [1.75, 1.65, 1.75],
        hitCenter: [0, 0.72, 0],
        labelY: 1.65,
        slots: [
          { pos: new THREE.Vector3(-0.20, 0.65, 0.05), rot: new THREE.Euler(0, 0.25, 0), scale: 0.85 },
          { pos: new THREE.Vector3(0.20, 0.68, -0.04), rot: new THREE.Euler(0, -0.3, 0), scale: 0.85 },
          { pos: new THREE.Vector3(0.0, 0.82, 0.08), rot: new THREE.Euler(0, 0.1, 0), scale: 0.82 },
          { pos: new THREE.Vector3(0.0, 0.52, -0.14), rot: new THREE.Euler(0, -0.15, 0), scale: 0.82 }
        ]
      };
    },

    recycle_bin(cfg) {
      // Bright color-coded preschool eco sorting bin (Blue Paper / Yellow Plastic / Green Compost)
      const g = new THREE.Group();
      const binCol = mat(cfg.accentColor || '#3a86ff', { roughness: 0.42 });
      const lidCol = mat(0xffffff, { roughness: 0.45 });
      const inner = mat(0x2b2d42, { roughness: 0.85 });

      addMesh(g, new THREE.BoxGeometry(1.18, 1.06, 0.92), binCol, 0, 0.54, 0);
      // Rim + open chute top
      addMesh(g, new THREE.BoxGeometry(1.28, 0.12, 1.02), lidCol, 0, 1.10, 0);
      addMesh(g, new THREE.BoxGeometry(0.92, 0.04, 0.66), inner, 0, 1.15, 0);
      // Friendly angled lid hood at back
      addMesh(g, new THREE.BoxGeometry(1.22, 0.36, 0.14), binCol, 0, 1.30, -0.40, -0.25, 0, 0);

      addZonePlaque(g, cfg.shortLabel || 'Recycle', 0.60, 0.50, '#ffffff', cfg.accentColor || '#3a86ff');

      return {
        group: g,
        hitSize: [1.65, 1.75, 1.45],
        hitCenter: [0, 0.82, 0],
        labelY: 1.80,
        slots: [
          { pos: new THREE.Vector3(-0.24, 0.86, 0.04), rot: new THREE.Euler(0.1, 0.3, 0), scale: 0.82 },
          { pos: new THREE.Vector3(0.24, 0.86, -0.02), rot: new THREE.Euler(-0.1, -0.25, 0), scale: 0.82 },
          { pos: new THREE.Vector3(0.0, 0.90, 0.10), rot: new THREE.Euler(0.08, 0.1, 0), scale: 0.8 },
          { pos: new THREE.Vector3(0.0, 0.86, -0.14), rot: new THREE.Euler(-0.08, 0.4, 0), scale: 0.8 }
        ]
      };
    }
  };

  function createDropZoneFurniture(zoneConfig) {
    const builder = ZONE_BUILDERS[zoneConfig.furniture] || ZONE_BUILDERS.toy_basket;
    const built = builder(zoneConfig);
    enableShadows(built.group, true, true);

    const root = new THREE.Group();
    root.name = `zone_${zoneConfig.id}`;
    root.position.set(zoneConfig.position[0], 0, zoneConfig.position[2]);
    root.rotation.y = zoneConfig.rotationY || 0;
    root.add(built.group);

    // Subtle shadow underneath furniture
    addContactShadow(root, Math.max(built.hitSize[0], built.hitSize[2]) * 0.52);

    // Interactive hover ring (soft mint green) and hint beacon ring (warm golden)
    const highlightRing = createHighlightHalo(built.hitSize[0], built.hitSize[2], 'rgba(64, 214, 134, 0.95)');
    const hintRing = createHighlightHalo(built.hitSize[0] * 1.08, built.hitSize[2] * 1.08, 'rgba(255, 200, 56, 0.98)');
    hintRing.position.y = 0.035;
    root.add(highlightRing);
    root.add(hintRing);

    // Invisible forgiving drop-zone hit collider
    const hitMesh = new THREE.Mesh(
      new THREE.BoxGeometry(built.hitSize[0], built.hitSize[1], built.hitSize[2]),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitMesh.position.set(built.hitCenter[0], built.hitCenter[1], built.hitCenter[2]);
    hitMesh.userData.isHelper = true;
    hitMesh.userData.zoneId = zoneConfig.id;
    root.add(hitMesh);

    return {
      id: zoneConfig.id,
      name: zoneConfig.name,
      shortLabel: zoneConfig.shortLabel || zoneConfig.name,
      plaqueInfo: built.group.userData.plaqueInfo || null,
      group: root,
      visual: built.group,
      hitMesh: hitMesh,
      highlightRing: highlightRing,
      hintRing: hintRing,
      slots: built.slots,
      usedSlots: 0,
      labelLocalPos: new THREE.Vector3(0, built.labelY, 0),
      hintTimer: 0
    };
  }

  // ========================================================================
  // 3. REALISTIC AMBIENT DECOR FURNITURE (Non-Draggable Room Storytelling)
  // ========================================================================

  function createDecorPiece(cfg) {
    const g = new THREE.Group();
    const wood = mat(0xffffff, { map: T.furnitureWood('#dfab73'), roughness: 0.62 });

    if (cfg.type === 'bed') {
      const quilt = mat(cfg.color || 0x8ecae6, { roughness: 0.88 });
      const sheet = mat(0xfffdf5, { roughness: 0.86 });
      const pillow = mat(0xffd166, { roughness: 0.9 });
      // Wooden bed frame & headboard
      addMesh(g, new THREE.BoxGeometry(2.15, 0.36, 2.70), wood, 0, 0.24, 0);
      addMesh(g, new THREE.BoxGeometry(2.22, 1.32, 0.14), wood, 0, 0.72, -1.32);
      addMesh(g, new THREE.CylinderGeometry(0.11, 0.11, 1.36, 12), wood, -1.06, 0.72, -1.32);
      addMesh(g, new THREE.CylinderGeometry(0.11, 0.11, 1.36, 12), wood, 1.06, 0.72, -1.32);
      // Mattress + cozy quilt + pillow
      addMesh(g, new THREE.BoxGeometry(1.98, 0.30, 2.52), sheet, 0, 0.52, 0.02);
      addMesh(g, new THREE.BoxGeometry(2.04, 0.26, 1.72), quilt, 0, 0.56, 0.42);
      const pil = addMesh(g, new THREE.BoxGeometry(1.22, 0.22, 0.56), pillow, 0, 0.76, -0.84, 0.12, 0, 0);
      pil.castShadow = true;
    } else if (cfg.type === 'potted_plant') {
      const terra = mat(0xd97a54, { roughness: 0.78 });
      const leaf = mat(0x52b788, { roughness: 0.62 });
      const leaf2 = mat(0x74c69d, { roughness: 0.62 });
      addMesh(g, new THREE.CylinderGeometry(0.32, 0.24, 0.48, 16), terra, 0, 0.24, 0);
      addMesh(g, new THREE.CylinderGeometry(0.35, 0.34, 0.09, 16), terra, 0, 0.48, 0);
      addMesh(g, new THREE.SphereGeometry(0.38, 14, 12), leaf, 0, 0.82, 0);
      addMesh(g, new THREE.SphereGeometry(0.28, 12, 10), leaf2, -0.22, 0.98, 0.14);
      addMesh(g, new THREE.SphereGeometry(0.26, 12, 10), leaf2, 0.22, 1.02, -0.10);
      addMesh(g, new THREE.SphereGeometry(0.22, 12, 10), leaf, 0, 1.18, 0.05);
    } else if (cfg.type === 'chalkboard') {
      const frame = mat(0xffffff, { map: T.furnitureWood('#c98d55'), roughness: 0.6 });
      const board = mat(0xffffff, { map: T.chalkboard(), roughness: 0.88 });
      addMesh(g, new THREE.BoxGeometry(2.90, 1.54, 0.08), frame, 0, 0, 0);
      addMesh(g, new THREE.PlaneGeometry(2.68, 1.32), board, 0, 0, 0.045);
      // Chalk tray
      addMesh(g, new THREE.BoxGeometry(2.80, 0.08, 0.18), frame, 0, -0.78, 0.08);
    } else if (cfg.type === 'easel') {
      const canvas = mat(0xffffff, { map: T.wallArt('rainbow'), roughness: 0.72 });
      // A-frame legs
      addMesh(g, new THREE.BoxGeometry(0.08, 2.25, 0.08), wood, -0.44, 1.06, 0.18, -0.18, 0, -0.12);
      addMesh(g, new THREE.BoxGeometry(0.08, 2.25, 0.08), wood, 0.44, 1.06, 0.18, -0.18, 0, 0.12);
      addMesh(g, new THREE.BoxGeometry(0.08, 2.20, 0.08), wood, 0, 1.04, -0.48, 0.28, 0, 0);
      // Canvas & ledge
      addMesh(g, new THREE.BoxGeometry(1.24, 0.08, 0.18), wood, 0, 0.95, 0.22, -0.18, 0, 0);
      addMesh(g, new THREE.BoxGeometry(1.12, 1.02, 0.05), canvas, 0, 1.48, 0.08, -0.18, 0, 0);
    } else if (cfg.type === 'teepee') {
      const cloth = mat(cfg.color || 0xfff3e0, { roughness: 0.9 });
      const stripe = mat(0xff8fab, { roughness: 0.85 });
      addMesh(g, new THREE.ConeGeometry(1.05, 2.35, 6), cloth, 0, 1.18, 0);
      addMesh(g, new THREE.CylinderGeometry(0.55, 0.72, 0.34, 6), stripe, 0, 0.88, 0);
      // Wooden poles peeking at top
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        addMesh(g, new THREE.CylinderGeometry(0.032, 0.032, 0.56, 8), wood, Math.cos(a) * 0.10, 2.45, Math.sin(a) * 0.10, Math.sin(a) * 0.28, 0, -Math.cos(a) * 0.28);
      }
    } else if (cfg.type === 'beanbag') {
      const bag = mat(cfg.color || 0xffafcc, { roughness: 0.92 });
      const b = addMesh(g, new THREE.SphereGeometry(0.76, 18, 16), bag, 0, 0.46, 0);
      b.scale.set(1.15, 0.78, 1.1);
    } else if (cfg.type === 'mirror') {
      const frame = mat(0xffffff, { map: T.furnitureWood('#e6b888'), roughness: 0.5 });
      const glass = mat(0xdff5ff, { roughness: 0.08, metalness: 0.65 });
      addMesh(g, new THREE.BoxGeometry(1.08, 2.18, 0.10), frame, 0, 1.12, 0);
      addMesh(g, new THREE.PlaneGeometry(0.88, 1.96), glass, 0, 1.12, 0.056);
    } else if (cfg.type === 'bunting') {
      const cols = [0xff758f, 0xffd166, 0x06d6a0, 0x4cc9f0, 0xc77dff, 0xff9f1c];
      for (let i = 0; i < 9; i++) {
        const t = i / 8;
        const x = -2.4 + t * 4.8;
        const sag = Math.sin(t * Math.PI) * -0.45;
        addMesh(g, new THREE.ConeGeometry(0.20, 0.34, 3), mat(cols[i % cols.length]), x, sag, 0, 0, 0, Math.PI);
      }
    } else if (cfg.type === 'garden_tree') {
      const trunk = mat(0x9c6644, { roughness: 0.88 });
      const canopy = mat(0x6abf69, { roughness: 0.75 });
      const canopy2 = mat(0x88d47b, { roughness: 0.75 });
      addMesh(g, new THREE.CylinderGeometry(0.24, 0.34, 1.85, 12), trunk, 0, 0.92, 0);
      addMesh(g, new THREE.SphereGeometry(1.05, 16, 14), canopy, 0, 2.25, 0);
      addMesh(g, new THREE.SphereGeometry(0.75, 14, 12), canopy2, -0.62, 2.05, 0.32);
      addMesh(g, new THREE.SphereGeometry(0.72, 14, 12), canopy2, 0.65, 2.10, 0.20);
    }

    if (cfg.position) {
      g.position.set(cfg.position[0], cfg.position[1] || 0, cfg.position[2]);
    }
    if (cfg.rotationY) g.rotation.y = cfg.rotationY;
    if (cfg.scale) g.scale.setScalar(cfg.scale);
    enableShadows(g, true, true);
    return g;
  }

  global.HLR = global.HLR || {};
  global.HLR.Models = {
    createDraggableItem,
    createDropZoneFurniture,
    createDecorPiece,
    updateZoneLabel
  };
})(window);
