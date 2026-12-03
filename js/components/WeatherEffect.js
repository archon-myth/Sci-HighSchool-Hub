// ==========================================
// WeatherEffect Component
// Smooth 60fps Atmospheric Modes with Iconic Festival Pixel-Art Horizons:
// - rain: Loy Krathong & Yi Peng Floating Lanterns
// - snow: Christmas Winter Village & Twinkling Pine Trees
// - desert: Desert Horizon, Pyramids & Hot-Air Balloon Festival + Tumbleweeds
// - spring: Hanami Sakura Blossom Trees, Torii Gate & Festival Lanterns
// ==========================================

function WeatherEffect({ mode }) {
  const canvasRef = React.useRef(null);

  React.useEffect(() => {
    if (!mode || mode === 'off') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = null;
    let particles = [];
    let splashes = [];
    let tumbleweeds = [];
    let festivalItems = [];
    let tick = 0;

    const PX = 4; // Crisp 4px pixel-art unit

    // 1. Tumbleweed sprite for Desert Mode
    const createTumbleweedSprite = () => {
      const size = 128;
      const off = document.createElement('canvas');
      off.width = size;
      off.height = size;
      const c = off.getContext('2d');
      if (!c) return off;

      c.translate(size / 2, size / 2);
      const R = 50;
      const twigColors = ['#92400E', '#B45309', '#78350F', '#D97706', '#A16207'];

      for (let i = 0; i < 65; i++) {
        const a1 = (i / 65) * Math.PI * 2 + (i % 3) * 0.4;
        const a2 = a1 + 1.2 + ((i * 7) % 10) * 0.15;
        const r1 = R * (0.35 + ((i * 13) % 10) * 0.062);
        const r2 = R * (0.4 + ((i * 17) % 10) * 0.058);
        const ctrlA = (a1 + a2) * 0.5;
        const ctrlR = R * (0.2 + ((i * 11) % 10) * 0.05);

        c.strokeStyle = twigColors[i % twigColors.length];
        c.lineWidth = i % 4 === 0 ? 1.8 : 1.1;
        c.globalAlpha = 0.72;
        c.beginPath();
        c.moveTo(Math.cos(a1) * r1, Math.sin(a1) * r1);
        c.quadraticCurveTo(
          Math.cos(ctrlA) * ctrlR,
          Math.sin(ctrlA) * ctrlR,
          Math.cos(a2) * r2,
          Math.sin(a2) * r2
        );
        c.stroke();
      }

      for (let i = 0; i < 36; i++) {
        const a = (i / 36) * Math.PI * 2;
        const rStart = R * 0.65;
        const rEnd = R * (0.9 + (i % 3) * 0.06);
        c.strokeStyle = twigColors[(i + 2) % twigColors.length];
        c.lineWidth = 0.9;
        c.globalAlpha = 0.55;
        c.beginPath();
        c.moveTo(Math.cos(a) * rStart, Math.sin(a) * rStart);
        c.lineTo(Math.cos(a + 0.18) * rEnd, Math.sin(a + 0.18) * rEnd);
        c.stroke();
      }

      return off;
    };

    // 2. 6-pointed icy crystal snowflake sprite for Snow Mode
    const createSnowSprite = (isDark) => {
      const size = 64;
      const off = document.createElement('canvas');
      off.width = size;
      off.height = size;
      const c = off.getContext('2d');
      if (!c) return off;

      c.translate(size / 2, size / 2);
      const R = 26;
      c.shadowColor = isDark ? 'rgba(125, 211, 252, 0.7)' : 'rgba(14, 165, 233, 0.45)';
      c.shadowBlur = 4;

      for (let i = 0; i < 6; i++) {
        c.save();
        c.rotate((i * Math.PI) / 3);
        const grad = c.createLinearGradient(0, 0, 0, -R);
        grad.addColorStop(0, isDark ? '#E0F2FE' : '#BAE6FD');
        grad.addColorStop(0.55, isDark ? '#7DD3FC' : '#38BDF8');
        grad.addColorStop(1, isDark ? '#FFFFFF' : '#0284C7');

        c.strokeStyle = '#0369A1';
        c.lineWidth = 3.2;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(0, -3);
        c.lineTo(0, -R);
        c.stroke();

        c.strokeStyle = grad;
        c.lineWidth = 2.0;
        c.beginPath();
        c.moveTo(0, -3);
        c.lineTo(0, -R);
        c.stroke();

        const drawBranch = (yPos, len) => {
          for (const dir of [-1, 1]) {
            c.strokeStyle = '#0369A1';
            c.lineWidth = 2.6;
            c.beginPath();
            c.moveTo(0, yPos);
            c.lineTo(dir * len * 0.82, yPos - len * 0.58);
            c.stroke();

            c.strokeStyle = grad;
            c.lineWidth = 1.6;
            c.beginPath();
            c.moveTo(0, yPos);
            c.lineTo(dir * len * 0.82, yPos - len * 0.58);
            c.stroke();
          }
        };

        drawBranch(-R * 0.72, 7.5);
        drawBranch(-R * 0.48, 6.2);

        c.strokeStyle = isDark ? 'rgba(224, 242, 254, 0.9)' : 'rgba(2, 132, 199, 0.85)';
        c.lineWidth = 1.4;
        c.beginPath();
        c.moveTo(0, -9.5);
        c.lineTo(8.2, -4.8);
        c.stroke();
        c.restore();
      }

      c.fillStyle = '#E0F2FE';
      c.strokeStyle = '#0284C7';
      c.lineWidth = 1.1;
      c.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const px = Math.cos(a) * 3.4;
        const py = Math.sin(a) * 3.4;
        if (i === 0) c.moveTo(px, py);
        else c.lineTo(px, py);
      }
      c.closePath();
      c.fill();
      c.stroke();
      return off;
    };

    const tumbleweedSprite = mode === 'desert' ? createTumbleweedSprite() : null;
    const snowSpriteDark = createSnowSprite(true);
    const snowSpriteLight = createSnowSprite(false);

    // 3. Offscreen Cached Pixel-Art Festival Horizon per Mode
    const horizonCanvas = document.createElement('canvas');
    const hCtx = horizonCanvas.getContext('2d');
    let cachedDark = null;

    const pxRect = (c, gx, gy, gw, gh, color) => {
      c.fillStyle = color;
      c.fillRect(gx * PX, gy * PX, gw * PX, gh * PX);
    };

    const renderHorizon = (w, h, isDark) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      horizonCanvas.width = w * dpr;
      horizonCanvas.height = h * dpr;
      if (!hCtx) return;
      hCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      hCtx.clearRect(0, 0, w, h);

      const cols = Math.ceil(w / PX) + 1;
      const rows = Math.ceil(h / PX) + 1;

      if (mode === 'desert') {
        // Detailed Desert Horizon: Soft Sun, Smooth Mountains, Pyramids, Oasis & Palm Trees, Sand Dunes, Cacti
        const horizonY = Math.floor((h * 0.78) / PX) * PX;
        const baseRow = Math.floor(rows * 0.78);

        // 1. Soft Hazy Desert Sun
        const sunCx = Math.floor((w * 0.78) / PX) * PX;
        const sunCy = Math.floor((h * 0.62) / PX) * PX;
        const sunR = 11;
        for (let dy = -sunR - 6; dy <= sunR + 6; dy++) {
          for (let dx = -sunR - 6; dx <= sunR + 6; dx++) {
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist <= sunR + 5.5) {
              if (dist <= sunR - 3) hCtx.fillStyle = isDark ? 'rgba(254, 240, 138, 0.34)' : 'rgba(253, 224, 71, 0.40)';
              else if (dist <= sunR) hCtx.fillStyle = isDark ? 'rgba(251, 146, 60, 0.22)' : 'rgba(249, 115, 22, 0.26)';
              else hCtx.fillStyle = isDark ? 'rgba(251, 191, 36, 0.06)' : 'rgba(251, 146, 60, 0.08)';
              hCtx.fillRect(sunCx + dx * PX, sunCy + dy * PX, PX, PX);
            }
          }
        }

        // 2. Smooth Gaussian Pixel Mountains
        for (let c = 0; c < cols; c++) {
          const xNorm = c / cols;
          const peak1 = Math.exp(-Math.pow((xNorm - 0.18) * 6.5, 2)) * 22;
          const peak2 = Math.exp(-Math.pow((xNorm - 0.50) * 5.2, 2)) * 30;
          const peak3 = Math.exp(-Math.pow((xNorm - 0.84) * 6.8, 2)) * 18;
          const ridge = Math.round(peak1 + peak2 + peak3 + Math.sin(c * 0.14) * 1.4 + Math.cos(c * 0.07) * 1.2 + 4);
          const topY = horizonY - ridge * PX;
          hCtx.fillStyle = isDark ? 'rgba(120, 53, 15, 0.34)' : 'rgba(194, 65, 12, 0.20)';
          hCtx.fillRect(c * PX, topY, PX, h - topY);
          hCtx.fillStyle = isDark ? 'rgba(217, 119, 6, 0.20)' : 'rgba(251, 146, 60, 0.22)';
          hCtx.fillRect(c * PX, topY, PX, PX);
        }

        // 3. Pixel Pyramids (Sunlit & Shaded faces)
        const drawPyramid = (cx, baseGy, height) => {
          const lit = isDark ? 'rgba(217, 119, 6, 0.42)' : 'rgba(245, 158, 11, 0.38)';
          const shade = isDark ? 'rgba(120, 53, 15, 0.48)' : 'rgba(180, 83, 9, 0.34)';
          for (let dy = 0; dy < height; dy++) {
            const halfW = dy + 1;
            const y = baseGy - height + dy;
            pxRect(hCtx, cx - halfW, y, halfW, 1, shade);
            pxRect(hCtx, cx, y, halfW, 1, lit);
          }
        };
        drawPyramid(Math.floor(cols * 0.62), baseRow + 10, 18);
        drawPyramid(Math.floor(cols * 0.71), baseRow + 11, 12);

        // 4. Foreground Pixel Sand Dunes
        const duneBaseY = Math.floor((h * 0.88) / PX) * PX;
        for (let c = 0; c < cols; c++) {
          const wave = Math.round(Math.sin(c * 0.06) * 4 + Math.cos(c * 0.025) * 2.5);
          const topY = duneBaseY + wave * PX;
          hCtx.fillStyle = isDark ? 'rgba(146, 64, 14, 0.44)' : 'rgba(217, 119, 6, 0.28)';
          hCtx.fillRect(c * PX, topY, PX, h - topY);
          hCtx.fillStyle = isDark ? 'rgba(245, 158, 11, 0.22)' : 'rgba(251, 191, 36, 0.30)';
          hCtx.fillRect(c * PX, topY, PX, PX);
        }

        // 5. Desert Oasis Pool & Palm Trees (left side)
        const oasisCx = Math.floor(cols * 0.16);
        const oasisCy = Math.floor(rows * 0.92);
        for (let dy = -2; dy <= 2; dy++) {
          const span = 14 - Math.abs(dy) * 4;
          pxRect(hCtx, oasisCx - span, oasisCy + dy, span * 2, 1,
            isDark ? 'rgba(14, 165, 233, 0.26)' : 'rgba(56, 189, 248, 0.40)');
        }
        const drawPalm = (gx, baseGy) => {
          const trunk = isDark ? 'rgba(120, 53, 15, 0.55)' : 'rgba(146, 64, 14, 0.42)';
          const frond = isDark ? 'rgba(22, 163, 74, 0.48)' : 'rgba(21, 128, 61, 0.38)';
          for (let i = 0; i < 12; i++) {
            pxRect(hCtx, gx + Math.floor(i * 0.25), baseGy - i, 2, 1, trunk);
          }
          const topX = gx + 3;
          const topY = baseGy - 12;
          pxRect(hCtx, topX - 5, topY - 1, 5, 2, frond);
          pxRect(hCtx, topX + 2, topY - 1, 5, 2, frond);
          pxRect(hCtx, topX - 3, topY - 3, 7, 2, frond);
          pxRect(hCtx, topX - 6, topY + 1, 3, 2, frond);
          pxRect(hCtx, topX + 5, topY + 1, 3, 2, frond);
        };
        drawPalm(oasisCx - 12, oasisCy);
        drawPalm(oasisCx + 10, oasisCy + 1);

        // 6. Detailed Cacti with Desert Blooms
        const drawCactus = (gx, baseGy) => {
          const col = isDark ? 'rgba(21, 128, 61, 0.48)' : 'rgba(22, 101, 52, 0.36)';
          pxRect(hCtx, gx, baseGy - 11, 2, 11, col);
          pxRect(hCtx, gx - 3, baseGy - 8, 3, 2, col);
          pxRect(hCtx, gx - 3, baseGy - 11, 1, 3, col);
          pxRect(hCtx, gx + 2, baseGy - 6, 3, 2, col);
          pxRect(hCtx, gx + 4, baseGy - 9, 1, 3, col);
          pxRect(hCtx, gx, baseGy - 12, 2, 1, 'rgba(244, 114, 182, 0.7)'); // cactus flower
        };
        drawCactus(Math.floor(cols * 0.36), Math.floor(rows * 0.90));
        drawCactus(Math.floor(cols * 0.89), Math.floor(rows * 0.91));

      } else if (mode === 'rain') {
        // Detailed Loy Krathong & Yi Peng River Festival Horizon
        const riverRow = Math.floor(rows * 0.85);

        // 1. Soft Full Moon with Layered Misty Halo
        const moonCx = Math.floor(cols * 0.82);
        const moonCy = Math.floor(rows * 0.24);
        for (let dy = -9; dy <= 9; dy++) {
          for (let dx = -9; dx <= 9; dx++) {
            const d = Math.sqrt(dx * dx + dy * dy);
            if (d <= 9) {
              hCtx.fillStyle = d <= 5
                ? (isDark ? 'rgba(254, 249, 195, 0.36)' : 'rgba(254, 240, 138, 0.48)')
                : (isDark ? 'rgba(186, 230, 253, 0.08)' : 'rgba(125, 211, 252, 0.14)');
              hCtx.fillRect((moonCx + dx) * PX, (moonCy + dy) * PX, PX, PX);
            }
          }
        }

        // 2. Distant Riverside Hills + Lanna Temple & Golden Chedi + Wooden Sala Pier
        for (let c = 0; c < cols; c++) {
          const hill = Math.round(Math.sin(c * 0.06) * 2.5 + Math.cos(c * 0.025) * 1.8 + 4);
          pxRect(hCtx, c, riverRow - hill, 1, hill, isDark ? 'rgba(15, 23, 42, 0.42)' : 'rgba(51, 65, 85, 0.16)');
        }

        // Grand Golden Thai Chedi & 3-Tiered Temple Hall (left, larger & detailed)
        const tx = Math.floor(cols * 0.11);
        const ty = riverRow;
        const wallCol = isDark ? 'rgba(30, 41, 59, 0.72)' : 'rgba(71, 85, 105, 0.32)';
        const roofCol = isDark ? 'rgba(217, 119, 6, 0.52)' : 'rgba(234, 88, 12, 0.40)';
        const roofTrim = isDark ? 'rgba(250, 204, 21, 0.65)' : 'rgba(245, 158, 11, 0.55)';
        const goldCol = isDark ? 'rgba(250, 204, 21, 0.68)' : 'rgba(234, 179, 8, 0.58)';

        // Tall Stepped Golden Chedi
        pxRect(hCtx, tx - 7, ty - 6, 15, 6, wallCol);
        pxRect(hCtx, tx - 6, ty - 11, 13, 5, goldCol);
        pxRect(hCtx, tx - 5, ty - 17, 11, 6, goldCol);
        pxRect(hCtx, tx - 3, ty - 23, 7, 6, goldCol);
        pxRect(hCtx, tx - 2, ty - 28, 5, 5, goldCol);
        pxRect(hCtx, tx - 1, ty - 33, 3, 5, goldCol);
        pxRect(hCtx, tx, ty - 38, 1, 5, roofTrim);

        // Grand 3-Tiered Thai Ubosot / Temple Hall next to Chedi
        const sx = tx + 22;
        pxRect(hCtx, sx - 11, ty - 3, 22, 3, wallCol); // stone terrace
        pxRect(hCtx, sx - 9, ty - 12, 18, 9, wallCol); // main hall
        // Warm glowing pillars & windows
        pxRect(hCtx, sx - 9, ty - 12, 2, 9, roofTrim);
        pxRect(hCtx, sx + 7, ty - 12, 2, 9, roofTrim);
        pxRect(hCtx, sx - 2, ty - 8, 4, 5, 'rgba(253, 224, 71, 0.65)'); // glowing doorway
        pxRect(hCtx, sx - 6, ty - 8, 2, 3, 'rgba(253, 224, 71, 0.55)');
        pxRect(hCtx, sx + 4, ty - 8, 2, 3, 'rgba(253, 224, 71, 0.55)');
        // 3 Overlapping Tiered Roofs + Chofah finials
        pxRect(hCtx, sx - 13, ty - 15, 26, 3, roofCol);
        pxRect(hCtx, sx - 10, ty - 18, 20, 3, roofCol);
        pxRect(hCtx, sx - 7, ty - 21, 14, 3, roofCol);
        pxRect(hCtx, sx - 3, ty - 24, 6, 3, roofTrim);
        pxRect(hCtx, sx - 13, ty - 17, 1, 2, roofTrim); // Chofah left
        pxRect(hCtx, sx + 12, ty - 17, 1, 2, roofTrim); // Chofah right
        pxRect(hCtx, sx - 10, ty - 20, 1, 2, roofTrim);
        pxRect(hCtx, sx + 9, ty - 20, 1, 2, roofTrim);

        // Wooden Riverside Pier & Lantern Posts (right)
        const px0 = Math.floor(cols * 0.78);
        pxRect(hCtx, px0, riverRow - 2, 20, 2, isDark ? 'rgba(120, 53, 15, 0.55)' : 'rgba(146, 64, 14, 0.35)');
        pxRect(hCtx, px0 + 3, riverRow, 2, 5, isDark ? 'rgba(92, 40, 10, 0.5)' : 'rgba(120, 53, 15, 0.35)');
        pxRect(hCtx, px0 + 15, riverRow, 2, 5, isDark ? 'rgba(92, 40, 10, 0.5)' : 'rgba(120, 53, 15, 0.35)');
        pxRect(hCtx, px0 + 2, riverRow - 7, 1, 5, isDark ? 'rgba(120, 53, 15, 0.55)' : 'rgba(146, 64, 14, 0.35)');
        pxRect(hCtx, px0 + 1, riverRow - 9, 3, 2, 'rgba(251, 146, 60, 0.7)');

        // 3. Shimmering Moonlit River Water
        for (let r = riverRow; r < rows; r++) {
          const depthRatio = (r - riverRow) / Math.max(1, rows - riverRow);
          hCtx.fillStyle = isDark
            ? `rgba(14, 116, 144, ${0.22 + depthRatio * 0.20})`
            : `rgba(56, 189, 248, ${0.16 + depthRatio * 0.18})`;
          hCtx.fillRect(0, r * PX, w, PX);

          // Moon reflection ripples on water
          if (r % 2 === 0) {
            const rw = 5 - Math.floor(depthRatio * 2);
            const rx = moonCx - Math.floor(rw / 2) + ((r % 3) - 1);
            pxRect(hCtx, rx, r, rw, 1, isDark ? 'rgba(254, 240, 138, 0.22)' : 'rgba(255, 255, 255, 0.38)');
          }
        }

      } else if (mode === 'snow') {
        // Detailed Christmas Winter Village Horizon
        const baseRow = Math.floor(rows * 0.85);

        // 1. Twinkling Stars & Subtle Aurora in Night Sky (dark mode)
        for (let i = 0; i < 28; i++) {
          const stX = Math.floor(((i * 73) % 100) / 100 * cols);
          const stY = Math.floor(((i * 37) % 55) / 100 * rows);
          pxRect(hCtx, stX, stY, 1, 1, isDark ? 'rgba(255, 255, 255, 0.45)' : 'rgba(125, 211, 252, 0.35)');
        }

        // 2. Two-layered Snowy Hills
        for (let c = 0; c < cols; c++) {
          const farH = Math.round(Math.sin(c * 0.03 + 1.5) * 5 + Math.cos(c * 0.015) * 4 + 10);
          pxRect(hCtx, c, baseRow - farH, 1, rows - (baseRow - farH),
            isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(186, 230, 253, 0.25)');

          const hill = Math.round(Math.sin(c * 0.05) * 4 + Math.cos(c * 0.025) * 3 + 5);
          const topR = baseRow - hill;
          pxRect(hCtx, c, topR, 1, rows - topR, isDark ? 'rgba(226, 232, 240, 0.22)' : 'rgba(186, 230, 253, 0.38)');
          pxRect(hCtx, c, topR, 1, 1, isDark ? 'rgba(255, 255, 255, 0.38)' : 'rgba(255, 255, 255, 0.68)');
        }

        // 3. Detailed Snow-Dusted Christmas Trees with Ornaments
        const drawTree = (gx, baseGy, scale) => {
          const leaf = isDark ? 'rgba(22, 163, 74, 0.50)' : 'rgba(21, 128, 61, 0.38)';
          const trunk = isDark ? 'rgba(120, 53, 15, 0.58)' : 'rgba(146, 64, 14, 0.42)';
          pxRect(hCtx, gx, baseGy - 2, 2, 3, trunk);
          for (let layer = 0; layer < 4; layer++) {
            const halfW = (4 - layer) * scale + 1;
            const y = baseGy - 3 - layer * 3 * scale;
            pxRect(hCtx, gx - halfW + 1, y, halfW * 2, 2 * scale, leaf);
            // Snow dust & ornament on branch edge
            pxRect(hCtx, gx - halfW + 1, y, 2, 1, 'rgba(255, 255, 255, 0.55)');
            pxRect(hCtx, gx + halfW - 1, y + 1, 1, 1, layer % 2 === 0 ? 'rgba(239, 68, 68, 0.8)' : 'rgba(56, 189, 248, 0.8)');
          }
          pxRect(hCtx, gx, baseGy - 3 - 12 * scale, 2, 2, 'rgba(250, 204, 21, 0.85)'); // Golden star
        };
        drawTree(Math.floor(cols * 0.10), baseRow - 2, 1);
        drawTree(Math.floor(cols * 0.24), baseRow - 1, 1);
        drawTree(Math.floor(cols * 0.82), baseRow - 3, 2);
        drawTree(Math.floor(cols * 0.91), baseRow - 1, 1);

        // Gift boxes under the main Christmas tree
        const gx0 = Math.floor(cols * 0.78);
        pxRect(hCtx, gx0, baseRow - 2, 3, 3, 'rgba(239, 68, 68, 0.7)');
        pxRect(hCtx, gx0 + 1, baseRow - 2, 1, 3, 'rgba(250, 204, 21, 0.85)');
        pxRect(hCtx, gx0 + 8, baseRow - 1, 3, 2, 'rgba(56, 189, 248, 0.7)');
        pxRect(hCtx, gx0 + 9, baseRow - 1, 1, 2, 'rgba(255, 255, 255, 0.85)');

        // 4. Detailed Pixel Snowman (Top Hat, Scarf, Carrot Nose, Buttons)
        const smX = Math.floor(cols * 0.71);
        const smY = baseRow - 1;
        const snowCol = isDark ? 'rgba(248, 250, 252, 0.68)' : 'rgba(255, 255, 255, 0.85)';
        pxRect(hCtx, smX - 2, smY - 4, 5, 4, snowCol);
        pxRect(hCtx, smX - 1, smY - 7, 3, 3, snowCol);
        pxRect(hCtx, smX - 2, smY - 8, 5, 1, 'rgba(30, 41, 59, 0.8)'); // hat brim
        pxRect(hCtx, smX - 1, smY - 10, 3, 2, 'rgba(30, 41, 59, 0.8)'); // hat crown
        pxRect(hCtx, smX - 2, smY - 5, 5, 1, 'rgba(239, 68, 68, 0.75)'); // red scarf
        pxRect(hCtx, smX + 1, smY - 6, 2, 1, 'rgba(249, 115, 22, 0.85)'); // carrot nose
        pxRect(hCtx, smX, smY - 3, 1, 1, 'rgba(30, 41, 59, 0.7)'); // button

        // 5. Cozy Snow-Roofed Cabin with Chimney Smoke & Warm Windows
        const cabX = Math.floor(cols * 0.17);
        const cabY = baseRow - 2;
        pxRect(hCtx, cabX - 5, cabY - 6, 10, 6, isDark ? 'rgba(120, 53, 15, 0.58)' : 'rgba(146, 64, 14, 0.38)');
        pxRect(hCtx, cabX - 6, cabY - 8, 12, 2, isDark ? 'rgba(220, 38, 38, 0.55)' : 'rgba(239, 68, 68, 0.38)');
        pxRect(hCtx, cabX - 6, cabY - 9, 12, 1, 'rgba(255, 255, 255, 0.7)'); // snow on roof
        pxRect(hCtx, cabX + 2, cabY - 11, 2, 3, isDark ? 'rgba(100, 116, 139, 0.6)' : 'rgba(71, 85, 105, 0.45)'); // chimney
        pxRect(hCtx, cabX - 3, cabY - 4, 2, 2, 'rgba(253, 224, 71, 0.75)'); // left window
        pxRect(hCtx, cabX + 2, cabY - 4, 2, 2, 'rgba(253, 224, 71, 0.75)'); // right window
        pxRect(hCtx, cabX - 1, cabY - 3, 2, 3, 'rgba(92, 40, 10, 0.65)'); // door

      } else if (mode === 'spring') {
        // Detailed Hanami Sakura Blossom Festival Horizon (Mt. Fuji, Torii, Bridge, Wildflowers & Lush Sakura Trees)
        const baseRow = Math.floor(rows * 0.87);

        // 1. Soft Pastel Spring Sun & Halo
        const sunCx = Math.floor(cols * 0.28);
        const sunCy = Math.floor(rows * 0.30);
        for (let dy = -9; dy <= 9; dy++) {
          for (let dx = -9; dx <= 9; dx++) {
            const d = Math.sqrt(dx * dx + dy * dy);
            if (d <= 9) {
              hCtx.fillStyle = d <= 5
                ? (isDark ? 'rgba(254, 240, 138, 0.26)' : 'rgba(253, 224, 71, 0.34)')
                : (isDark ? 'rgba(251, 207, 232, 0.07)' : 'rgba(251, 207, 232, 0.14)');
              hCtx.fillRect((sunCx + dx) * PX, (sunCy + dy) * PX, PX, PX);
            }
          }
        }

        // 2. Distant Snow-capped Pixel Mt. Fuji
        const fujiCx = Math.floor(cols * 0.50);
        const fujiBaseY = baseRow - 2;
        const fujiH = 26;
        for (let dy = 0; dy < fujiH; dy++) {
          const halfW = Math.floor(4 + dy * 1.45);
          const rowY = fujiBaseY - fujiH + dy;
          const isSnow = dy < 9 + Math.round(Math.sin((dy * 0.9)) * 1.5);
          hCtx.fillStyle = isSnow
            ? (isDark ? 'rgba(241, 245, 249, 0.34)' : 'rgba(255, 255, 255, 0.62)')
            : (isDark ? 'rgba(129, 140, 248, 0.24)' : 'rgba(147, 197, 253, 0.34)');
          hCtx.fillRect((fujiCx - halfW) * PX, rowY * PX, halfW * 2 * PX, PX);
        }

        // 3. Far Misty Spring Hills
        for (let c = 0; c < cols; c++) {
          const farHill = Math.round(Math.sin(c * 0.035 + 1.2) * 4 + Math.cos(c * 0.018) * 3 + 8);
          const topR = baseRow - farHill;
          pxRect(hCtx, c, topR, 1, rows - topR, isDark ? 'rgba(16, 185, 129, 0.16)' : 'rgba(110, 231, 183, 0.28)');
        }

        // 4. Foreground Lush Green Hills + Tiny Pixel Wildflowers
        for (let c = 0; c < cols; c++) {
          const hill = Math.round(Math.sin(c * 0.055) * 3 + Math.cos(c * 0.025) * 2.2 + 4);
          const topR = baseRow - hill;
          pxRect(hCtx, c, topR, 1, rows - topR, isDark ? 'rgba(21, 128, 61, 0.28)' : 'rgba(74, 222, 128, 0.32)');
          pxRect(hCtx, c, topR, 1, 1, isDark ? 'rgba(74, 222, 128, 0.32)' : 'rgba(134, 239, 172, 0.55)');

          // Scattered pixel wildflowers & fallen petals on grass
          if (c % 5 === 0) {
            const flowerY = topR + 1 + (c % 3);
            const fColor = c % 15 === 0
              ? 'rgba(253, 224, 71, 0.65)'
              : (c % 10 === 0 ? 'rgba(255, 255, 255, 0.65)' : 'rgba(244, 114, 182, 0.65)');
            pxRect(hCtx, c, flowerY, 1, 1, fColor);
          }
        }

        // 5. Peaceful Hanami Stream / Pond with Pink Petal Reflections (center-right)
        const pondStart = Math.floor(cols * 0.38);
        const pondEnd = Math.floor(cols * 0.70);
        for (let r = baseRow + 2; r < rows; r++) {
          const span = (r - baseRow) * 2;
          pxRect(hCtx, pondStart - span, r, (pondEnd - pondStart) + span * 2, 1,
            isDark ? 'rgba(56, 189, 248, 0.18)' : 'rgba(125, 211, 252, 0.35)');
          if (r % 2 === 0) {
            pxRect(hCtx, pondStart + (r % 5) * 3, r, 4, 1, 'rgba(251, 207, 232, 0.45)');
          }
        }

        // 6. Cute Curved Red Wooden Garden Bridge over the Stream
        const brStart = Math.floor(cols * 0.46);
        const brW = 18;
        for (let i = 0; i < brW; i++) {
          const arch = Math.round(Math.sin((i / (brW - 1)) * Math.PI) * 3);
          const by = baseRow + 2 - arch;
          pxRect(hCtx, brStart + i, by, 1, 2, isDark ? 'rgba(185, 28, 28, 0.55)' : 'rgba(220, 38, 38, 0.45)');
          pxRect(hCtx, brStart + i, by - 2, 1, 1, isDark ? 'rgba(248, 113, 113, 0.48)' : 'rgba(239, 68, 68, 0.42)');
          if (i % 4 === 0) {
            pxRect(hCtx, brStart + i, by - 2, 1, 3, isDark ? 'rgba(253, 224, 71, 0.55)' : 'rgba(245, 158, 11, 0.55)');
          }
        }

        // 7. Detailed Pixel Torii Gate (right side)
        const tx = Math.floor(cols * 0.80);
        const ty = baseRow - 2;
        const toriiRed = isDark ? 'rgba(239, 68, 68, 0.55)' : 'rgba(220, 38, 38, 0.44)';
        const toriiDark = isDark ? 'rgba(127, 29, 29, 0.65)' : 'rgba(153, 27, 27, 0.48)';
        // Pillars + stone bases
        pxRect(hCtx, tx - 5, ty - 13, 2, 13, toriiRed);
        pxRect(hCtx, tx + 4, ty - 13, 2, 13, toriiRed);
        pxRect(hCtx, tx - 6, ty - 2, 4, 2, isDark ? 'rgba(100, 116, 139, 0.5)' : 'rgba(71, 85, 105, 0.4)');
        pxRect(hCtx, tx + 3, ty - 2, 4, 2, isDark ? 'rgba(100, 116, 139, 0.5)' : 'rgba(71, 85, 105, 0.4)');
        // Curved double top beams
        pxRect(hCtx, tx - 9, ty - 16, 19, 1, toriiDark);
        pxRect(hCtx, tx - 8, ty - 15, 17, 2, toriiRed);
        pxRect(hCtx, tx - 7, ty - 11, 15, 1, toriiRed);
        pxRect(hCtx, tx, ty - 13, 1, 2, 'rgba(250, 204, 21, 0.65)'); // plaque

        // 8. Lush Multi-shaded Pixel Sakura Trees
        const drawSakuraTree = (gx, baseGy, scale) => {
          const trunk = isDark ? 'rgba(120, 53, 15, 0.58)' : 'rgba(120, 53, 15, 0.42)';
          const pDeep = isDark ? 'rgba(219, 39, 119, 0.45)' : 'rgba(236, 72, 153, 0.38)';
          const pMid = isDark ? 'rgba(244, 114, 182, 0.52)' : 'rgba(244, 114, 182, 0.48)';
          const pLight = isDark ? 'rgba(251, 207, 232, 0.55)' : 'rgba(252, 231, 243, 0.68)';

          // Curved trunk + branches
          pxRect(hCtx, gx, baseGy - 10 * scale, 2, 10 * scale, trunk);
          pxRect(hCtx, gx - 3 * scale, baseGy - 11 * scale, 3 * scale, 1, trunk);
          pxRect(hCtx, gx + 2, baseGy - 12 * scale, 3 * scale, 1, trunk);

          // Layered fluffy blossom canopy
          pxRect(hCtx, gx - 7 * scale, baseGy - 16 * scale, 16 * scale, 7 * scale, pDeep);
          pxRect(hCtx, gx - 8 * scale, baseGy - 15 * scale, 18 * scale, 5 * scale, pMid);
          pxRect(hCtx, gx - 5 * scale, baseGy - 19 * scale, 12 * scale, 6 * scale, pMid);
          pxRect(hCtx, gx - 4 * scale, baseGy - 20 * scale, 9 * scale, 4 * scale, pLight);
          pxRect(hCtx, gx - 7 * scale, baseGy - 14 * scale, 5 * scale, 3 * scale, pLight);
          pxRect(hCtx, gx + 4 * scale, baseGy - 15 * scale, 5 * scale, 3 * scale, pLight);
        };

        drawSakuraTree(Math.floor(cols * 0.11), baseRow - 2, 1);
        drawSakuraTree(Math.floor(cols * 0.22), baseRow - 1, 1);
        drawSakuraTree(Math.floor(cols * 0.91), baseRow - 2, 1);
      }

      cachedDark = isDark;
    };

    const createParticle = (w, h, randomPos) => {
      const depth = 0.35 + Math.random() * 0.85;

      if (mode === 'rain') {
        return {
          x: Math.random() * (w + 120) - 60,
          y: randomPos ? Math.random() * h : -20 - Math.random() * 120,
          len: 12 + depth * 18,
          speed: 7 + depth * 9,
          vx: -1.4 * depth,
          alpha: 0.14 + depth * 0.22,
          width: 0.8 + depth * 0.75
        };
      }

      if (mode === 'snow') {
        return {
          x: Math.random() * w,
          y: randomPos ? Math.random() * h : -20 - Math.random() * 80,
          size: 7 + depth * 11,
          vy: 0.75 + depth * 1.15,
          vx: (Math.random() - 0.5) * 0.4,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.02,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.012 + Math.random() * 0.015,
          alpha: 0.42 + depth * 0.35
        };
      }

      if (mode === 'desert') {
        return {
          x: randomPos ? Math.random() * w : -20 - Math.random() * 100,
          y: Math.random() * h,
          r: 1 + depth * 2.2,
          vx: 3.5 + depth * 6.5,
          vy: (Math.random() - 0.3) * 0.8,
          wavePhase: Math.random() * Math.PI * 2,
          alpha: 0.2 + depth * 0.35,
          isDustStreak: Math.random() < 0.22,
          streakLen: 18 + Math.random() * 35
        };
      }

      // spring
      const isLeaf = Math.random() < 0.22;
      return {
        x: Math.random() * (w + 100) - 50,
        y: randomPos ? Math.random() * h : -20 - Math.random() * 100,
        size: 5 + depth * 6,
        vy: 1.0 + depth * 1.4,
        vx: 0.5 + Math.random() * 1.0,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.05,
        swayPhase: Math.random() * Math.PI * 2,
        alpha: 0.5 + depth * 0.4,
        isLeaf,
        color: isLeaf
          ? 'rgba(74, 222, 128, 0.78)'
          : (Math.random() < 0.5 ? 'rgba(244, 114, 182, 0.82)' : 'rgba(251, 207, 232, 0.9)')
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      let count = 90;
      if (mode === 'rain') count = Math.min(140, Math.max(60, Math.floor((w * h) / 13000)));
      else if (mode === 'snow') count = Math.min(48, Math.max(22, Math.floor((w * h) / 36000)));
      else if (mode === 'desert') count = Math.min(100, Math.max(45, Math.floor((w * h) / 18000)));
      else if (mode === 'spring') count = Math.min(75, Math.max(35, Math.floor((w * h) / 22000)));

      particles = Array.from({ length: count }, () => createParticle(w, h, true));
      splashes = [];
      renderHorizon(w, h, document.documentElement.classList.contains('dark'));

      // Initialize animated festival items per mode
      festivalItems = [];
      tumbleweeds = [];

      if (mode === 'desert') {
        tumbleweeds = [
          { x: w * 0.2, groundY: h * 0.91, size: 74, vx: 1.9, angle: 0, bouncePhase: 0, alpha: 0.78 },
          { x: w * 0.75, groundY: h * 0.86, size: 52, vx: -1.45, angle: 1.5, bouncePhase: 2.1, alpha: 0.62 },
          { x: w * 0.5, groundY: h * 0.95, size: 88, vx: 2.35, angle: 3.1, bouncePhase: 4.0, alpha: 0.85 }
        ];
        // Desert Hot-Air Balloons drifting slowly
        festivalItems = [
          { type: 'balloon', x: w * 0.28, y: h * 0.42, vx: 0.22, phase: 0, color: '#EC4899', stripe: '#FDE047' },
          { type: 'balloon', x: w * 0.62, y: h * 0.34, vx: 0.16, phase: 2.2, color: '#38BDF8', stripe: '#FFFFFF' }
        ];
      } else if (mode === 'rain') {
        // Floating Loy Krathongs on the river + rising Yi Peng lanterns
        festivalItems = [
          { type: 'krathong', x: w * 0.25, y: h * 0.91, vx: 0.32, phase: 0 },
          { type: 'krathong', x: w * 0.58, y: h * 0.93, vx: 0.25, phase: 1.8 },
          { type: 'krathong', x: w * 0.84, y: h * 0.90, vx: 0.28, phase: 3.5 },
          { type: 'lantern', x: w * 0.18, y: h * 0.68, vy: -0.35, vx: 0.12, phase: 0.4 },
          { type: 'lantern', x: w * 0.48, y: h * 0.52, vy: -0.28, vx: -0.08, phase: 1.9 },
          { type: 'lantern', x: w * 0.74, y: h * 0.60, vy: -0.32, vx: 0.1, phase: 3.1 }
        ];
      } else if (mode === 'snow') {
        // Twinkling Christmas tree light positions + gliding Santa sleigh
        festivalItems = [
          { type: 'sleigh', x: -80, y: h * 0.22, vx: 0.75, phase: 0 }
        ];
      } else if (mode === 'spring') {
        // Warm glowing Hanami festival paper lanterns swaying gently
        festivalItems = [
          { type: 'hanami-lantern', x: w * 0.11, y: h * 0.73, phase: 0 },
          { type: 'hanami-lantern', x: w * 0.26, y: h * 0.75, phase: 1.5 },
          { type: 'hanami-lantern', x: w * 0.80, y: h * 0.72, phase: 2.7 },
          { type: 'hanami-lantern', x: w * 0.94, y: h * 0.74, phase: 4.1 }
        ];
      }
    };

    const drawFestivalItems = (w, h, isDark) => {
      for (let i = 0; i < festivalItems.length; i++) {
        const it = festivalItems[i];
        if (it.type === 'krathong') {
          const bob = Math.sin(tick * 0.04 + it.phase) * 2;
          const x = Math.round(it.x / PX) * PX;
          const y = Math.round((it.y + bob) / PX) * PX;
          // Organic flickering candle intensity (bright <-> dim)
          const flicker = 0.5 + 0.35 * Math.sin(tick * 0.16 + it.phase * 3.1) + 0.15 * Math.sin(tick * 0.41 + it.phase);
          const glowAlpha = Math.max(0.18, Math.min(0.95, flicker));

          // Warm flickering halo around candle
          ctx.fillStyle = `rgba(251, 191, 36, ${(glowAlpha * 0.22).toFixed(2)})`;
          ctx.fillRect(x - PX * 2, y - PX * 6, PX * 5, PX * 5);

          // Banana-leaf Krathong base (2 tiers of green)
          ctx.fillStyle = 'rgba(21, 128, 61, 0.85)';
          ctx.fillRect(x - PX * 4, y, PX * 9, PX);
          ctx.fillStyle = 'rgba(34, 197, 94, 0.85)';
          ctx.fillRect(x - PX * 3, y - PX, PX * 7, PX);

          // Layered Lotus Petals (pink & soft highlight)
          ctx.fillStyle = 'rgba(236, 72, 153, 0.88)';
          ctx.fillRect(x - PX * 3, y - PX * 2, PX * 7, PX);
          ctx.fillStyle = 'rgba(249, 168, 212, 0.92)';
          ctx.fillRect(x - PX * 2, y - PX * 3, PX * 5, PX);

          // White Candle + Flickering Flame
          ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
          ctx.fillRect(x, y - PX * 4, PX, PX);
          ctx.fillStyle = glowAlpha > 0.62
            ? `rgba(254, 240, 138, ${glowAlpha.toFixed(2)})`
            : `rgba(251, 146, 60, ${glowAlpha.toFixed(2)})`;
          ctx.fillRect(x, y - PX * 5, PX, PX);
          if (glowAlpha > 0.72) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.fillRect(x, y - PX * 6, PX, PX);
          }

          // Shimmering water reflection beneath Krathong
          ctx.fillStyle = `rgba(253, 224, 71, ${(glowAlpha * 0.25).toFixed(2)})`;
          ctx.fillRect(x - PX, y + PX * 2, PX * 3, PX);

          it.x += it.vx;
          if (it.x > w + 50) it.x = -50;
        } else if (it.type === 'lantern') {
          const sway = Math.sin(tick * 0.03 + it.phase) * 0.25;
          const x = Math.round(it.x / PX) * PX;
          const y = Math.round(it.y / PX) * PX;
          ctx.fillStyle = isDark ? 'rgba(251, 146, 60, 0.55)' : 'rgba(249, 115, 22, 0.45)';
          ctx.fillRect(x - PX, y - PX * 2, PX * 3, PX * 3);
          ctx.fillStyle = 'rgba(254, 240, 138, 0.75)';
          ctx.fillRect(x, y, PX, PX);
          it.x += it.vx + sway;
          it.y += it.vy;
          if (it.y < -30) {
            it.y = h * 0.82;
            it.x = Math.random() * w;
          }
        } else if (it.type === 'balloon') {
          const bob = Math.sin(tick * 0.02 + it.phase) * 4;
          const x = Math.round(it.x / PX) * PX;
          const y = Math.round((it.y + bob) / PX) * PX;
          ctx.save();
          ctx.globalAlpha = isDark ? 0.55 : 0.48;
          ctx.fillStyle = it.color;
          ctx.fillRect(x - PX * 2, y - PX * 4, PX * 5, PX * 4);
          ctx.fillStyle = it.stripe;
          ctx.fillRect(x - PX, y - PX * 3, PX * 3, PX * 2);
          ctx.fillStyle = '#92400E';
          ctx.fillRect(x, y + PX, PX, PX);
          ctx.restore();
          it.x += it.vx;
          if (it.x > w + 40) it.x = -40;
        } else if (it.type === 'sleigh') {
          const bob = Math.sin(tick * 0.04) * 3;
          const x = Math.round(it.x / PX) * PX;
          const y = Math.round((it.y + bob) / PX) * PX;
          ctx.save();
          ctx.globalAlpha = isDark ? 0.5 : 0.32;
          ctx.fillStyle = '#DC2626';
          ctx.fillRect(x, y, PX * 4, PX * 2); // sleigh
          ctx.fillStyle = '#FACC15';
          ctx.fillRect(x - PX, y + PX * 2, PX * 6, PX); // runners
          ctx.fillStyle = '#92400E';
          ctx.fillRect(x + PX * 6, y + PX, PX * 2, PX); // reindeer
          ctx.fillStyle = '#EF4444';
          ctx.fillRect(x + PX * 8, y + PX, PX, PX); // rudolph nose
          ctx.restore();
          it.x += it.vx;
          if (it.x > w + 120) it.x = -120;
        } else if (it.type === 'hanami-lantern') {
          const sway = Math.sin(tick * 0.03 + it.phase) * 2;
          const x = Math.round((it.x + sway) / PX) * PX;
          const y = Math.round(it.y / PX) * PX;
          ctx.fillStyle = isDark ? 'rgba(244, 114, 182, 0.65)' : 'rgba(236, 72, 153, 0.52)';
          ctx.fillRect(x - PX, y, PX * 3, PX * 4);
          ctx.fillStyle = 'rgba(254, 240, 138, 0.75)';
          ctx.fillRect(x, y + PX, PX, PX * 2);
        }
      }
    };

    const draw = () => {
      if (document.hidden) {
        animId = requestAnimationFrame(draw);
        return;
      }

      tick++;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const isDark = document.documentElement.classList.contains('dark');
      if (cachedDark !== isDark) {
        renderHorizon(w, h, isDark);
      }

      ctx.clearRect(0, 0, w, h);

      // Stamp cached festival pixel-art horizon in background
      ctx.drawImage(horizonCanvas, 0, 0, w, h);
      drawFestivalItems(w, h, isDark);

      if (mode === 'rain') {
        ctx.lineCap = 'round';
        for (let i = 0; i < particles.length; i++) {
          const d = particles[i];
          ctx.strokeStyle = isDark
            ? `rgba(125, 211, 252, ${d.alpha})`
            : `rgba(14, 165, 233, ${d.alpha * 1.1})`;
          ctx.lineWidth = d.width;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x + d.vx * 1.6, d.y + d.len);
          ctx.stroke();

          d.x += d.vx;
          d.y += d.speed;
          if (d.y > h) {
            if (Math.random() < 0.35 && splashes.length < 40) {
              splashes.push({ x: d.x, y: h - 2, r: 1, maxR: 6 + Math.random() * 6, alpha: 0.35 });
            }
            particles[i] = createParticle(w, h, false);
          }
        }
        for (let i = splashes.length - 1; i >= 0; i--) {
          const s = splashes[i];
          ctx.strokeStyle = isDark ? `rgba(186, 230, 253, ${s.alpha})` : `rgba(56, 189, 248, ${s.alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.ellipse(s.x, s.y, s.r, s.r * 0.35, 0, 0, Math.PI * 2);
          ctx.stroke();
          s.r += 0.45;
          s.alpha *= 0.88;
          if (s.r >= s.maxR || s.alpha < 0.02) splashes.splice(i, 1);
        }
      } else if (mode === 'snow') {
        const sprite = isDark ? snowSpriteDark : snowSpriteLight;
        for (let i = 0; i < particles.length; i++) {
          const f = particles[i];
          const sway = Math.sin(tick * f.swaySpeed + f.swayPhase) * 0.75;
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.angle);
          ctx.globalAlpha = f.alpha;
          ctx.drawImage(sprite, -f.size / 2, -f.size / 2, f.size, f.size);
          ctx.restore();

          f.x += f.vx + sway;
          f.y += f.vy;
          f.angle += f.spin;
          if (f.y > h + 25) particles[i] = createParticle(w, h, false);
          if (f.x > w + 25) f.x = -25;
          if (f.x < -25) f.x = w + 25;
        }
      } else if (mode === 'desert') {
        for (let i = 0; i < particles.length; i++) {
          const s = particles[i];
          const wave = Math.sin(tick * 0.04 + s.wavePhase) * 0.6;
          if (s.isDustStreak) {
            ctx.strokeStyle = isDark
              ? `rgba(251, 191, 36, ${s.alpha * 0.55})`
              : `rgba(217, 119, 6, ${s.alpha * 0.5})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(s.x + s.streakLen, s.y + wave * 3);
            ctx.stroke();
          } else {
            ctx.fillStyle = isDark
              ? `rgba(253, 224, 71, ${s.alpha})`
              : `rgba(217, 119, 6, ${s.alpha})`;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
          }

          s.x += s.vx;
          s.y += s.vy + wave;
          if (s.x > w + 50) particles[i] = createParticle(w, h, false);
          if (s.y > h) s.y = 0;
          if (s.y < 0) s.y = h;
        }

        if (tumbleweedSprite) {
          for (let i = 0; i < tumbleweeds.length; i++) {
            const tw = tumbleweeds[i];
            const bounce = Math.abs(Math.sin(tick * 0.055 + tw.bouncePhase)) * (tw.size * 0.22);
            const drawY = tw.groundY - tw.size * 0.5 - bounce;

            ctx.save();
            ctx.fillStyle = isDark ? 'rgba(0, 0, 0, 0.28)' : 'rgba(120, 53, 15, 0.16)';
            const shadowScale = Math.max(0.55, 1 - bounce / 45);
            ctx.beginPath();
            ctx.ellipse(tw.x, tw.groundY + 2, tw.size * 0.42 * shadowScale, tw.size * 0.1 * shadowScale, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            ctx.save();
            ctx.translate(tw.x, drawY);
            ctx.rotate(tw.angle);
            ctx.globalAlpha = tw.alpha;
            ctx.drawImage(tumbleweedSprite, -tw.size / 2, -tw.size / 2, tw.size, tw.size);
            ctx.restore();

            tw.x += tw.vx;
            tw.angle += tw.vx / (tw.size * 0.45);
            if (tw.vx > 0 && tw.x > w + tw.size) tw.x = -tw.size;
            if (tw.vx < 0 && tw.x < -tw.size) tw.x = w + tw.size;
          }
        }
      } else if (mode === 'spring') {
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const sway = Math.sin(tick * 0.025 + p.swayPhase) * 0.9;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          if (p.isLeaf) {
            ctx.ellipse(0, 0, p.size * 0.85, p.size * 0.35, 0, 0, Math.PI * 2);
          } else {
            ctx.moveTo(0, -p.size * 0.6);
            ctx.bezierCurveTo(p.size * 0.6, -p.size * 0.5, p.size * 0.6, p.size * 0.4, 0, p.size * 0.6);
            ctx.bezierCurveTo(-p.size * 0.6, p.size * 0.4, -p.size * 0.6, -p.size * 0.5, 0, -p.size * 0.6);
          }
          ctx.fill();
          ctx.restore();

          p.x += p.vx + sway;
          p.y += p.vy;
          p.angle += p.spin;
          if (p.y > h + 20 || p.x > w + 40) {
            particles[i] = createParticle(w, h, false);
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    animId = requestAnimationFrame(draw);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [mode]);

  if (!mode || mode === 'off') return null;

  return React.createElement('canvas', {
    ref: canvasRef,
    'aria-hidden': 'true',
    className: 'fixed inset-0 pointer-events-none z-[5]'
  });
}

if (typeof window !== 'undefined') {
  window.WeatherEffect = WeatherEffect;
}
