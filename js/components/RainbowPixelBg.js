// ==========================================
// RainbowPixelBg Component
// Ultra-fine Interactive Rainbow Pixel Grid Background (1/4 size, 60fps optimized)
// ==========================================

function RainbowPixelBg() {
  const canvasRef = React.useRef(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const CELL = 7; // ~1/4 of original 26px cell size
    const GAP = 1;
    const PIXEL_SIZE = CELL - GAP;
    let cols = 0;
    let rows = 0;
    let grid = [];
    let activeIndices = new Set();
    let animId = null;
    let hueBase = 0;

    // Offscreen static grid cache so we never redraw thousands of idle pixels every frame
    const baseGridCanvas = document.createElement('canvas');
    const baseCtx = baseGridCanvas.getContext('2d');
    let cachedDarkMode = null;

    const renderBaseGrid = (isDark) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      baseGridCanvas.width = w * dpr;
      baseGridCanvas.height = h * dpr;
      if (!baseCtx) return;
      baseCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      baseCtx.clearRect(0, 0, w, h);
      baseCtx.fillStyle = isDark
        ? 'rgba(148, 163, 184, 0.045)'
        : 'rgba(236, 72, 153, 0.035)';

      for (let r = 0; r < rows; r++) {
        const y = r * CELL;
        for (let c = 0; c < cols; c++) {
          baseCtx.fillRect(c * CELL, y, PIXEL_SIZE, PIXEL_SIZE);
        }
      }
      cachedDarkMode = isDark;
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

      cols = Math.ceil(w / CELL) + 1;
      rows = Math.ceil(h / CELL) + 1;
      grid = new Array(cols * rows).fill(null).map(() => ({
        alpha: 0,
        hue: Math.random() * 360
      }));
      activeIndices.clear();
      renderBaseGrid(document.documentElement.classList.contains('dark'));
    };

    const activateAt = (clientX, clientY) => {
      const cx = Math.floor(clientX / CELL);
      const cy = Math.floor(clientY / CELL);
      const radius = 5;

      for (let dy = -radius; dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
          const nx = cx + dx;
          const ny = cy + dy;
          if (nx < 0 || nx >= cols || ny < 0 || ny >= rows) continue;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > radius + 0.3) continue;

          const idx = ny * cols + nx;
          const cell = grid[idx];
          if (!cell) continue;
          const boost = Math.max(0.2, 1 - dist / (radius + 0.8));
          cell.alpha = Math.min(1, Math.max(cell.alpha, boost));
          cell.hue = (hueBase + (nx * 9) + (ny * 9)) % 360;
          activeIndices.add(idx);
        }
      }
    };

    const onMouseMove = (e) => {
      activateAt(e.clientX, e.clientY);
    };

    const onTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        activateAt(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    let lastAmbient = 0;
    const draw = (now) => {
      if (document.hidden) {
        animId = requestAnimationFrame(draw);
        return;
      }

      const w = window.innerWidth;
      const h = window.innerHeight;
      const isDark = document.documentElement.classList.contains('dark');
      if (cachedDarkMode !== isDark) {
        renderBaseGrid(isDark);
      }

      hueBase = (hueBase + 1.0) % 360;

      // Subtle ambient shimmer proportional to finer grid
      if (now - lastAmbient > 90 && grid.length > 0) {
        lastAmbient = now;
        for (let i = 0; i < 6; i++) {
          const rIdx = Math.floor(Math.random() * grid.length);
          if (grid[rIdx].alpha < 0.15) {
            grid[rIdx].alpha = 0.28;
            grid[rIdx].hue = (hueBase + Math.random() * 160) % 360;
            activeIndices.add(rIdx);
          }
        }
      }

      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(baseGridCanvas, 0, 0, w, h);

      const maxOpacity = isDark ? 0.56 : 0.48;
      const lightness = isDark ? 62 : 66;

      activeIndices.forEach((idx) => {
        const cell = grid[idx];
        if (!cell || cell.alpha <= 0.01) {
          if (cell) cell.alpha = 0;
          activeIndices.delete(idx);
          return;
        }
        const c = idx % cols;
        const r = Math.floor(idx / cols);
        ctx.fillStyle = `hsla(${cell.hue}, 92%, ${lightness}%, ${(cell.alpha * maxOpacity).toFixed(3)})`;
        ctx.fillRect(c * CELL, r * CELL, PIXEL_SIZE, PIXEL_SIZE);
        cell.alpha *= 0.92;
      });

      animId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    animId = requestAnimationFrame(draw);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  return React.createElement('canvas', {
    ref: canvasRef,
    'aria-hidden': 'true',
    className: 'fixed inset-0 pointer-events-none z-0'
  });
}

if (typeof window !== 'undefined') {
  window.RainbowPixelBg = RainbowPixelBg;
}
