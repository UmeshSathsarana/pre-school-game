/* ==========================================================================
   HAPPY LITTLE ROOM — Procedural Canvas Texture Factory
   Generates warm, realistic storybook textures (wood planks, woven wicker,
   pastel wallpapers, rugs, tiles, chalkboard, alphabet blocks, window skies,
   framed art, and soft contact shadows) with automatic texture caching.
   ========================================================================== */

(function (global) {
  'use strict';

  const cache = new Map();

  function makeCanvas(w, h) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    return canvas;
  }

  function toTexture(canvas, repeatX, repeatY, isColor) {
    const tex = new THREE.CanvasTexture(canvas);
    if (isColor !== false) {
      tex.encoding = THREE.sRGBEncoding;
    }
    if (repeatX && repeatY) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
    }
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  }

  function cached(key, builder) {
    if (cache.has(key)) return cache.get(key);
    const tex = builder();
    cache.set(key, tex);
    return tex;
  }

  // Warm wooden floorboards
  function woodFloor(baseHex, plankHex, repeatX, repeatY) {
    const key = `woodFloor_${baseHex}_${plankHex}_${repeatX}_${repeatY}`;
    return cached(key, () => {
      const c = makeCanvas(512, 512);
      const ctx = c.getContext('2d');
      ctx.fillStyle = baseHex || '#e7c391';
      ctx.fillRect(0, 0, 512, 512);

      const planks = 8;
      const ph = 512 / planks;
      for (let i = 0; i < planks; i++) {
        const y = i * ph;
        // Subtle plank color variation
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(130,85,40,0.06)';
        ctx.fillRect(0, y, 512, ph);

        // Soft wood grain streaks
        ctx.strokeStyle = plankHex || 'rgba(148, 96, 46, 0.14)';
        ctx.lineWidth = 1.6;
        for (let g = 0; g < 6; g++) {
          ctx.beginPath();
          const gy = y + 8 + g * ((ph - 14) / 6);
          ctx.moveTo(0, gy);
          ctx.bezierCurveTo(170, gy + ((i + g) % 2 ? 3 : -3), 340, gy - 2, 512, gy);
          ctx.stroke();
        }

        // Plank horizontal seam
        ctx.fillStyle = 'rgba(110, 72, 34, 0.24)';
        ctx.fillRect(0, y, 512, 2);

        // Staggered vertical plank end joint
        const jx = ((i * 173 + 90) % 440) + 36;
        ctx.fillRect(jx, y, 2, ph);
      }

      return toTexture(c, repeatX || 3, repeatY || 3);
    });
  }

  // Painted / natural furniture wood grain
  function furnitureWood(baseHex) {
    const key = `furnWood_${baseHex}`;
    return cached(key, () => {
      const c = makeCanvas(256, 256);
      const ctx = c.getContext('2d');
      ctx.fillStyle = baseHex || '#d79e65';
      ctx.fillRect(0, 0, 256, 256);

      ctx.strokeStyle = 'rgba(95, 58, 25, 0.11)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 24; i++) {
        const y = i * 11 + 3;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.quadraticCurveTo(128, y + (i % 2 === 0 ? 4 : -4), 256, y);
        ctx.stroke();
      }
      return toTexture(c, 1, 1);
    });
  }

  // Woven wicker / rattan basket texture
  function wicker(baseHex, darkHex) {
    const key = `wicker_${baseHex}_${darkHex}`;
    return cached(key, () => {
      const c = makeCanvas(256, 256);
      const ctx = c.getContext('2d');
      ctx.fillStyle = baseHex || '#d7a467';
      ctx.fillRect(0, 0, 256, 256);

      const step = 16;
      for (let y = 0; y < 256; y += step) {
        for (let x = 0; x < 256; x += step) {
          const even = ((x / step) + (y / step)) % 2 === 0;
          ctx.fillStyle = even ? (darkHex || '#ba8246') : '#e7bd84';
          if (even) {
            ctx.fillRect(x + 1, y + 3, step - 2, step - 6);
          } else {
            ctx.fillRect(x + 3, y + 1, step - 6, step - 2);
          }
          ctx.strokeStyle = 'rgba(85, 50, 18, 0.22)';
          ctx.lineWidth = 1;
          ctx.strokeRect(x + 1, y + 1, step - 2, step - 2);
        }
      }
      return toTexture(c, 2, 2);
    });
  }

  // Cozy preschool wallpaper with pattern variants: 'stripes' | 'clouds' | 'stars' | 'dots' | 'rainbow' | 'leaves' | 'gingham'
  function wallpaper(baseHex, accentHex, pattern) {
    const key = `wall_${baseHex}_${accentHex}_${pattern}`;
    return cached(key, () => {
      const c = makeCanvas(512, 512);
      const ctx = c.getContext('2d');
      ctx.fillStyle = baseHex || '#fff7eb';
      ctx.fillRect(0, 0, 512, 512);

      ctx.fillStyle = accentHex || '#e7f2ff';
      if (pattern === 'stripes') {
        for (let x = 0; x < 512; x += 64) {
          ctx.fillRect(x, 0, 28, 512);
        }
      } else if (pattern === 'clouds') {
        const drawCloud = (cx, cy, s) => {
          ctx.beginPath();
          ctx.arc(cx, cy, 20 * s, 0, Math.PI * 2);
          ctx.arc(cx - 18 * s, cy + 5 * s, 14 * s, 0, Math.PI * 2);
          ctx.arc(cx + 18 * s, cy + 5 * s, 14 * s, 0, Math.PI * 2);
          ctx.fill();
        };
        const pts = [[90, 90, 1], [310, 130, 0.9], [190, 290, 1.1], [410, 340, 0.85], [80, 440, 0.95]];
        pts.forEach(([x, y, s]) => drawCloud(x, y, s));
      } else if (pattern === 'stars') {
        const drawStar = (cx, cy, r) => {
          ctx.beginPath();
          for (let i = 0; i < 10; i++) {
            const rad = i % 2 === 0 ? r : r * 0.46;
            const ang = (Math.PI / 5) * i - Math.PI / 2;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
        };
        for (let r = 0; r < 4; r++) {
          for (let col = 0; col < 4; col++) {
            const ox = col * 128 + (r % 2 ? 64 : 32);
            const oy = r * 128 + 48;
            drawStar(ox, oy, 13);
          }
        }
      } else if (pattern === 'dots') {
        for (let r = 0; r < 6; r++) {
          for (let col = 0; col < 6; col++) {
            ctx.beginPath();
            ctx.arc(col * 86 + (r % 2 ? 43 : 20), r * 86 + 32, 11, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (pattern === 'gingham') {
        ctx.globalAlpha = 0.45;
        for (let x = 0; x < 512; x += 64) ctx.fillRect(x, 0, 32, 512);
        for (let y = 0; y < 512; y += 64) ctx.fillRect(0, y, 512, 32);
        ctx.globalAlpha = 1;
      } else if (pattern === 'rainbow') {
        const colors = ['#ffb3ba', '#ffdfba', '#ffffba', '#baffc9', '#bae1ff'];
        const drawMiniBow = (cx, cy) => {
          colors.forEach((col, i) => {
            ctx.strokeStyle = col;
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.arc(cx, cy, 30 - i * 5, Math.PI, 0);
            ctx.stroke();
          });
        };
        [[120, 140], [380, 140], [250, 340], [100, 470], [410, 470]].forEach(([x, y]) => drawMiniBow(x, y));
      } else if (pattern === 'leaves') {
        ctx.strokeStyle = accentHex;
        for (let r = 0; r < 4; r++) {
          for (let col = 0; col < 4; col++) {
            const cx = col * 128 + (r % 2 ? 70 : 38);
            const cy = r * 128 + 64;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate((r + col) * 0.4);
            ctx.beginPath();
            ctx.ellipse(0, 0, 18, 9, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      }

      // Wainscoting / dado subtle soft shading near bottom
      const grad = ctx.createLinearGradient(0, 0, 0, 512);
      grad.addColorStop(0, 'rgba(255,255,255,0.12)');
      grad.addColorStop(0.85, 'rgba(0,0,0,0)');
      grad.addColorStop(1, 'rgba(100,80,60,0.08)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 512);

      return toTexture(c, 2, 1);
    });
  }

  // Kitchen / Art room tiles
  function tileFloor(colA, colB, repeatX, repeatY) {
    const key = `tile_${colA}_${colB}_${repeatX}_${repeatY}`;
    return cached(key, () => {
      const c = makeCanvas(256, 256);
      const ctx = c.getContext('2d');
      const half = 128;
      ctx.fillStyle = colA || '#fff9ef';
      ctx.fillRect(0, 0, 256, 256);
      ctx.fillStyle = colB || '#dbeee3';
      ctx.fillRect(0, 0, half, half);
      ctx.fillRect(half, half, half, half);

      ctx.strokeStyle = 'rgba(130,130,120,0.22)';
      ctx.lineWidth = 4;
      ctx.strokeRect(0, 0, half, half);
      ctx.strokeRect(half, 0, half, half);
      ctx.strokeRect(0, half, half, half);
      ctx.strokeRect(half, half, half, half);
      return toTexture(c, repeatX || 4, repeatY || 4);
    });
  }

  // Sunny Garden grass texture
  function gardenGrass() {
    return cached('garden_grass', () => {
      const c = makeCanvas(512, 512);
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#7ec86c';
      ctx.fillRect(0, 0, 512, 512);

      for (let i = 0; i < 420; i++) {
        const x = (i * 97) % 512;
        const y = (i * 151) % 512;
        ctx.fillStyle = i % 3 === 0 ? '#6bb85a' : i % 3 === 1 ? '#93d67d' : '#a7e28e';
        ctx.beginPath();
        ctx.ellipse(x, y, 4 + (i % 5), 11 + (i % 7), (i % 5) * 0.2 - 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      // Tiny white clover blossoms
      for (let i = 0; i < 28; i++) {
        const x = (i * 193 + 41) % 500 + 6;
        const y = (i * 127 + 23) % 500 + 6;
        ctx.fillStyle = '#fffef0';
        ctx.beginPath();
        ctx.arc(x, y, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffd54f';
        ctx.beginPath();
        ctx.arc(x, y, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
      return toTexture(c, 3, 3);
    });
  }

  // Cozy Rug texture: 'striped' | 'rainbow' | 'starry' | 'oval_soft' | 'splatter' | 'alphabet'
  function rug(primaryHex, secondaryHex, style) {
    const key = `rug_${primaryHex}_${secondaryHex}_${style}`;
    return cached(key, () => {
      const c = makeCanvas(512, 512);
      const ctx = c.getContext('2d');
      ctx.fillStyle = primaryHex || '#fff4dc';
      ctx.fillRect(0, 0, 512, 512);

      if (style === 'rainbow') {
        const rings = ['#ff9aa2', '#ffb7b2', '#ffdac1', '#e2f0cb', '#b5ead7', '#c7ceea', '#fff9e6'];
        rings.forEach((col, i) => {
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(256, 256, 250 - i * 32, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (style === 'striped') {
        ctx.fillStyle = secondaryHex || '#a9d7f5';
        for (let y = 24; y < 488; y += 64) {
          ctx.fillRect(0, y, 512, 26);
        }
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, 476, 476);
      } else if (style === 'starry') {
        ctx.strokeStyle = secondaryHex || '#ffd166';
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.arc(256, 256, 226, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#fff5cc';
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * Math.PI * 2;
          const sx = 256 + Math.cos(a) * 155;
          const sy = 256 + Math.sin(a) * 155;
          ctx.beginPath();
          ctx.arc(sx, sy, 14, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (style === 'alphabet') {
        const tiles = ['#ffd6a5', '#fdffb6', '#caffbf', '#9bf6ff', '#a0c4ff', '#ffc6ff'];
        const letters = ['A', 'B', 'C', '1', '2', '3'];
        ctx.font = 'bold 64px "Fredoka", "Nunito", "Comic Sans MS", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let r = 0; r < 2; r++) {
          for (let col = 0; col < 3; col++) {
            const idx = r * 3 + col;
            const x = 36 + col * 152;
            const y = 66 + r * 200;
            ctx.fillStyle = tiles[idx];
            ctx.fillRect(x, y, 136, 170);
            ctx.fillStyle = '#4a4e69';
            ctx.fillText(letters[idx], x + 68, y + 88);
          }
        }
      } else if (style === 'splatter') {
        const drops = [
          [110, 120, 32, '#ff6b6b'], [390, 140, 28, '#4ecdc4'], [250, 260, 40, '#ffe66d'],
          [140, 370, 30, '#a8e6cf'], [380, 380, 34, '#c77dff'], [260, 110, 22, '#ff9f1c'],
          [340, 250, 25, '#4cc9f0'], [120, 240, 24, '#ff70a6']
        ];
        drops.forEach(([x, y, r, col]) => {
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        });
      } else {
        // Soft woven border
        ctx.strokeStyle = secondaryHex || '#e9b4c4';
        ctx.lineWidth = 22;
        ctx.strokeRect(24, 24, 464, 464);
      }

      // Subtle textile knit lines
      ctx.strokeStyle = 'rgba(0,0,0,0.035)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 512; i += 8) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(512, i);
        ctx.stroke();
      }
      return toTexture(c, 1, 1);
    });
  }

  // Outdoor sunlit sky window view
  function windowSky(theme) {
    const key = `windowSky_${theme || 'sunny'}`;
    return cached(key, () => {
      const c = makeCanvas(512, 384);
      const ctx = c.getContext('2d');

      const skyGrad = ctx.createLinearGradient(0, 0, 0, 384);
      if (theme === 'sunset') {
        skyGrad.addColorStop(0, '#8cc8ff');
        skyGrad.addColorStop(0.6, '#ffe0b5');
        skyGrad.addColorStop(1, '#ffc4a3');
      } else {
        skyGrad.addColorStop(0, '#6dc6ff');
        skyGrad.addColorStop(0.62, '#bde9ff');
        skyGrad.addColorStop(1, '#eaf9ff');
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, 512, 384);

      // Warm cheerful sun
      const sunGrad = ctx.createRadialGradient(395, 86, 12, 395, 86, 68);
      sunGrad.addColorStop(0, '#fff7a8');
      sunGrad.addColorStop(0.45, '#ffd452');
      sunGrad.addColorStop(1, 'rgba(255,212,82,0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(395, 86, 68, 0, Math.PI * 2);
      ctx.fill();

      // Fluffy clouds
      const cloud = (cx, cy, s) => {
        ctx.fillStyle = 'rgba(255,255,255,0.94)';
        ctx.beginPath();
        ctx.arc(cx, cy, 28 * s, 0, Math.PI * 2);
        ctx.arc(cx - 26 * s, cy + 8 * s, 20 * s, 0, Math.PI * 2);
        ctx.arc(cx + 28 * s, cy + 8 * s, 21 * s, 0, Math.PI * 2);
        ctx.fill();
      };
      cloud(130, 96, 1.15);
      cloud(270, 145, 0.85);

      // Soft rolling green hills
      ctx.fillStyle = '#89d479';
      ctx.beginPath();
      ctx.moveTo(0, 384);
      ctx.quadraticCurveTo(135, 250, 290, 315);
      ctx.quadraticCurveTo(420, 360, 512, 285);
      ctx.lineTo(512, 384);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#6ec262';
      ctx.beginPath();
      ctx.moveTo(0, 384);
      ctx.quadraticCurveTo(190, 320, 355, 345);
      ctx.quadraticCurveTo(450, 360, 512, 325);
      ctx.lineTo(512, 384);
      ctx.closePath();
      ctx.fill();

      return toTexture(c, 1, 1);
    });
  }

  // Classroom chalkboard
  function chalkboard() {
    return cached('chalkboard', () => {
      const c = makeCanvas(512, 256);
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#2d5a43';
      ctx.fillRect(0, 0, 512, 256);

      // Soft chalk dust gradient
      const g = ctx.createRadialGradient(256, 128, 30, 256, 128, 260);
      g.addColorStop(0, 'rgba(255,255,255,0.08)');
      g.addColorStop(1, 'rgba(0,0,0,0.12)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 256);

      ctx.fillStyle = 'rgba(255,255,245,0.92)';
      ctx.font = 'bold 58px "Comic Sans MS", "Nunito", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('A B C   1 2 3', 256, 108);

      ctx.fillStyle = '#ffe58f';
      ctx.font = 'bold 34px "Comic Sans MS", "Nunito", sans-serif';
      ctx.fillText('★ Happy Class! ★', 256, 186);

      return toTexture(c, 1, 1);
    });
  }

  // Framed wall art illustrations
  function wallArt(kind) {
    const key = `wallArt_${kind}`;
    return cached(key, () => {
      const c = makeCanvas(256, 256);
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#fffdf7';
      ctx.fillRect(0, 0, 256, 256);

      if (kind === 'rainbow') {
        const cols = ['#ff758f', '#ffb347', '#ffe66d', '#7ae582', '#64b5f6'];
        cols.forEach((col, i) => {
          ctx.strokeStyle = col;
          ctx.lineWidth = 14;
          ctx.beginPath();
          ctx.arc(128, 178, 92 - i * 14, Math.PI, 0);
          ctx.stroke();
        });
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(46, 182, 24, 0, Math.PI * 2);
        ctx.arc(210, 182, 24, 0, Math.PI * 2);
        ctx.fill();
      } else if (kind === 'sun') {
        ctx.fillStyle = '#dff4ff';
        ctx.fillRect(14, 14, 228, 228);
        ctx.fillStyle = '#ffd23f';
        ctx.beginPath();
        ctx.arc(128, 128, 56, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffb703';
        ctx.lineWidth = 10;
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(128 + Math.cos(a) * 68, 128 + Math.sin(a) * 68);
          ctx.lineTo(128 + Math.cos(a) * 90, 128 + Math.sin(a) * 90);
          ctx.stroke();
        }
        // Smiling face
        ctx.fillStyle = '#5c4033';
        ctx.beginPath();
        ctx.arc(110, 120, 6, 0, Math.PI * 2);
        ctx.arc(146, 120, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#5c4033';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(128, 130, 20, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();
      } else if (kind === 'flower') {
        ctx.fillStyle = '#f3ffe8';
        ctx.fillRect(14, 14, 228, 228);
        ctx.strokeStyle = '#52b788';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(128, 225);
        ctx.lineTo(128, 125);
        ctx.stroke();
        ctx.fillStyle = '#ff8fab';
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          ctx.beginPath();
          ctx.arc(128 + Math.cos(a) * 34, 108 + Math.sin(a) * 34, 24, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#ffd166';
        ctx.beginPath();
        ctx.arc(128, 108, 24, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Starry bear
        ctx.fillStyle = '#eef4ff';
        ctx.fillRect(14, 14, 228, 228);
        ctx.fillStyle = '#b98253';
        ctx.beginPath();
        ctx.arc(82, 86, 26, 0, Math.PI * 2);
        ctx.arc(174, 86, 26, 0, Math.PI * 2);
        ctx.arc(128, 134, 62, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#e5be97';
        ctx.beginPath();
        ctx.arc(128, 150, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3d2817';
        ctx.beginPath();
        ctx.arc(106, 122, 7, 0, Math.PI * 2);
        ctx.arc(150, 122, 7, 0, Math.PI * 2);
        ctx.arc(128, 142, 8, 0, Math.PI * 2);
        ctx.fill();
      }
      return toTexture(c, 1, 1);
    });
  }

  // Wooden Alphabet Block face
  function alphabetBlockFace(letter, bgHex, borderHex) {
    const key = `block_${letter}_${bgHex}_${borderHex}`;
    return cached(key, () => {
      const c = makeCanvas(128, 128);
      const ctx = c.getContext('2d');
      ctx.fillStyle = bgHex || '#fff4d6';
      ctx.fillRect(0, 0, 128, 128);
      ctx.strokeStyle = borderHex || '#e63946';
      ctx.lineWidth = 14;
      ctx.strokeRect(7, 7, 114, 114);
      ctx.fillStyle = borderHex || '#e63946';
      ctx.font = 'bold 74px "Nunito", "Comic Sans MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(letter || 'A', 64, 68);
      return toTexture(c, 1, 1);
    });
  }

  // Book cover texture
  function bookCover(bgHex, labelText) {
    const key = `book_${bgHex}_${labelText}`;
    return cached(key, () => {
      const c = makeCanvas(256, 256);
      const ctx = c.getContext('2d');
      ctx.fillStyle = bgHex || '#ef476f';
      ctx.fillRect(0, 0, 256, 256);

      // Spine stripe
      ctx.fillStyle = 'rgba(0,0,0,0.16)';
      ctx.fillRect(0, 0, 32, 256);

      // Decorative inner border
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 8;
      ctx.strokeRect(46, 24, 186, 208);

      // Golden emblem circle
      ctx.fillStyle = '#ffe66d';
      ctx.beginPath();
      ctx.arc(139, 108, 44, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#4a304d';
      ctx.font = 'bold 34px "Nunito", "Comic Sans MS", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(labelText || '★', 139, 110);

      // Title bars
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.fillRect(72, 174, 134, 14);
      ctx.fillRect(92, 198, 94, 10);

      return toTexture(c, 1, 1);
    });
  }

  // Drop zone soft badge/label plaque texture (supports both English & Sinhala cleanly!)
  function zoneBadge(iconText, bgHex, ringHex) {
    const key = `badge_${iconText}_${bgHex}_${ringHex}`;
    return cached(key, () => {
      const c = makeCanvas(320, 128);
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, 320, 128);

      const r = 28;
      ctx.fillStyle = bgHex || '#fffaf0';
      ctx.beginPath();
      ctx.moveTo(r + 8, 12);
      ctx.lineTo(312 - r, 12);
      ctx.quadraticCurveTo(312, 12, 312, 12 + r);
      ctx.lineTo(312, 116 - r);
      ctx.quadraticCurveTo(312, 116, 312 - r, 116);
      ctx.lineTo(r + 8, 116);
      ctx.quadraticCurveTo(8, 116, 8, 116 - r);
      ctx.lineTo(8, 12 + r);
      ctx.quadraticCurveTo(8, 12, r + 8, 12);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = ringHex || '#f4a261';
      ctx.lineWidth = 8;
      ctx.stroke();

      const label = String(iconText || '');
      const fontSize = label.length > 13 ? 25 : label.length > 9 ? 30 : 35;
      ctx.fillStyle = '#3e2d23';
      ctx.font = `bold ${fontSize}px "Noto Sans Sinhala", "Nirmala UI", "Iskoola Pota", "Nunito", "Segoe UI", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, 160, 66);

      return toTexture(c, 1, 1);
    });
  }

  // Soft circular ground contact shadow
  function contactShadow() {
    return cached('contact_shadow', () => {
      const c = makeCanvas(128, 128);
      const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
      g.addColorStop(0, 'rgba(42, 28, 18, 0.34)');
      g.addColorStop(0.55, 'rgba(42, 28, 18, 0.14)');
      g.addColorStop(1, 'rgba(42, 28, 18, 0.0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
      return toTexture(c, 1, 1, false);
    });
  }

  // Soft glowing target halo ring texture
  function glowRing(colorHex) {
    const key = `glowRing_${colorHex}`;
    return cached(key, () => {
      const c = makeCanvas(256, 256);
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, 256, 256);
      const g = ctx.createRadialGradient(128, 128, 64, 128, 128, 124);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(0.45, 'rgba(255,255,255,0.12)');
      g.addColorStop(0.76, colorHex || 'rgba(72, 219, 130, 0.92)');
      g.addColorStop(0.92, colorHex || 'rgba(255, 224, 102, 0.5)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 256);
      return toTexture(c, 1, 1, false);
    });
  }

  global.HLR = global.HLR || {};
  global.HLR.Textures = {
    woodFloor,
    furnitureWood,
    wicker,
    wallpaper,
    tileFloor,
    gardenGrass,
    rug,
    windowSky,
    chalkboard,
    wallArt,
    alphabetBlockFace,
    bookCover,
    zoneBadge,
    contactShadow,
    glowRing
  };
})(window);
