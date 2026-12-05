// ==========================================
// LessonDiagrams Component
// Crisp, theme-aware Inline SVG Educational Diagrams
// Strictly scoped by lesson.subject + lesson.title to prevent cross-subject mismatches
// ==========================================

(function () {
  function svgBox(title, subtitle, viewBox, children) {
    return React.createElement('div', {
      className: 'my-4 p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700'
    }, [
      React.createElement('div', { key: 'hdr', className: 'flex items-center justify-between gap-2 mb-3' }, [
        React.createElement('div', null, [
          React.createElement('div', { className: 'font-heading font-bold text-sm text-slate-900 dark:text-white' }, `📊 แผนภาพประกอบ: ${title}`),
          subtitle && React.createElement('div', { className: 'text-xs text-slate-500 dark:text-slate-400' }, subtitle)
        ]),
        React.createElement('span', {
          className: 'text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 shrink-0'
        }, 'SVG Diagram')
      ]),
      React.createElement('div', { key: 'wrap', className: 'w-full overflow-x-auto flex justify-center' },
        React.createElement('svg', {
          viewBox: viewBox || '0 0 600 220',
          className: 'w-full max-w-[560px] h-auto text-slate-700 dark:text-slate-200',
          role: 'img',
          'aria-label': title
        }, children)
      )
    ]);
  }

  function txt(x, y, text, opts) {
    return React.createElement('text', Object.assign({
      x, y,
      fill: 'currentColor',
      fontSize: 12,
      fontFamily: 'system-ui, sans-serif',
      textAnchor: 'middle'
    }, opts || {}), text);
  }

  const diagrams = {
    // --- PHYSICS ---
    shm: () => svgBox('การเคลื่อนที่แบบฮาร์มอนิกอย่างง่าย (SHM)', 'v สูงสุดที่สมดุล | a และ F สูงสุดที่ปลายสุด (x = ±A)', '0 0 600 210', [
      React.createElement('line', { key: 'ax', x1: 60, y1: 120, x2: 540, y2: 120, stroke: 'currentColor', strokeWidth: 2, strokeDasharray: '5 4', opacity: 0.4 }),
      React.createElement('line', { key: 'eq', x1: 300, y1: 35, x2: 300, y2: 185, stroke: '#10b981', strokeWidth: 2 }),
      React.createElement('circle', { key: 'c1', cx: 110, cy: 120, r: 22, fill: '#f43f5e', fillOpacity: 0.2, stroke: '#f43f5e', strokeWidth: 2.5 }),
      React.createElement('circle', { key: 'c2', cx: 300, cy: 120, r: 22, fill: '#10b981', fillOpacity: 0.25, stroke: '#10b981', strokeWidth: 2.5 }),
      React.createElement('circle', { key: 'c3', cx: 490, cy: 120, r: 22, fill: '#f43f5e', fillOpacity: 0.2, stroke: '#f43f5e', strokeWidth: 2.5 }),
      txt(110, 82, 'x = -A (ปลายซ้าย)', { fill: '#f43f5e', fontWeight: 'bold' }),
      txt(110, 162, 'v = 0 | a, F ดึงกลับสูงสุด', { fontSize: 11 }),
      txt(300, 26, 'x = 0 (จุดสมดุล)', { fill: '#10b981', fontWeight: 'bold' }),
      txt(300, 200, 'v สูงสุด (ωA) | a = 0, F = 0', { fontSize: 11, fill: '#10b981' }),
      txt(490, 82, 'x = +A (ปลายขวา)', { fill: '#f43f5e', fontWeight: 'bold' }),
      txt(490, 162, 'v = 0 | a, F ดึงกลับสูงสุด', { fontSize: 11 })
    ]),

    wave: () => svgBox('องค์ประกอบของคลื่น (Wave Anatomy)', 'v = fλ | แอมพลิจูดบอกพลังงาน ความถี่กำหนดระดับเสียง/สี', '0 0 600 210', [
      React.createElement('line', { key: 'axis', x1: 40, y1: 110, x2: 560, y2: 110, stroke: 'currentColor', strokeWidth: 1.5, opacity: 0.4 }),
      React.createElement('path', {
        key: 'sin',
        d: 'M 50 110 Q 100 30, 150 110 T 250 110 T 350 110 T 450 110 T 550 110',
        fill: 'none', stroke: '#0ea5e9', strokeWidth: 3.5
      }),
      React.createElement('line', { key: 'amp', x1: 100, y1: 70, x2: 100, y2: 110, stroke: '#ec4899', strokeWidth: 2 }),
      React.createElement('line', { key: 'lam', x1: 100, y1: 50, x2: 300, y2: 50, stroke: '#10b981', strokeWidth: 2 }),
      React.createElement('circle', { key: 'p1', cx: 100, cy: 70, r: 4, fill: '#10b981' }),
      React.createElement('circle', { key: 'p2', cx: 300, cy: 70, r: 4, fill: '#10b981' }),
      txt(200, 42, 'ความยาวคลื่น (λ)', { fill: '#10b981', fontWeight: 'bold' }),
      txt(138, 95, 'A (แอมพลิจูด)', { fill: '#ec4899', fontSize: 11, fontWeight: 'bold' }),
      txt(200, 175, 'ท้องคลื่น (Trough)', { fontSize: 11 }),
      txt(400, 175, 'สันคลื่น (Crest) ↔ 1 คาบเวลา T', { fontSize: 11 })
    ]),

    fbd: () => svgBox('Free-Body Diagram บนพื้นเอียงมุม θ และกลศาสตร์', 'N = mg cosθ | แรงดึงลงตามแนวเอียง = mg sinθ', '0 0 600 220', [
      React.createElement('polygon', { key: 'ramp', points: '120,185 480,185 480,65', fill: '#64748b', fillOpacity: 0.15, stroke: '#64748b', strokeWidth: 2 }),
      React.createElement('rect', { key: 'box', x: 270, y: 88, width: 52, height: 34, rx: 4, transform: 'rotate(-18.4 296 105)', fill: '#0ea5e9', fillOpacity: 0.25, stroke: '#0ea5e9', strokeWidth: 2.5 }),
      React.createElement('line', { key: 'mg', x1: 296, y1: 105, x2: 296, y2: 175, stroke: '#f43f5e', strokeWidth: 2.5 }),
      React.createElement('line', { key: 'nvec', x1: 296, y1: 105, x2: 276, y2: 45, stroke: '#10b981', strokeWidth: 2.5 }),
      React.createElement('line', { key: 'fvec', x1: 296, y1: 105, x2: 356, y2: 85, stroke: '#f59e0b', strokeWidth: 2.5 }),
      txt(296, 195, 'mg (ดิ่งลงสู่ศูนย์กลางโลกเสมอ)', { fill: '#f43f5e', fontWeight: 'bold', fontSize: 11 }),
      txt(255, 36, 'N = mg cosθ', { fill: '#10b981', fontWeight: 'bold', fontSize: 11 }),
      txt(385, 78, 'แรงเสียดทาน f = μN', { fill: '#f59e0b', fontWeight: 'bold', fontSize: 11 }),
      txt(165, 176, 'θ', { fontWeight: 'bold', fontSize: 13 })
    ]),

    motionGraph: () => svgBox('กราฟการเคลื่อนที่แนวตรง (กราฟ v–t)', 'ความชัน (Slope) = ความเร่ง a | พื้นที่ใต้กราฟ = การกระจัด s', '0 0 600 200', [
      React.createElement('line', { key: 'vy', x1: 80, y1: 30, x2: 80, y2: 155, stroke: 'currentColor', strokeWidth: 2 }),
      React.createElement('line', { key: 'vx', x1: 80, y1: 155, x2: 330, y2: 155, stroke: 'currentColor', strokeWidth: 2 }),
      React.createElement('polygon', { key: 'area', points: '80,155 80,115 240,45 300,45 300,155', fill: '#0ea5e9', fillOpacity: 0.16 }),
      React.createElement('polyline', { key: 'line', points: '80,115 240,45 300,45', fill: 'none', stroke: '#0ea5e9', strokeWidth: 3 }),
      txt(66, 36, 'v', { fontWeight: 'bold' }),
      txt(342, 159, 't', { fontWeight: 'bold' }),
      txt(195, 125, 'พื้นที่ใต้กราฟ = s', { fontSize: 11, fill: '#0ea5e9', fontWeight: 'bold' }),
      txt(455, 65, '• ช่วงเฉียงขึ้น: a > 0 (เร่ง)', { textAnchor: 'start', fontSize: 11, fill: '#10b981', fontWeight: 'bold' }),
      txt(455, 95, '• ช่วงเส้นนอน: a = 0 (v คงที่)', { textAnchor: 'start', fontSize: 11, fill: '#0ea5e9', fontWeight: 'bold' }),
      txt(455, 125, '• 4 สูตรหลัก: v=u+at, s=ut+½at²', { textAnchor: 'start', fontSize: 11 })
    ]),

    circuit: () => svgBox('เปรียบเทียบวงจรอนุกรมและขนาน (V = IR)', 'อนุกรม: R รวม = R1 + R2 | ขนาน: 1/R รวม = 1/R1 + 1/R2', '0 0 600 210', [
      React.createElement('rect', { key: 'sbox', x: 35, y: 20, width: 245, height: 165, rx: 14, fill: 'none', stroke: '#0ea5e9', strokeWidth: 2 }),
      txt(157, 44, 'อนุกรม (Series): I เท่า, V แบ่ง', { fill: '#0ea5e9', fontWeight: 'bold' }),
      React.createElement('line', { key: 'sl', x1: 65, y1: 105, x2: 250, y2: 105, stroke: 'currentColor', strokeWidth: 2.5 }),
      React.createElement('rect', { key: 'r1', x: 95, y: 92, width: 48, height: 26, rx: 4, fill: '#f59e0b', fillOpacity: 0.25, stroke: '#f59e0b', strokeWidth: 2 }),
      React.createElement('rect', { key: 'r2', x: 175, y: 92, width: 48, height: 26, rx: 4, fill: '#f59e0b', fillOpacity: 0.25, stroke: '#f59e0b', strokeWidth: 2 }),
      txt(119, 109, 'R₁', { fontWeight: 'bold' }),
      txt(199, 109, 'R₂', { fontWeight: 'bold' }),
      txt(157, 155, 'I รวม = I₁ = I₂ | R รวมมากขึ้น', { fontSize: 11 }),
      React.createElement('rect', { key: 'pbox', x: 315, y: 20, width: 250, height: 165, rx: 14, fill: 'none', stroke: '#ec4899', strokeWidth: 2 }),
      txt(440, 44, 'ขนาน (Parallel): V เท่า, I แบ่ง', { fill: '#ec4899', fontWeight: 'bold' }),
      React.createElement('rect', { key: 'ploop', x: 380, y: 78, width: 120, height: 54, fill: 'none', stroke: 'currentColor', strokeWidth: 2.5 }),
      React.createElement('line', { key: 'pin', x1: 345, y1: 105, x2: 380, y2: 105, stroke: 'currentColor', strokeWidth: 2.5 }),
      React.createElement('line', { key: 'pout', x1: 500, y1: 105, x2: 535, y2: 105, stroke: 'currentColor', strokeWidth: 2.5 }),
      React.createElement('rect', { key: 'pr1', x: 416, y: 66, width: 48, height: 24, rx: 4, fill: '#10b981', fillOpacity: 0.25, stroke: '#10b981', strokeWidth: 2 }),
      React.createElement('rect', { key: 'pr2', x: 416, y: 120, width: 48, height: 24, rx: 4, fill: '#10b981', fillOpacity: 0.25, stroke: '#10b981', strokeWidth: 2 }),
      txt(440, 82, 'R₁', { fontWeight: 'bold' }),
      txt(440, 136, 'R₂', { fontWeight: 'bold' }),
      txt(440, 165, 'V รวม = V₁ = V₂ | R รวมน้อยลง', { fontSize: 11 })
    ]),

    // --- CHEMISTRY ---
    electrochem: () => svgBox('เซลล์กัลวานิก: e⁻ ไหลจาก Anode (−) → Cathode (+)', 'สะพานเกลือ (Salt Bridge) รักษาสมดุลไอออนให้วงจรครบ', '0 0 600 210', [
      React.createElement('rect', { key: 'b1', x: 80, y: 65, width: 140, height: 110, rx: 10, fill: '#0ea5e9', fillOpacity: 0.12, stroke: '#0ea5e9', strokeWidth: 2 }),
      React.createElement('rect', { key: 'b2', x: 380, y: 65, width: 140, height: 110, rx: 10, fill: '#10b981', fillOpacity: 0.12, stroke: '#10b981', strokeWidth: 2 }),
      React.createElement('path', { key: 'sb', d: 'M 190 100 L 190 50 L 410 50 L 410 100', fill: 'none', stroke: '#f59e0b', strokeWidth: 8, strokeLinecap: 'round', opacity: 0.65 }),
      React.createElement('line', { key: 'wire', x1: 125, y1: 75, x2: 475, y2: 75, stroke: '#ec4899', strokeWidth: 2.5 }),
      React.createElement('rect', { key: 'el1', x: 115, y: 75, width: 20, height: 75, fill: '#64748b' }),
      React.createElement('rect', { key: 'el2', x: 465, y: 75, width: 20, height: 75, fill: '#b45309' }),
      txt(300, 38, 'สะพานเกลือ (Salt Bridge)', { fill: '#d97706', fontWeight: 'bold', fontSize: 11 }),
      txt(300, 70, 'e⁻ ไหลจาก Anode ──▶ Cathode', { fill: '#ec4899', fontWeight: 'bold' }),
      txt(150, 195, 'Anode (−): จ่าย e⁻ (Oxidation)', { fill: '#0ea5e9', fontWeight: 'bold', fontSize: 11 }),
      txt(450, 195, 'Cathode (+): รับ e⁻ (Reduction)', { fill: '#10b981', fontWeight: 'bold', fontSize: 11 })
    ]),

    ph: () => svgBox('pH Scale (0 – 14) ที่ 25 °C', 'pH + pOH = 14 | [H⁺][OH⁻] = 10⁻¹⁴', '0 0 600 160', [
      React.createElement('defs', { key: 'defs' }, React.createElement('linearGradient', { id: 'phGrad', x1: '0%', y1: '0%', x2: '100%', y2: '0%' }, [
        React.createElement('stop', { key: 's1', offset: '0%', stopColor: '#ef4444' }),
        React.createElement('stop', { key: 's2', offset: '50%', stopColor: '#10b981' }),
        React.createElement('stop', { key: 's3', offset: '100%', stopColor: '#3b82f6' })
      ])),
      React.createElement('rect', { key: 'bar', x: 50, y: 55, width: 500, height: 28, rx: 14, fill: 'url(#phGrad)' }),
      txt(85, 42, 'กรดแก่ (pH 0–2)', { fill: '#ef4444', fontWeight: 'bold', fontSize: 11 }),
      txt(300, 42, 'กลาง (pH = 7)', { fill: '#10b981', fontWeight: 'bold', fontSize: 12 }),
      txt(515, 42, 'เบสแก่ (pH 12–14)', { fill: '#3b82f6', fontWeight: 'bold', fontSize: 11 }),
      txt(70, 112, 'น้ำส้มสายชู (~2.5)', { fontSize: 11 }),
      txt(300, 112, 'น้ำบริสุทธิ์ (7.0)', { fontSize: 11 }),
      txt(510, 112, 'สบู่/โซดาไฟ (~11–13)', { fontSize: 11 })
    ]),

    gas: () => svgBox('กราฟความสัมพันธ์สมบัติของแก๊ส (PV = nRT)', 'ต้องแปลงอุณหภูมิเป็นเคลวิน (K = °C + 273) เสมอก่อนคำนวณ!', '0 0 600 195', [
      React.createElement('rect', { key: 'g1', x: 35, y: 20, width: 245, height: 155, rx: 12, fill: '#0ea5e9', fillOpacity: 0.06, stroke: '#0ea5e9', strokeWidth: 1.5 }),
      React.createElement('line', { key: 'ax1y', x1: 70, y1: 42, x2: 70, y2: 145, stroke: 'currentColor', strokeWidth: 2 }),
      React.createElement('line', { key: 'ax1x', x1: 70, y1: 145, x2: 250, y2: 145, stroke: 'currentColor', strokeWidth: 2 }),
      React.createElement('path', { key: 'hyp', d: 'M 82 52 Q 105 125, 240 135', fill: 'none', stroke: '#0ea5e9', strokeWidth: 3 }),
      txt(56, 48, 'P', { fontWeight: 'bold' }),
      txt(255, 149, 'V', { fontWeight: 'bold' }),
      txt(160, 166, 'Boyle: P₁V₁ = P₂V₂ (T คงที่)', { fontSize: 11, fill: '#0ea5e9', fontWeight: 'bold' }),
      React.createElement('rect', { key: 'g2', x: 320, y: 20, width: 245, height: 155, rx: 12, fill: '#10b981', fillOpacity: 0.06, stroke: '#10b981', strokeWidth: 1.5 }),
      React.createElement('line', { key: 'ax2y', x1: 355, y1: 42, x2: 355, y2: 145, stroke: 'currentColor', strokeWidth: 2 }),
      React.createElement('line', { key: 'ax2x', x1: 355, y1: 145, x2: 535, y2: 145, stroke: 'currentColor', strokeWidth: 2 }),
      React.createElement('line', { key: 'chline', x1: 355, y1: 145, x2: 520, y2: 52, stroke: '#10b981', strokeWidth: 3 }),
      txt(341, 48, 'V', { fontWeight: 'bold' }),
      txt(542, 149, 'T(K)', { fontWeight: 'bold', fontSize: 11 }),
      txt(442, 166, 'Charles: V₁/T₁ = V₂/T₂ (P คงที่)', { fontSize: 11, fill: '#10b981', fontWeight: 'bold' })
    ]),

    reactionEa: () => svgBox('กราฟพลังงานปฏิกิริยาเคมีและตัวเร่งปฏิกิริยา (Ea)', 'ตัวเร่ง (Catalyst) ลดพลังงานก่อกัมมันต์ (Ea) แต่ไม่เปลี่ยน ΔH', '0 0 600 195', [
      React.createElement('line', { key: 'ry', x1: 70, y1: 28, x2: 70, y2: 165, stroke: 'currentColor', strokeWidth: 2 }),
      React.createElement('line', { key: 'rx', x1: 70, y1: 165, x2: 540, y2: 165, stroke: 'currentColor', strokeWidth: 2 }),
      React.createElement('path', { key: 'ea1', d: 'M 90 95 Q 240 10, 400 135 L 510 135', fill: 'none', stroke: '#ef4444', strokeWidth: 2.5 }),
      React.createElement('path', { key: 'ea2', d: 'M 90 95 Q 240 52, 400 135', fill: 'none', stroke: '#10b981', strokeWidth: 2.5, strokeDasharray: '5 4' }),
      txt(54, 42, 'E', { fontWeight: 'bold' }),
      txt(240, 26, 'ไม่มีตัวเร่ง (Ea สูง)', { fontSize: 11, fill: '#ef4444', fontWeight: 'bold' }),
      txt(240, 74, 'มีตัวเร่ง (Ea ลดลง → เกิดเร็ว)', { fontSize: 11, fill: '#10b981', fontWeight: 'bold' }),
      txt(115, 114, 'สารตั้งต้น', { fontSize: 11 }),
      txt(460, 152, 'ผลิตภัณฑ์ (ΔH คงเดิม)', { fontSize: 11 })
    ]),

    mole: () => svgBox('สะพานเชื่อมโมล (n = g/MW = N/6.02×10²³ = V_STP/22.4)', 'เมื่อเทียบสารต่างชนิดในสมการเคมี ต้องเทียบด้วยอัตราส่วนโมลหลังดุลสมการเท่านั้น', '0 0 600 185', [
      React.createElement('rect', { key: 'mc', x: 225, y: 65, width: 150, height: 55, rx: 14, fill: '#8b5cf6', fillOpacity: 0.2, stroke: '#8b5cf6', strokeWidth: 2.5 }),
      txt(300, 97, 'โมล (n)', { fontSize: 15, fontWeight: 'bold', fill: '#8b5cf6' }),
      React.createElement('rect', { key: 'm1', x: 25, y: 25, width: 145, height: 48, rx: 10, fill: '#0ea5e9', fillOpacity: 0.14, stroke: '#0ea5e9', strokeWidth: 2 }),
      txt(97, 53, 'มวล (g) ÷ MW', { fontSize: 11, fontWeight: 'bold' }),
      React.createElement('rect', { key: 'm2', x: 25, y: 115, width: 145, height: 48, rx: 10, fill: '#10b981', fillOpacity: 0.14, stroke: '#10b981', strokeWidth: 2 }),
      txt(97, 143, 'อนุภาค ÷ 6.02×10²³', { fontSize: 11, fontWeight: 'bold' }),
      React.createElement('rect', { key: 'm3', x: 430, y: 25, width: 145, height: 48, rx: 10, fill: '#f59e0b', fillOpacity: 0.14, stroke: '#f59e0b', strokeWidth: 2 }),
      txt(502, 53, 'แก๊ส STP (dm³) ÷ 22.4', { fontSize: 11, fontWeight: 'bold' }),
      React.createElement('rect', { key: 'm4', x: 430, y: 115, width: 145, height: 48, rx: 10, fill: '#ec4899', fillOpacity: 0.14, stroke: '#ec4899', strokeWidth: 2 }),
      txt(502, 143, 'สารละลาย: n = C·V(L)', { fontSize: 11, fontWeight: 'bold' }),
      React.createElement('line', { key: 'l1', x1: 170, y1: 50, x2: 225, y2: 85, stroke: 'currentColor', strokeWidth: 1.8, opacity: 0.5 }),
      React.createElement('line', { key: 'l2', x1: 170, y1: 138, x2: 225, y2: 102, stroke: 'currentColor', strokeWidth: 1.8, opacity: 0.5 }),
      React.createElement('line', { key: 'l3', x1: 375, y1: 85, x2: 430, y2: 50, stroke: 'currentColor', strokeWidth: 1.8, opacity: 0.5 }),
      React.createElement('line', { key: 'l4', x1: 375, y1: 102, x2: 430, y2: 138, stroke: 'currentColor', strokeWidth: 1.8, opacity: 0.5 })
    ]),

    bonding: () => svgBox('ชนิดของพันธะเคมีและสมบัติสำคัญ', 'จุดเดือด: โครงผลึกร่างตาข่าย > ไอออนิก ≈ โลหะ > โคเวเลนต์โมเลกุลเดี่ยว', '0 0 600 180', [
      React.createElement('rect', { key: 'i1', x: 25, y: 25, width: 170, height: 130, rx: 14, fill: '#8b5cf6', fillOpacity: 0.12, stroke: '#8b5cf6', strokeWidth: 2 }),
      txt(110, 52, 'พันธะไอออนิก', { fill: '#8b5cf6', fontWeight: 'bold' }),
      txt(110, 78, 'โลหะ (+) + อโลหะ (−)', { fontSize: 11 }),
      txt(110, 102, 'ถ่ายโอน e⁻ (ให้–รับ)', { fontSize: 11 }),
      txt(110, 128, 'ละลายน้ำนำไฟฟ้า • เปราะ', { fontSize: 10 }),
      React.createElement('rect', { key: 'i2', x: 215, y: 25, width: 170, height: 130, rx: 14, fill: '#0ea5e9', fillOpacity: 0.12, stroke: '#0ea5e9', strokeWidth: 2 }),
      txt(300, 52, 'พันธะโคเวเลนต์', { fill: '#0ea5e9', fontWeight: 'bold' }),
      txt(300, 78, 'อโลหะ + อโลหะ', { fontSize: 11 }),
      txt(300, 102, 'ใช้ e⁻ ร่วมกัน (1, 2, 3 คู่)', { fontSize: 11 }),
      txt(300, 128, 'จุดเดือดต่ำ (ยกเว้นร่างตาข่าย)', { fontSize: 10 }),
      React.createElement('rect', { key: 'i3', x: 405, y: 25, width: 170, height: 130, rx: 14, fill: '#f59e0b', fillOpacity: 0.12, stroke: '#f59e0b', strokeWidth: 2 }),
      txt(490, 52, 'พันธะโลหะ', { fill: '#d97706', fontWeight: 'bold' }),
      txt(490, 78, 'โลหะ + โลหะ', { fontSize: 11 }),
      txt(490, 102, 'ทะเลอิเล็กตรอนอิสระ', { fontSize: 11 }),
      txt(490, 128, 'นำไฟฟ้า/ความร้อนดี • ตีเป็นแผ่นได้', { fontSize: 10 })
    ]),

    // --- BIOLOGY ---
    mitosis: () => svgBox('Mitosis (2 เซลล์เหมือนเดิม) vs Meiosis (4 เซลล์โครโมโซมครึ่งหนึ่ง)', 'Mitosis รักษา 2n เพื่อเจริญเติบโต | Meiosis ลดเหลือ n เพื่อสร้างอสุจิ/ไข่', '0 0 600 200', [
      React.createElement('rect', { key: 'm1', x: 30, y: 20, width: 255, height: 160, rx: 14, fill: '#10b981', fillOpacity: 0.08, stroke: '#10b981', strokeWidth: 2 }),
      txt(157, 45, 'Mitosis (เซลล์ร่างกาย)', { fill: '#10b981', fontWeight: 'bold' }),
      React.createElement('circle', { key: 'mc0', cx: 80, cy: 105, r: 22, fill: '#10b981', fillOpacity: 0.25, stroke: '#10b981', strokeWidth: 2 }),
      txt(80, 109, '2n', { fontWeight: 'bold' }),
      txt(135, 109, '──▶', { fontWeight: 'bold' }),
      React.createElement('circle', { key: 'mc1', cx: 200, cy: 82, r: 17, fill: '#10b981', fillOpacity: 0.25, stroke: '#10b981', strokeWidth: 2 }),
      React.createElement('circle', { key: 'mc2', cx: 200, cy: 128, r: 17, fill: '#10b981', fillOpacity: 0.25, stroke: '#10b981', strokeWidth: 2 }),
      txt(200, 86, '2n', { fontSize: 11, fontWeight: 'bold' }),
      txt(200, 132, '2n', { fontSize: 11, fontWeight: 'bold' }),
      txt(157, 165, 'ได้ 2 เซลล์ พันธุกรรมเหมือนเดิม 100%', { fontSize: 11 }),
      React.createElement('rect', { key: 'm2', x: 315, y: 20, width: 255, height: 160, rx: 14, fill: '#8b5cf6', fillOpacity: 0.08, stroke: '#8b5cf6', strokeWidth: 2 }),
      txt(442, 45, 'Meiosis (เซลล์สืบพันธุ์)', { fill: '#8b5cf6', fontWeight: 'bold' }),
      React.createElement('circle', { key: 'nc0', cx: 365, cy: 105, r: 22, fill: '#8b5cf6', fillOpacity: 0.25, stroke: '#8b5cf6', strokeWidth: 2 }),
      txt(365, 109, '2n', { fontWeight: 'bold' }),
      txt(418, 109, '──▶', { fontWeight: 'bold' }),
      React.createElement('circle', { key: 'nc1', cx: 480, cy: 74, r: 13, fill: '#8b5cf6', fillOpacity: 0.25, stroke: '#8b5cf6', strokeWidth: 2 }),
      React.createElement('circle', { key: 'nc2', cx: 522, cy: 74, r: 13, fill: '#8b5cf6', fillOpacity: 0.25, stroke: '#8b5cf6', strokeWidth: 2 }),
      React.createElement('circle', { key: 'nc3', cx: 480, cy: 128, r: 13, fill: '#8b5cf6', fillOpacity: 0.25, stroke: '#8b5cf6', strokeWidth: 2 }),
      React.createElement('circle', { key: 'nc4', cx: 522, cy: 128, r: 13, fill: '#8b5cf6', fillOpacity: 0.25, stroke: '#8b5cf6', strokeWidth: 2 }),
      txt(480, 78, 'n', { fontSize: 11, fontWeight: 'bold' }),
      txt(522, 78, 'n', { fontSize: 11, fontWeight: 'bold' }),
      txt(480, 132, 'n', { fontSize: 11, fontWeight: 'bold' }),
      txt(522, 132, 'n', { fontSize: 11, fontWeight: 'bold' }),
      txt(442, 165, 'ได้ 4 เซลล์ ลดครึ่งเหลือ n + Crossing over', { fontSize: 11 })
    ]),

    photosynthesis: () => svgBox('2 ขั้นตอนหลักในคลอโรพลาสต์ (Chloroplast)', '6CO₂ + 6H₂O + แสง ──▶ C₆H₁₂O₆ + 6O₂', '0 0 600 190', [
      React.createElement('rect', { key: 'lr', x: 40, y: 30, width: 235, height: 130, rx: 16, fill: '#10b981', fillOpacity: 0.14, stroke: '#10b981', strokeWidth: 2 }),
      txt(157, 55, '1. Light Reaction (Thylakoid)', { fill: '#10b981', fontWeight: 'bold' }),
      txt(157, 82, 'รับ: แสง + H₂O (แตกตัว)', { fontSize: 11 }),
      txt(157, 105, 'ปล่อย: แก๊สออกซิเจน (O₂)', { fontSize: 11, fill: '#0ea5e9', fontWeight: 'bold' }),
      txt(157, 134, 'ส่งต่อ: ATP + NADPH', { fontSize: 11, fontWeight: 'bold' }),
      txt(300, 98, '──▶', { fontSize: 18, fontWeight: 'bold' }),
      React.createElement('rect', { key: 'cc', x: 325, y: 30, width: 235, height: 130, rx: 16, fill: '#f59e0b', fillOpacity: 0.14, stroke: '#f59e0b', strokeWidth: 2 }),
      txt(442, 55, '2. Calvin Cycle (Stroma)', { fill: '#d97706', fontWeight: 'bold' }),
      txt(442, 82, 'รับ: CO₂ + ATP + NADPH', { fontSize: 11 }),
      txt(442, 105, 'เอนไซม์หลัก: RuBisCO', { fontSize: 11 }),
      txt(442, 134, 'ได้: น้ำตาล (G3P → กลูโคส)', { fontSize: 11, fill: '#10b981', fontWeight: 'bold' })
    ]),

    circulation: () => svgBox('วงจรไหลเวียนเลือดคู่ (Double Circulation)', 'หลอดเลือด Artery นำเลือด "ออก" จากหัวใจ | Vein นำเลือด "เข้า" สู่หัวใจเสมอ', '0 0 600 190', [
      React.createElement('rect', { key: 'lung', x: 230, y: 18, width: 140, height: 42, rx: 12, fill: '#0ea5e9', fillOpacity: 0.16, stroke: '#0ea5e9', strokeWidth: 2 }),
      txt(300, 43, 'ปอด (แลกเปลี่ยน O₂/CO₂)', { fontSize: 11, fontWeight: 'bold', fill: '#0ea5e9' }),
      React.createElement('rect', { key: 'hr', x: 145, y: 78, width: 145, height: 50, rx: 10, fill: '#64748b', fillOpacity: 0.18, stroke: '#64748b', strokeWidth: 2 }),
      txt(217, 100, 'หัวใจซีกขวา (RA → RV)', { fontSize: 11, fontWeight: 'bold' }),
      txt(217, 117, 'เลือด O₂ ต่ำ (ส่งไปปอด)', { fontSize: 10 }),
      React.createElement('rect', { key: 'hl', x: 310, y: 78, width: 145, height: 50, rx: 10, fill: '#ef4444', fillOpacity: 0.18, stroke: '#ef4444', strokeWidth: 2 }),
      txt(382, 100, 'หัวใจซีกซ้าย (LA → LV)', { fontSize: 11, fontWeight: 'bold', fill: '#ef4444' }),
      txt(382, 117, 'เลือด O₂ สูง (ผนัง LV หนาสุด)', { fontSize: 10 }),
      React.createElement('rect', { key: 'body', x: 210, y: 145, width: 180, height: 34, rx: 10, fill: '#10b981', fillOpacity: 0.15, stroke: '#10b981', strokeWidth: 2 }),
      txt(300, 166, 'เซลล์ทั่วร่างกาย (ใช้ O₂ + สารอาหาร)', { fontSize: 11, fontWeight: 'bold', fill: '#10b981' })
    ]),

    nervous: () => svgBox('เส้นทางกระแสประสาทและกลไกตอบสนอง (Homeostasis / Reflex)', 'รีเฟล็กซ์ (Reflex) ประมวลผลที่ไขสันหลังทันที เพื่อความปลอดภัยสูงสุด', '0 0 600 165', [
      ...[
        ['1. สิ่งเร้า', 65, '#f43f5e'],
        ['2. รับความรู้สึก', 180, '#f59e0b'],
        ['3. ไขสันหลัง/สมอง', 300, '#8b5cf6'],
        ['4. สั่งการ', 420, '#0ea5e9'],
        ['5. กล้ามเนื้อ/ต่อม', 535, '#10b981']
      ].map(([label, cx, col], idx) => React.createElement('g', { key: label }, [
        idx < 4 && React.createElement('line', { x1: cx + 40, y1: 80, x2: cx + 75, y2: 80, stroke: 'currentColor', strokeWidth: 2, opacity: 0.5 }),
        React.createElement('rect', { x: cx - 48, y: 54, width: 96, height: 52, rx: 12, fill: col, fillOpacity: 0.18, stroke: col, strokeWidth: 2 }),
        txt(cx, 84, label, { fontSize: 11, fontWeight: 'bold' })
      ]))
    ]),

    ecology: () => svgBox('ปิรามิดพลังงาน (กฎ 10%) และกราฟประชากร (J-curve vs S-curve)', 'Logistic (S-curve) หยุดเติบโตเมื่อถึงขีดจำกัดความจุของสิ่งแวดล้อม (K)', '0 0 600 200', [
      React.createElement('polygon', { key: 'p3', points: '140,35 190,72 90,72', fill: '#ef4444', fillOpacity: 0.25, stroke: '#ef4444', strokeWidth: 2 }),
      React.createElement('polygon', { key: 'p2', points: '90,74 190,74 215,115 65,115', fill: '#f59e0b', fillOpacity: 0.25, stroke: '#f59e0b', strokeWidth: 2 }),
      React.createElement('polygon', { key: 'p1', points: '65,117 215,117 245,160 35,160', fill: '#10b981', fillOpacity: 0.25, stroke: '#10b981', strokeWidth: 2 }),
      txt(140, 62, 'ผู้บริโภคอันดับสูง (10)', { fontSize: 10, fontWeight: 'bold' }),
      txt(140, 99, 'ผู้บริโภคปฐมภูมิ (100)', { fontSize: 11, fontWeight: 'bold' }),
      txt(140, 143, 'ผู้ผลิต / พืช (1,000 kcal)', { fontSize: 11, fontWeight: 'bold' }),
      txt(140, 182, 'ส่งต่อพลังงาน ~10% ต่อขั้น', { fontSize: 11, fill: '#10b981', fontWeight: 'bold' }),
      React.createElement('line', { key: 'gy', x1: 330, y1: 35, x2: 330, y2: 158, stroke: 'currentColor', strokeWidth: 2 }),
      React.createElement('line', { key: 'gx', x1: 330, y1: 158, x2: 555, y2: 158, stroke: 'currentColor', strokeWidth: 2 }),
      React.createElement('line', { key: 'kline', x1: 330, y1: 58, x2: 550, y2: 58, stroke: '#ef4444', strokeWidth: 1.5, strokeDasharray: '5 4' }),
      React.createElement('path', { key: 'scurve', d: 'M 335 154 C 400 150, 420 62, 540 60', fill: 'none', stroke: '#0ea5e9', strokeWidth: 3 }),
      React.createElement('path', { key: 'jcurve', d: 'M 335 154 Q 425 148, 455 36', fill: 'none', stroke: '#ec4899', strokeWidth: 2.5, strokeDasharray: '4 3' }),
      txt(545, 50, 'K (Carrying Capacity)', { textAnchor: 'end', fontSize: 10, fill: '#ef4444', fontWeight: 'bold' }),
      txt(440, 182, 'S-curve (สมดุล K) vs J-curve (โตไม่จำกัด)', { fontSize: 11, fill: '#0ea5e9', fontWeight: 'bold' })
    ]),

    biomolecules: () => svgBox('สารชีวโมเลกุลพื้นฐานของสิ่งมีชีวิต (Monomer → Polymer)', 'จำง่ายๆ: น้ำตาลเดี่ยว / กรดไขมัน / กรดอะมิโน / นิวคลีโอไทด์', '0 0 600 175', [
      ...[
        ['คาร์โบไฮเดรต', 'Monomer: กลูโคส', 'พลังงานหลัก (4 kcal/g)', 25, '#10b981'],
        ['โปรตีน', 'Monomer: กรดอะมิโน', 'เอนไซม์/กล้ามเนื้อ (4 kcal/g)', 168, '#0ea5e9'],
        ['ลิพิด (ไขมัน)', 'กรดไขมัน + กลีเซอรอล', 'พลังงานสูง (9 kcal/g)', 311, '#f59e0b'],
        ['กรดนิวคลีอิก', 'Monomer: นิวคลีโอไทด์', 'DNA / RNA พันธุกรรม', 454, '#8b5cf6']
      ].map(([name, mono, role, x, col]) => React.createElement('g', { key: name }, [
        React.createElement('rect', { x, y: 25, width: 132, height: 125, rx: 14, fill: col, fillOpacity: 0.12, stroke: col, strokeWidth: 2 }),
        txt(x + 66, 54, name, { fill: col, fontWeight: 'bold', fontSize: 12 }),
        txt(x + 66, 86, mono, { fontSize: 10, fontWeight: 'bold' }),
        txt(x + 66, 118, role, { fontSize: 10 })
      ]))
    ]),

    // --- EARTH & SPACE ---
    wind: () => svgBox('ระบบลมซีกโลกเหนือ: Low (L) vs High (H)', 'L อากาศยกตัวเกิดเมฆฝน | H อากาศจมตัวท้องฟ้าแจ่มใส', '0 0 600 195', [
      React.createElement('circle', { key: 'lc', cx: 165, cy: 95, r: 58, fill: '#0ea5e9', fillOpacity: 0.14, stroke: '#0ea5e9', strokeWidth: 2.5, strokeDasharray: '6 4' }),
      txt(165, 103, 'L', { fontSize: 28, fontWeight: 'bold', fill: '#0ea5e9' }),
      txt(165, 176, 'ทวนเข็มนาฬิกา • พัดเข้า • อากาศยกตัว (เมฆ/ฝน)', { fontSize: 11, fill: '#0ea5e9', fontWeight: 'bold' }),
      React.createElement('circle', { key: 'hc', cx: 435, cy: 95, r: 58, fill: '#f59e0b', fillOpacity: 0.14, stroke: '#f59e0b', strokeWidth: 2.5 }),
      txt(435, 103, 'H', { fontSize: 28, fontWeight: 'bold', fill: '#f59e0b' }),
      txt(435, 176, 'ตามเข็มนาฬิกา • พัดออก • อากาศจมตัว (ฟ้าใส)', { fontSize: 11, fill: '#d97706', fontWeight: 'bold' })
    ]),

    earthLayers: () => svgBox('ชั้นโครงสร้างโลกตามความลึก', 'คลื่น S-wave ผ่านแก่นโลกชั้นนอกไม่ได้ → ยืนยันว่าเป็นของเหลว', '0 0 600 210', [
      React.createElement('circle', { key: 'e1', cx: 190, cy: 105, r: 85, fill: '#0ea5e9', fillOpacity: 0.16, stroke: '#0ea5e9', strokeWidth: 2.5 }),
      React.createElement('circle', { key: 'e2', cx: 190, cy: 105, r: 68, fill: '#f97316', fillOpacity: 0.25, stroke: '#f97316', strokeWidth: 2 }),
      React.createElement('circle', { key: 'e3', cx: 190, cy: 105, r: 38, fill: '#facc15', fillOpacity: 0.4, stroke: '#eab308', strokeWidth: 2 }),
      React.createElement('circle', { key: 'e4', cx: 190, cy: 105, r: 18, fill: '#ef4444', fillOpacity: 0.75, stroke: '#dc2626', strokeWidth: 2 }),
      txt(300, 50, '1. เปลือกโลก (Crust) — ของแข็ง (Si, Al)', { textAnchor: 'start', fontSize: 11, fill: '#0ea5e9', fontWeight: 'bold' }),
      txt(300, 82, '2. เนื้อโลก (Mantle) — พลาสติก/แข็ง (Mg, Fe)', { textAnchor: 'start', fontSize: 11, fill: '#f97316', fontWeight: 'bold' }),
      txt(300, 114, '3. แก่นโลกชั้นนอก — ของเหลว (Fe, Ni) สนามแม่เหล็ก', { textAnchor: 'start', fontSize: 11, fill: '#ca8a04', fontWeight: 'bold' }),
      txt(300, 146, '4. แก่นโลกชั้นใน — ของแข็ง (ความดันสูงจัด)', { textAnchor: 'start', fontSize: 11, fill: '#ef4444', fontWeight: 'bold' }),
      txt(300, 178, '• ธรณีภาค (Lithosphere) = เปลือกโลก + เนื้อโลกบนสุด', { textAnchor: 'start', fontSize: 11 })
    ]),

    stars: () => svgBox('สเปกตรัมสีและอุณหภูมิผิวดาวฤกษ์ (O → M)', 'สีน้ำเงิน-ขาว ร้อนที่สุด (~30,000 K) | สีแดง เย็นที่สุด (~3,000 K)', '0 0 600 175', [
      React.createElement('line', { key: 'hr', x1: 60, y1: 75, x2: 540, y2: 75, stroke: 'currentColor', strokeWidth: 2, opacity: 0.3 }),
      ...[
        ['O', 85, '#3b82f6', '30,000K+'],
        ['B', 155, '#60a5fa', '20,000K'],
        ['A', 225, '#e2e8f0', '9,500K'],
        ['F', 295, '#fef08a', '7,000K'],
        ['G', 365, '#facc15', '5,800K (ดวงอาทิตย์)'],
        ['K', 435, '#fb923c', '4,500K'],
        ['M', 505, '#ef4444', '3,000K']
      ].map(([sp, cx, col, temp], i) => React.createElement('g', { key: sp }, [
        React.createElement('circle', { cx, cy: 75, r: 16 - i * 0.8, fill: col, stroke: '#475569', strokeWidth: 1.5 }),
        txt(cx, 44, sp, { fontWeight: 'bold', fontSize: 13 }),
        txt(cx, 114, temp, { fontSize: 10 })
      ])),
      txt(300, 150, 'เทคนิคจำ: "Oh Be A Fine Girl/Guy, Kiss Me" (ร้อนซ้าย → เย็นขวา)', { fontSize: 11, fontWeight: 'bold', fill: '#0ea5e9' })
    ]),

    orbits: () => svgBox('ระดับความสูงวงโคจรดาวเทียมรอบโลก (LEO / MEO / GEO)', 'LEO (สำรวจ/ISS ~400–2,000 km) • MEO (GPS ~20,200 km) • GEO (สื่อสาร/อุตุฯ ~35,786 km)', '0 0 600 185', [
      React.createElement('circle', { key: 'geo', cx: 140, cy: 95, r: 82, fill: 'none', stroke: '#f59e0b', strokeWidth: 1.8, strokeDasharray: '5 4' }),
      React.createElement('circle', { key: 'meo', cx: 140, cy: 95, r: 58, fill: 'none', stroke: '#8b5cf6', strokeWidth: 1.8, strokeDasharray: '4 3' }),
      React.createElement('circle', { key: 'leo', cx: 140, cy: 95, r: 36, fill: 'none', stroke: '#10b981', strokeWidth: 1.8 }),
      React.createElement('circle', { key: 'earth', cx: 140, cy: 95, r: 22, fill: '#0ea5e9', fillOpacity: 0.35, stroke: '#0ea5e9', strokeWidth: 2 }),
      txt(140, 99, 'โลก', { fontSize: 11, fontWeight: 'bold' }),
      txt(250, 48, 'LEO (200–2,000 km): สถานีอวกาศ ISS, THEOS-2', { textAnchor: 'start', fontSize: 11, fill: '#10b981', fontWeight: 'bold' }),
      txt(250, 88, 'MEO (~20,200 km): ดาวเทียมนำทาง GPS / Galileo', { textAnchor: 'start', fontSize: 11, fill: '#8b5cf6', fontWeight: 'bold' }),
      txt(250, 128, 'GEO (~35,786 km): ดาวเทียมค้างฟ้า (Thaicom, Himawari)', { textAnchor: 'start', fontSize: 11, fill: '#d97706', fontWeight: 'bold' }),
      txt(250, 162, '• การหมุนเวียนโลก: แรงคอริออลิสเบนลมซีกโลกเหนือไปทางขวา', { textAnchor: 'start', fontSize: 11 })
    ]),

    atomicNuclear: () => svgBox('แบบจำลองอะตอมและกราฟครึ่งชีวิต (Half-Life: T½)', 'N = N₀(½)ⁿ โดย n = t / T½ | พลังงานโฟตอน E = hf = hc/λ', '0 0 600 195', [
      // Left: Bohr Atom
      React.createElement('circle', { key: 'n2', cx: 130, cy: 95, r: 58, fill: 'none', stroke: '#8b5cf6', strokeWidth: 1.5, strokeDasharray: '4 3' }),
      React.createElement('circle', { key: 'n1', cx: 130, cy: 95, r: 34, fill: 'none', stroke: '#0ea5e9', strokeWidth: 1.5 }),
      React.createElement('circle', { key: 'nuc', cx: 130, cy: 95, r: 12, fill: '#ef4444', fillOpacity: 0.7 }),
      React.createElement('circle', { key: 'el', cx: 188, cy: 95, r: 5, fill: '#f59e0b' }),
      txt(130, 175, 'ระดับชั้นพลังงาน n=1, 2 (คายโฟตอนเมื่อลดชั้น)', { fontSize: 10, fill: '#8b5cf6', fontWeight: 'bold' }),
      // Right: Half-life decay curve
      React.createElement('line', { key: 'hy', x1: 310, y1: 30, x2: 310, y2: 150, stroke: 'currentColor', strokeWidth: 2 }),
      React.createElement('line', { key: 'hx', x1: 310, y1: 150, x2: 550, y2: 150, stroke: 'currentColor', strokeWidth: 2 }),
      React.createElement('path', { key: 'hcurve', d: 'M 315 40 Q 370 115, 535 142', fill: 'none', stroke: '#10b981', strokeWidth: 3 }),
      React.createElement('circle', { key: 'pt0', cx: 315, cy: 40, r: 4, fill: '#ef4444' }),
      React.createElement('circle', { key: 'pt1', cx: 380, cy: 95, r: 4, fill: '#f59e0b' }),
      React.createElement('circle', { key: 'pt2', cx: 445, cy: 123, r: 4, fill: '#10b981' }),
      txt(342, 42, 'N₀', { fontSize: 11, fontWeight: 'bold' }),
      txt(395, 86, '½ N₀ (1 T½)', { fontSize: 10, fill: '#f59e0b', fontWeight: 'bold' }),
      txt(460, 114, '¼ N₀ (2 T½)', { fontSize: 10, fill: '#10b981', fontWeight: 'bold' }),
      txt(430, 175, 'กราฟการสลายตัวกัมมันตรังสี (ลดลงครึ่งหนึ่งทุก T½)', { fontSize: 10, fill: '#10b981', fontWeight: 'bold' })
    ]),

    opticsRay: () => svgBox('กฎการหักเหของสเนลล์และทางเดินแสงผ่านเลนส์นูน', 'n₁ sinθ₁ = n₂ sinθ₂ | สูตรเลนส์: 1/f = 1/s + 1/s\'', '0 0 600 185', [
      React.createElement('line', { key: 'oa', x1: 40, y1: 95, x2: 560, y2: 95, stroke: 'currentColor', strokeWidth: 1.5, strokeDasharray: '4 4', opacity: 0.5 }),
      React.createElement('ellipse', { key: 'lens', cx: 300, cy: 95, rx: 14, ry: 68, fill: '#0ea5e9', fillOpacity: 0.2, stroke: '#0ea5e9', strokeWidth: 2.5 }),
      React.createElement('line', { key: 'obj', x1: 140, y1: 95, x2: 140, y2: 50, stroke: '#f43f5e', strokeWidth: 3 }),
      React.createElement('polyline', { key: 'ray1', points: '140,50 300,50 460,140', fill: 'none', stroke: '#f59e0b', strokeWidth: 2 }),
      React.createElement('line', { key: 'ray2', x1: 140, y1: 50, x2: 460, y2: 140, stroke: '#10b981', strokeWidth: 2 }),
      React.createElement('line', { key: 'img', x1: 460, y1: 95, x2: 460, y2: 140, stroke: '#8b5cf6', strokeWidth: 3 }),
      txt(140, 40, 'วัตถุ (s > f)', { fontSize: 11, fill: '#f43f5e', fontWeight: 'bold' }),
      txt(300, 17, 'เลนส์นูน (f > 0)', { fontSize: 11, fill: '#0ea5e9', fontWeight: 'bold' }),
      txt(380, 88, 'F', { fontWeight: 'bold', fill: '#f59e0b' }),
      txt(460, 160, 'ภาพจริงหัวกลับ (s\' > 0)', { fontSize: 11, fill: '#8b5cf6', fontWeight: 'bold' })
    ]),

    organicChem: () => svgBox('หมู่ฟังก์ชันสำคัญในเคมีอินทรีย์และพอลิเมอร์', 'จุดเดือด: กรดคาร์บอกซิลิก > แอลกอฮอล์ > แอลดีไฮด์/คีโตน > แอลเคน', '0 0 600 175', [
      ...[
        ['-OH', 'แอลกอฮอล์ (R-OH)', 'พันธะ H • ละลายน้ำได้ดี', 25, '#10b981'],
        ['-COOH', 'กรดคาร์บอกซิลิก', 'กรดอ่อน • ทำปฏิกิริยาเบส', 168, '#ef4444'],
        ['-COO-', 'เอสเทอร์ (R-COO-R\')', 'กลิ่นหอมผลไม้ • ปฏิกิริยาเอสเทอริฟิเคชัน', 311, '#f59e0b'],
        ['-CONH-', 'เอไมด์ / พอลิเมอร์', 'พันธะเพปไทด์ในโปรตีน/ไนลอน', 454, '#8b5cf6']
      ].map(([grp, name, note, x, col]) => React.createElement('g', { key: grp }, [
        React.createElement('rect', { x, y: 25, width: 132, height: 125, rx: 14, fill: col, fillOpacity: 0.12, stroke: col, strokeWidth: 2 }),
        txt(x + 66, 56, grp, { fill: col, fontWeight: 'bold', fontSize: 15 }),
        txt(x + 66, 86, name, { fontSize: 10, fontWeight: 'bold' }),
        txt(x + 66, 118, note, { fontSize: 9.5 })
      ]))
    ]),

    cellTransport: () => svgBox('การลำเลียงสารผ่านเยื่อหุ้มเซลล์ (Passive vs Active Transport)', 'Passive: ตามความเข้มข้น (มาก → น้อย) ไม่ใช้ ATP | Active: ทวนความเข้มข้น ต้องใช้ ATP', '0 0 600 185', [
      React.createElement('rect', { key: 'mem', x: 265, y: 25, width: 70, height: 135, rx: 10, fill: '#f59e0b', fillOpacity: 0.2, stroke: '#f59e0b', strokeWidth: 2 }),
      txt(300, 96, 'เยื่อหุ้มเซลล์', { fontSize: 10, fontWeight: 'bold', fill: '#d97706' }),
      React.createElement('rect', { key: 'pbox', x: 30, y: 25, width: 210, height: 135, rx: 14, fill: '#10b981', fillOpacity: 0.1, stroke: '#10b981', strokeWidth: 2 }),
      txt(135, 52, 'Passive Transport (ไม่ใช้ ATP)', { fill: '#10b981', fontWeight: 'bold', fontSize: 11 }),
      txt(135, 82, '• แพร่ธรรมดา / แพร่แบบฟาซิลิเทต', { fontSize: 10.5 }),
      txt(135, 106, '• ออสโมซิส (น้ำ: เจือจาง → เข้มข้น)', { fontSize: 10.5 }),
      txt(135, 134, 'ทิศทาง: เข้มข้นมาก ──▶ น้อย', { fontSize: 11, fontWeight: 'bold', fill: '#10b981' }),
      React.createElement('rect', { key: 'abox', x: 360, y: 25, width: 210, height: 135, rx: 14, fill: '#ec4899', fillOpacity: 0.1, stroke: '#ec4899', strokeWidth: 2 }),
      txt(465, 52, 'Active Transport (ใช้ ATP)', { fill: '#ec4899', fontWeight: 'bold', fontSize: 11 }),
      txt(465, 82, '• ปั๊มไอออน (เช่น Na⁺/K⁺ Pump)', { fontSize: 10.5 }),
      txt(465, 106, '• เอนโด/เอกโซไซโทซิส (ถุงเวสิเคิล)', { fontSize: 10.5 }),
      txt(465, 134, 'ทิศทาง: เข้มข้นน้อย ──▶ มาก', { fontSize: 11, fontWeight: 'bold', fill: '#ec4899' })
    ]),

    solarSystem: () => svgBox('ระบบสุริยะ (ดาวเคราะห์ชั้นใน vs ชั้นนอก) และฤดูกาลบนโลก', 'แกนโลกเอียง 23.5° ทำให้ซีกโลกเหนือ-ใต้รับแสงอาทิตย์ต่างกันตลอดปี → เกิด 4 ฤดู', '0 0 600 185', [
      React.createElement('circle', { key: 'sun', cx: 80, cy: 90, r: 34, fill: '#facc15', stroke: '#eab308', strokeWidth: 2.5 }),
      txt(80, 94, 'ดวงอาทิตย์', { fontSize: 10, fontWeight: 'bold', fill: '#713f12' }),
      React.createElement('rect', { key: 'in', x: 145, y: 32, width: 205, height: 116, rx: 14, fill: '#f97316', fillOpacity: 0.1, stroke: '#f97316', strokeWidth: 2 }),
      txt(247, 56, 'ดาวเคราะห์ชั้นใน (หินแข็ง)', { fill: '#ea580c', fontWeight: 'bold', fontSize: 11 }),
      txt(247, 82, 'พุธ • ศุกร์ • โลก • อังคาร', { fontSize: 11, fontWeight: 'bold' }),
      txt(247, 108, 'ขนาดเล็ก • หนาแน่นสูง • ดวงจันทร์น้อย', { fontSize: 10 }),
      txt(247, 132, '(คั่นด้วยแถบดาวเคราะห์น้อย)', { fontSize: 10, fill: '#64748b' }),
      React.createElement('rect', { key: 'out', x: 370, y: 32, width: 205, height: 116, rx: 14, fill: '#0ea5e9', fillOpacity: 0.1, stroke: '#0ea5e9', strokeWidth: 2 }),
      txt(472, 56, 'ดาวเคราะห์ชั้นนอก (แก๊ส/น้ำแข็ง)', { fill: '#0284c7', fontWeight: 'bold', fontSize: 11 }),
      txt(472, 82, 'พฤหัสฯ • เสาร์ • ยูเรนัส • เนปจูน', { fontSize: 11, fontWeight: 'bold' }),
      txt(472, 108, 'ขนาดใหญ่ • หนาแน่นต่ำ • มีวงแหวน', { fontSize: 10 }),
      txt(472, 132, 'กฎเคปเลอร์: T² ∝ a³ (ไกลยิ่งโคจรช้า)', { fontSize: 10, fill: '#0284c7', fontWeight: 'bold' })
    ])
  };

  function getDiagramForLesson(lesson) {
    if (!lesson) return null;
    const sub = lesson.subject;
    const t = (lesson.title || '').toLowerCase();

    if (sub === 'physics') {
      if (t.includes('อะตอม') || t.includes('นิวเคลียร์') || t.includes('อนุภาค')) return diagrams.atomicNuclear();
      if (t.includes('แสง') || t.includes('ทัศน')) return diagrams.opticsRay();
      if (t.includes('ฮาร์มอนิก') || t.includes('shm')) return diagrams.shm();
      if (t.includes('คลื่น') || t.includes('เสียง')) return diagrams.wave();
      if (t.includes('ไฟฟ้า') || t.includes('แม่เหล็ก')) return diagrams.circuit();
      if (t.includes('ความร้อน') || t.includes('แก๊ส')) return diagrams.gas();
      if (t.includes('แนวตรง')) return diagrams.motionGraph();
      return diagrams.fbd();
    }

    if (sub === 'chemistry') {
      if (t.includes('เคมีไฟฟ้า')) return diagrams.electrochem();
      if (t.includes('กรด') || t.includes('เบส')) return diagrams.ph();
      if (t.includes('แก๊ส')) return diagrams.gas();
      if (t.includes('อินทรีย์') || t.includes('พอลิเมอร์')) return diagrams.organicChem();
      if (t.includes('อัตรา') || t.includes('สมดุล') || t.includes('ปฏิกิริยา')) return diagrams.reactionEa();
      if (t.includes('โมล') || t.includes('ปริมาณสัมพันธ์') || t.includes('ปฏิบัติการ') || t.includes('แก้ปัญหา')) return diagrams.mole();
      return diagrams.bonding();
    }

    if (sub === 'biology') {
      if (t.includes('ลำเลียง') || t.includes('เซลล์และการทำงาน')) return diagrams.cellTransport();
      if (t.includes('สังเคราะห์ด้วยแสง') || t.includes('พืช') || t.includes('ดอก')) return diagrams.photosynthesis();
      if (t.includes('ย่อยอาหาร') || t.includes('หมุนเวียนเลือด') || t.includes('หายใจ')) return diagrams.circulation();
      if (t.includes('ประสาท') || t.includes('ฮอร์โมน') || t.includes('ภูมิคุ้มกัน') || t.includes('ดุลยภาพ') || t.includes('เคลื่อนที่') || t.includes('พฤติกรรม')) return diagrams.nervous();
      if (t.includes('นิเวศ') || t.includes('ไบโอม') || t.includes('ประชากร') || t.includes('ความหลากหลาย')) return diagrams.ecology();
      if (t.includes('ธรรมชาติของสิ่งมีชีวิต')) return diagrams.biomolecules();
      return diagrams.mitosis();
    }

    if (sub === 'earth-space') {
      if (t.includes('เทคโนโลยีอวกาศ') || t.includes('มหาสมุทร')) return diagrams.orbits();
      if (t.includes('ระบบสุริยะ') || t.includes('ทรงกลมฟ้า')) return diagrams.solarSystem();
      if (t.includes('โครงสร้างโลก') || t.includes('ธรณี') || t.includes('หิน') || t.includes('แผ่นดินไหว')) return diagrams.earthLayers();
      if (t.includes('เมฆ') || t.includes('ภูมิอากาศ') || t.includes('อุตุนิยม') || t.includes('พลังงานของโลก') || t.includes('บรรยากาศ')) return diagrams.wind();
      return diagrams.stars();
    }

    return null;
  }

  function LessonDiagrams({ lesson }) {
    return getDiagramForLesson(lesson);
  }

  if (typeof window !== 'undefined') {
    window.LessonDiagrams = LessonDiagrams;
  }
})();
