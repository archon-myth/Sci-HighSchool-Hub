// ==========================================
// LessonDiagrams Component
// Crisp, theme-aware Inline SVG Educational Diagrams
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
          className: 'text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300'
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

  function getDiagramConfig(lesson) {
    if (!lesson) return null;
    const id = (lesson.id || '').toLowerCase();
    const title = (lesson.title || '').toLowerCase();
    const tags = (lesson.tags || []).join(' ').toLowerCase();
    const text = `${id} ${title} ${tags}`;

    // 1. Physics: SHM / Waves / Sound / Light
    if (text.includes('shm') || text.includes('ฮาร์มอนิก')) {
      return {
        title: 'การเคลื่อนที่แบบฮาร์มอนิกอย่างง่าย (SHM)',
        subtitle: 'เปรียบเทียบตำแหน่งสมดุล (v max, a = 0) กับจุดปลายสุด (v = 0, a max)',
        render: () => svgBox('การเคลื่อนที่แบบฮาร์มอนิกอย่างง่าย (SHM)', 'v สูงสุดที่สมดุล | a และ F สูงสุดที่ปลายสุด (x = ±A)', '0 0 600 210', [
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
        ])
      };
    }

    if (text.includes('คลื่น') || text.includes('wave') || text.includes('เสียง') || text.includes('แสง') || text.includes('สเนลล์')) {
      return {
        title: 'องค์ประกอบของคลื่นและการหักเห (Wave & Snell’s Law)',
        subtitle: 'λ = ระยะห่างระหว่างสันคลื่นถึงสันคลื่น, A = แอมพลิจูด (แปรผันกับพลังงาน)',
        render: () => svgBox('องค์ประกอบของคลื่น (Wave Anatomy)', 'v = fλ | แอมพลิจูดบอกพลังงาน ความถี่กำหนดระดับเสียง/สี', '0 0 600 210', [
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
        ])
      };
    }

    // 2. Physics: Force / Newton / Motion / Projectile
    if (text.includes('นิวตัน') || text.includes('แรง') || text.includes('สมดุล') || text.includes('แนวโค้ง') || text.includes('โมเมนตัม') || text.includes('งาน')) {
      return {
        title: 'แผนภาพวัตถุอิสระ (Free-Body Diagram) และแรงบนพื้นเอียง',
        subtitle: 'เทคนิคแตกเวกเตอร์ mg เป็น mg sinθ (ตามพื้นเอียง) และ mg cosθ (ตั้งฉากพื้น)',
        render: () => svgBox('Free-Body Diagram บนพื้นเอียงมุม θ', 'N = mg cosθ | แรงดึงลงตามแนวเอียง = mg sinθ', '0 0 600 220', [
          React.createElement('polygon', { key: 'ramp', points: '120,185 480,185 480,65', fill: '#64748b', fillOpacity: 0.15, stroke: '#64748b', strokeWidth: 2 }),
          React.createElement('rect', { key: 'box', x: 270, y: 88, width: 52, height: 34, rx: 4, transform: 'rotate(-18.4 296 105)', fill: '#0ea5e9', fillOpacity: 0.25, stroke: '#0ea5e9', strokeWidth: 2.5 }),
          React.createElement('line', { key: 'mg', x1: 296, y1: 105, x2: 296, y2: 175, stroke: '#f43f5e', strokeWidth: 2.5 }),
          React.createElement('line', { key: 'nvec', x1: 296, y1: 105, x2: 276, y2: 45, stroke: '#10b981', strokeWidth: 2.5 }),
          React.createElement('line', { key: 'fvec', x1: 296, y1: 105, x2: 356, y2: 85, stroke: '#f59e0b', strokeWidth: 2.5 }),
          txt(296, 195, 'mg (ดิ่งลงสู่ศูนย์กลางโลกเสมอ)', { fill: '#f43f5e', fontWeight: 'bold', fontSize: 11 }),
          txt(255, 36, 'N = mg cosθ', { fill: '#10b981', fontWeight: 'bold', fontSize: 11 }),
          txt(385, 78, 'แรงเสียดทาน f = μN', { fill: '#f59e0b', fontWeight: 'bold', fontSize: 11 }),
          txt(165, 176, 'θ', { fontWeight: 'bold', fontSize: 13 })
        ])
      };
    }

    // 3. Physics: Electricity & Circuits
    if (text.includes('ไฟฟ้า') || text.includes('โอห์ม') || text.includes('วงจร') || text.includes('แม่เหล็ก')) {
      return {
        title: 'การต่อตัวต้านทานแบบอนุกรม vs ขนาน (V = IR)',
        subtitle: 'อนุกรม: กระแส I เท่ากันทุกตัว | ขนาน: ความต่างศักย์ V เท่ากันทุกกิ่ง',
        render: () => svgBox('เปรียบเทียบวงจรอนุกรมและขนาน', 'อนุกรม: R รวม = R1 + R2 | ขนาน: 1/R รวม = 1/R1 + 1/R2', '0 0 600 210', [
          // Series left
          React.createElement('rect', { key: 'sbox', x: 35, y: 20, width: 245, height: 165, rx: 14, fill: 'none', stroke: '#0ea5e9', strokeWidth: 2 }),
          txt(157, 44, 'อนุกรม (Series): I เท่า, V แบ่ง', { fill: '#0ea5e9', fontWeight: 'bold' }),
          React.createElement('line', { key: 'sl', x1: 65, y1: 105, x2: 250, y2: 105, stroke: 'currentColor', strokeWidth: 2.5 }),
          React.createElement('rect', { key: 'r1', x: 95, y: 92, width: 48, height: 26, rx: 4, fill: '#f59e0b', fillOpacity: 0.25, stroke: '#f59e0b', strokeWidth: 2 }),
          React.createElement('rect', { key: 'r2', x: 175, y: 92, width: 48, height: 26, rx: 4, fill: '#f59e0b', fillOpacity: 0.25, stroke: '#f59e0b', strokeWidth: 2 }),
          txt(119, 109, 'R₁', { fontWeight: 'bold' }),
          txt(199, 109, 'R₂', { fontWeight: 'bold' }),
          txt(157, 155, 'I รวม = I₁ = I₂ | R รวมมากขี้น', { fontSize: 11 }),
          // Parallel right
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
        ])
      };
    }

    // 4. Chemistry: Electrochemistry / Acid-Base / Rate / Gas
    if (text.includes('เคมีไฟฟ้า') || text.includes('กัลวานิก') || text.includes('อิเล็กโทรไลต์')) {
      return {
        title: 'หลักการจำขั้วเซลล์เคมีไฟฟ้า (AN OX • RED CAT)',
        subtitle: 'Anode เกิด Oxidation (จ่าย e⁻) เสมอ | Cathode เกิด Reduction (รับ e⁻) เสมอ',
        render: () => svgBox('เซลล์กัลวานิก: e⁻ ไหลจาก Anode (−) → Cathode (+)', 'สะพานเกลือ (Salt Bridge) รักษาสมดุลไอออนให้วงจรครบ', '0 0 600 210', [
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
        ])
      };
    }

    if (text.includes('กรด') || text.includes('เบส') || text.includes('ph')) {
      return {
        title: 'สเกลวัดค่าความเป็นกรด-เบส (pH Scale ที่ 25 °C)',
        subtitle: 'ทุกๆ pH ที่เปลี่ยน 1 หน่วย ความเข้มข้น [H⁺] จะเปลี่ยน 10 เท่า',
        render: () => svgBox('pH Scale (0 – 14) ที่ 25 °C', 'pH + pOH = 14 | [H⁺][OH⁻] = 10⁻¹⁴', '0 0 600 160', [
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
        ])
      };
    }

    // 5. Biology: Cell / Genetics / Plants / Body systems
    if (text.includes('เซลล์') || text.includes('พันธุ') || text.includes('dna') || text.includes('ไมโทซิส') || text.includes('ไมโอซิส')) {
      return {
        title: 'เปรียบเทียบการแบ่งเซลล์: Mitosis vs Meiosis',
        subtitle: 'Mitosis = ร่างกาย (2n → 2n เท่าเดิม) | Meiosis = เซลล์สืบพันธุ์ (2n → n ลดครึ่ง)',
        render: () => svgBox('Mitosis (2 เซลล์เหมือนเดิม) vs Meiosis (4 เซลล์โครโมโซมครึ่งหนึ่ง)', 'Mitosis รักษา 2n เพื่อเจริญเติบโต | Meiosis ลดเหลือ n เพื่อสร้างอสุจิ/ไข่', '0 0 600 200', [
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
        ])
      };
    }

    // 6. Earth & Space: Weather / Atmosphere / Plate Tectonics
    if (text.includes('อุตุนิยม') || text.includes('เมฆ') || text.includes('บรรยากาศ') || text.includes('ภูมิอากาศ')) {
      return {
        title: 'ทิศทางลมในหย่อมความกดอากาศ (ซีกโลกเหนือ)',
        subtitle: 'จำง่ายๆ: L (ต่ำ) = ทวนเข็ม พัดเข้า ฝนตก | H (สูง) = ตามเข็ม พัดออก ฟ้าใส',
        render: () => svgBox('ระบบลมซีกโลกเหนือ: Low (L) vs High (H)', 'L อากาศยกตัวเกิดเมฆฝน | H อากาศจมตัวท้องฟ้าแจ่มใส', '0 0 600 195', [
          React.createElement('circle', { key: 'lc', cx: 165, cy: 95, r: 58, fill: '#0ea5e9', fillOpacity: 0.14, stroke: '#0ea5e9', strokeWidth: 2.5, strokeDasharray: '6 4' }),
          txt(165, 103, 'L', { fontSize: 28, fontWeight: 'bold', fill: '#0ea5e9' }),
          txt(165, 176, 'ทวนเข็มนาฬิกา • พัดเข้า • อากาศยกตัว (เมฆ/ฝน)', { fontSize: 11, fill: '#0ea5e9', fontWeight: 'bold' }),
          React.createElement('circle', { key: 'hc', cx: 435, cy: 95, r: 58, fill: '#f59e0b', fillOpacity: 0.14, stroke: '#f59e0b', strokeWidth: 2.5 }),
          txt(435, 103, 'H', { fontSize: 28, fontWeight: 'bold', fill: '#f59e0b' }),
          txt(435, 176, 'ตามเข็มนาฬิกา • พัดออก • อากาศจมตัว (ฟ้าใส)', { fontSize: 11, fill: '#d97706', fontWeight: 'bold' })
        ])
      };
    }

    // 7. Earth & Space: Earth Layers & Plate Tectonics
    if (text.includes('โครงสร้างโลก') || text.includes('ธรณี') || text.includes('แผ่นดินไหว') || text.includes('ภูเขาไฟ') || text.includes('หิน')) {
      return {
        title: 'โครงสร้างภายในของโลก (เกณฑ์องค์ประกอบทางเคมี vs เชิงกล)',
        subtitle: 'เปลือกโลก (Crust) • เนื้อโลก (Mantle) • แก่นโลกชั้นนอก (ของเหลว) • แก่นโลกชั้นใน (ของแข็ง)',
        render: () => svgBox('ชั้นโครงสร้างโลกตามความลึก', 'คลื่น S-wave ผ่านแก่นโลกชั้นนอกไม่ได้ → ยืนยันว่าเป็นของเหลว', '0 0 600 210', [
          React.createElement('circle', { key: 'e1', cx: 190, cy: 105, r: 85, fill: '#0ea5e9', fillOpacity: 0.16, stroke: '#0ea5e9', strokeWidth: 2.5 }),
          React.createElement('circle', { key: 'e2', cx: 190, cy: 105, r: 68, fill: '#f97316', fillOpacity: 0.25, stroke: '#f97316', strokeWidth: 2 }),
          React.createElement('circle', { key: 'e3', cx: 190, cy: 105, r: 38, fill: '#facc15', fillOpacity: 0.4, stroke: '#eab308', strokeWidth: 2 }),
          React.createElement('circle', { key: 'e4', cx: 190, cy: 105, r: 18, fill: '#ef4444', fillOpacity: 0.75, stroke: '#dc2626', strokeWidth: 2 }),
          txt(430, 50, '1. เปลือกโลก (Crust) — ของแข็ง (Si, Al)', { textAnchor: 'start', fontSize: 11, fill: '#0ea5e9', fontWeight: 'bold' }),
          txt(430, 82, '2. เนื้อโลก (Mantle) — พลาสติก/แข็ง (Mg, Fe)', { textAnchor: 'start', fontSize: 11, fill: '#f97316', fontWeight: 'bold' }),
          txt(430, 114, '3. แก่นโลกชั้นนอก — ของเหลว (Fe, Ni) เกิดสนามแม่เหล็ก', { textAnchor: 'start', fontSize: 11, fill: '#ca8a04', fontWeight: 'bold' }),
          txt(430, 146, '4. แก่นโลกชั้นใน — ของแข็ง (ความดันสูงจัด)', { textAnchor: 'start', fontSize: 11, fill: '#ef4444', fontWeight: 'bold' }),
          txt(430, 178, '• ธรณีภาค (Lithosphere) = เปลือกโลก + เนื้อโลกบนสุด', { textAnchor: 'start', fontSize: 11 })
        ])
      };
    }

    // 8. Astronomy: Stars & H-R Diagram / Solar System / Universe
    if (text.includes('ดาวฤกษ์') || text.includes('เอกภพ') || text.includes('สุริยะ') || text.includes('กาแล็กซี') || text.includes('ทรงกลมฟ้า')) {
      return {
        title: 'แผนภาพ H-R (Hertzsprung–Russell Diagram) และสีของดาวฤกษ์',
        subtitle: 'O B A F G K M (ร้อนฟ้า → เย็นแดง) | ดาวฤกษ์ส่วนใหญ่ใช้ชีวิตใน Main Sequence',
        render: () => svgBox('สเปกตรัมสีและอุณหภูมิผิวดาวฤกษ์ (O → M)', 'สีน้ำเงิน-ขาว ร้อนที่สุด (~30,000 K) | สีแดง เย็นที่สุด (~3,000 K)', '0 0 600 175', [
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
        ])
      };
    }

    // 9. Biology: Photosynthesis & Plants
    if (text.includes('สังเคราะห์ด้วยแสง') || text.includes('พืช') || text.includes('ดอก') || text.includes('คายน้ำ')) {
      return {
        title: 'กระบวนการสังเคราะห์ด้วยแสง (Light Reaction vs Calvin Cycle)',
        subtitle: 'Light Reaction เกิดที่ Thylakoid (ได้ ATP, NADPH, O₂) | Calvin Cycle เกิดที่ Stroma (ตรึง CO₂ → น้ำตาล)',
        render: () => svgBox('2 ขั้นตอนหลักในคลอโรพลาสต์ (Chloroplast)', '6CO₂ + 6H₂O + แสง ──▶ C₆H₁₂O₆ + 6O₂', '0 0 600 190', [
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
        ])
      };
    }

    // 10. Biology: Nervous / Endocrine / Immune / Circulation
    if (text.includes('ประสาท') || text.includes('ฮอร์โมน') || text.includes('ภูมิคุ้มกัน') || text.includes('ไหลเวียน') || text.includes('หายใจ')) {
      return {
        title: 'วงจรการตอบสนองของระบบประสาท (Reflex Arc & Homeostasis)',
        subtitle: 'สิ่งเร้า → หน่วยรับความรู้สึก → เซลล์ประสาทรับความรู้สึก → ไขสันหลัง/สมอง → สั่งการ → หน่วยปฏิบัติงาน',
        render: () => svgBox('เส้นทางกระแสประสาทและกลไกตอบสนอง', 'รีเฟล็กซ์ (Reflex) ประมวลผลที่ไขสันหลังทันที เพื่อความปลอดภัยสูงสุด', '0 0 600 165', [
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
        ])
      };
    }

    // 11. Chemistry: Atom / Bonding / Organic / Polymer
    if (text.includes('อะตอม') || text.includes('พันธะ') || text.includes('ธาตุ') || text.includes('อินทรีย์') || text.includes('พอลิเมอร์')) {
      return {
        title: 'เปรียบเทียบพันธะเคมีหลัก 3 ชนิด (Ionic vs Covalent vs Metallic)',
        subtitle: 'การให้-รับ e⁻ (โลหะ+อโลหะ) vs การใช้ e⁻ ร่วมกัน (อโลหะ+อโลหะ) vs ทะเลอิเล็กตรอน (โลหะ)',
        render: () => svgBox('ชนิดของพันธะเคมีและสมบัติสำคัญ', 'จุดเดือด: โครงผลึกร่างตาข่าย > ไอออนิก ≈ โลหะ > โคเวเลนต์โมเลกุลเดี่ยว', '0 0 600 180', [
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
        ])
      };
    }

    // 12. Chemistry: Gas Laws (Boyle & Charles Graphs)
    if (text.includes('แก๊ส') && lesson.subject === 'chemistry') {
      return {
        title: 'กราฟกฎของแก๊ส: กฎของบอยล์ (P–V) และ กฎของชาร์ล (V–T)',
        subtitle: 'บอยล์: P แปรผกผัน V (อุณหภูมิคงที่) | ชาร์ล: V แปรผันตรง T เคลวิน (ความดันคงที่)',
        render: () => svgBox('กราฟความสัมพันธ์สมบัติของแก๊สอุดมคติ (PV = nRT)', 'ต้องแปลงอุณหภูมิเป็นเคลวิน (K = °C + 273) เสมอก่อนคำนวณ!', '0 0 600 195', [
          // Left: Boyle P vs V
          React.createElement('rect', { key: 'g1', x: 35, y: 20, width: 245, height: 155, rx: 12, fill: '#0ea5e9', fillOpacity: 0.06, stroke: '#0ea5e9', strokeWidth: 1.5 }),
          React.createElement('line', { key: 'ax1y', x1: 70, y1: 42, x2: 70, y2: 145, stroke: 'currentColor', strokeWidth: 2 }),
          React.createElement('line', { key: 'ax1x', x1: 70, y1: 145, x2: 250, y2: 145, stroke: 'currentColor', strokeWidth: 2 }),
          React.createElement('path', { key: 'hyp', d: 'M 82 52 Q 105 125, 240 135', fill: 'none', stroke: '#0ea5e9', strokeWidth: 3 }),
          txt(56, 48, 'P', { fontWeight: 'bold' }),
          txt(255, 149, 'V', { fontWeight: 'bold' }),
          txt(160, 166, 'Boyle: P₁V₁ = P₂V₂ (T คงที่)', { fontSize: 11, fill: '#0ea5e9', fontWeight: 'bold' }),
          // Right: Charles V vs T(K)
          React.createElement('rect', { key: 'g2', x: 320, y: 20, width: 245, height: 155, rx: 12, fill: '#10b981', fillOpacity: 0.06, stroke: '#10b981', strokeWidth: 1.5 }),
          React.createElement('line', { key: 'ax2y', x1: 355, y1: 42, x2: 355, y2: 145, stroke: 'currentColor', strokeWidth: 2 }),
          React.createElement('line', { key: 'ax2x', x1: 355, y1: 145, x2: 535, y2: 145, stroke: 'currentColor', strokeWidth: 2 }),
          React.createElement('line', { key: 'chline', x1: 355, y1: 145, x2: 520, y2: 52, stroke: '#10b981', strokeWidth: 3 }),
          txt(341, 48, 'V', { fontWeight: 'bold' }),
          txt(542, 149, 'T(K)', { fontWeight: 'bold', fontSize: 11 }),
          txt(442, 166, 'Charles: V₁/T₁ = V₂/T₂ (P คงที่)', { fontSize: 11, fill: '#10b981', fontWeight: 'bold' })
        ])
      };
    }

    // 13. Chemistry: Mole Bridge, Stoichiometry & Lab Safety
    if (text.includes('โมล') || text.includes('ปริมาณสัมพันธ์') || text.includes('ปฏิบัติการเคมี')) {
      return {
        title: 'สะพานเชื่อมโมล (Mole Bridge) หัวใจของปริมาณสัมพันธ์',
        subtitle: 'ทุกอย่างในเคมีคำนวณผ่าน "โมล (n)" เป็นตัวกลางเสมอ',
        render: () => svgBox('แผนผังการแปลงหน่วยโมล (n = g/MW = N/6.02×10²³ = V_STP/22.4)', 'เมื่อเทียบสารต่างชนิดในสมการเคมี ต้องเทียบด้วยอัตราส่วนโมลหลังดุลสมการเท่านั้น', '0 0 600 185', [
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
        ])
      };
    }

    // 14. Biology: Ecology Pyramid & Population Growth Curves
    if (text.includes('นิเวศ') || text.includes('ไบโอม') || text.includes('ประชากร') || text.includes('ความหลากหลาย')) {
      return {
        title: 'กฎ 10% ในปิรามิดพลังงาน และกราฟการเติบโตของประชากร (J vs S)',
        subtitle: 'พลังงานส่งต่อลำดับขั้นละ ~10% (อีก 90% สูญเสียเป็นความร้อน/เมแทบอลิซึม)',
        render: () => svgBox('ปิรามิดพลังงาน (กฎ 10%) และกราฟประชากร (J-curve vs S-curve)', 'Logistic (S-curve) หยุดเติบโตเมื่อถึงขีดจำกัดความจุของสิ่งแวดล้อม (K)', '0 0 600 200', [
          // Left: Energy Pyramid
          React.createElement('polygon', { key: 'p3', points: '140,35 190,72 90,72', fill: '#ef4444', fillOpacity: 0.25, stroke: '#ef4444', strokeWidth: 2 }),
          React.createElement('polygon', { key: 'p2', points: '90,74 190,74 215,115 65,115', fill: '#f59e0b', fillOpacity: 0.25, stroke: '#f59e0b', strokeWidth: 2 }),
          React.createElement('polygon', { key: 'p1', points: '65,117 215,117 245,160 35,160', fill: '#10b981', fillOpacity: 0.25, stroke: '#10b981', strokeWidth: 2 }),
          txt(140, 62, 'ผู้บริโภคอันดับสูง (10)', { fontSize: 10, fontWeight: 'bold' }),
          txt(140, 99, 'ผู้บริโภคปฐมภูมิ (100)', { fontSize: 11, fontWeight: 'bold' }),
          txt(140, 143, 'ผู้ผลิต / พืช (1,000 kcal)', { fontSize: 11, fontWeight: 'bold' }),
          txt(140, 182, 'ส่งต่อพลังงาน ~10% ต่อขั้น', { fontSize: 11, fill: '#10b981', fontWeight: 'bold' }),
          // Right: J vs S Curve
          React.createElement('line', { key: 'gy', x1: 330, y1: 35, x2: 330, y2: 158, stroke: 'currentColor', strokeWidth: 2 }),
          React.createElement('line', { key: 'gx', x1: 330, y1: 158, x2: 555, y2: 158, stroke: 'currentColor', strokeWidth: 2 }),
          React.createElement('line', { key: 'kline', x1: 330, y1: 58, x2: 550, y2: 58, stroke: '#ef4444', strokeWidth: 1.5, strokeDasharray: '5 4' }),
          React.createElement('path', { key: 'scurve', d: 'M 335 154 C 400 150, 420 62, 540 60', fill: 'none', stroke: '#0ea5e9', strokeWidth: 3 }),
          React.createElement('path', { key: 'jcurve', d: 'M 335 154 Q 425 148, 455 36', fill: 'none', stroke: '#ec4899', strokeWidth: 2.5, strokeDasharray: '4 3' }),
          txt(545, 50, 'K (Carrying Capacity)', { textAnchor: 'end', fontSize: 10, fill: '#ef4444', fontWeight: 'bold' }),
          txt(440, 182, 'S-curve (สมดุล K) vs J-curve (โตไม่จำกัด)', { fontSize: 11, fill: '#0ea5e9', fontWeight: 'bold' })
        ])
      };
    }

    // 15. Biology: Digestive & Circulatory Systems
    if (text.includes('ย่อยอาหาร') || text.includes('หมุนเวียนเลือด') || text.includes('น้ำเหลือง')) {
      return {
        title: 'วงจรไหลเวียนเลือดผ่านหัวใจ 4 ห้อง และเส้นทางการย่อยอาหาร',
        subtitle: 'หัวใจซีกขวา (รับเลือดดำ → ส่งไปปอด) | หัวใจซีกซ้าย (รับเลือดแดงจากปอด → สูบฉีดทั่วร่างกาย)',
        render: () => svgBox('วงจรไหลเวียนเลือดคู่ (Double Circulation)', 'หลอดเลือด Artery นำเลือด "ออก" จากหัวใจ | Vein นำเลือด "เข้า" สู่หัวใจเสมอ', '0 0 600 190', [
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
        ])
      };
    }

    // 16. Earth & Space: Global Atmospheric Circulation & Space Tech Orbits
    if (text.includes('มหาสมุทร') || text.includes('เทคโนโลยีอวกาศ')) {
      return {
        title: 'วงโคจรดาวเทียม (LEO vs MEO vs GEO) และแถบการหมุนเวียนอากาศโลก',
        subtitle: 'ยิ่งสูงคาบโคจรยิ่งนาน (GEO คาบ = 24 ชม. จึงค้างเหนือจุดเดิมบนโลกตลอดเวลา)',
        render: () => svgBox('ระดับความสูงวงโคจรดาวเทียมรอบโลก', 'LEO (สำรวจ/ISS ~400–2,000 km) • MEO (GPS ~20,200 km) • GEO (สื่อสาร/อุตุฯ ~35,786 km)', '0 0 600 185', [
          React.createElement('circle', { key: 'geo', cx: 140, cy: 95, r: 82, fill: 'none', stroke: '#f59e0b', strokeWidth: 1.8, strokeDasharray: '5 4' }),
          React.createElement('circle', { key: 'meo', cx: 140, cy: 95, r: 58, fill: 'none', stroke: '#8b5cf6', strokeWidth: 1.8, strokeDasharray: '4 3' }),
          React.createElement('circle', { key: 'leo', cx: 140, cy: 95, r: 36, fill: 'none', stroke: '#10b981', strokeWidth: 1.8 }),
          React.createElement('circle', { key: 'earth', cx: 140, cy: 95, r: 22, fill: '#0ea5e9', fillOpacity: 0.35, stroke: '#0ea5e9', strokeWidth: 2 }),
          txt(140, 99, 'โลก', { fontSize: 11, fontWeight: 'bold' }),
          txt(260, 48, 'LEO (200–2,000 km): สถานีอวกาศ ISS, THEOS-2', { textAnchor: 'start', fontSize: 11, fill: '#10b981', fontWeight: 'bold' }),
          txt(260, 88, 'MEO (~20,200 km): ดาวเทียมนำทาง GPS / Galileo', { textAnchor: 'start', fontSize: 11, fill: '#8b5cf6', fontWeight: 'bold' }),
          txt(260, 128, 'GEO (~35,786 km): ดาวเทียมค้างฟ้า (Thaicom, Himawari)', { textAnchor: 'start', fontSize: 11, fill: '#d97706', fontWeight: 'bold' }),
          txt(260, 162, '• การหมุนเวียนโลก: แรงคอริออลิสเบนลมซีกโลกเหนือไปทางขวา', { textAnchor: 'start', fontSize: 11 })
        ])
      };
    }

    // 17. Biology: Biomolecules / Movement / Behavior
    if (text.includes('สิ่งมีชีวิต') || text.includes('เคลื่อนที่ของสิ่งมีชีวิต') || text.includes('พฤติกรรม')) {
      return {
        title: 'สรุปสารชีวโมเลกุล 4 กลุ่มหลัก และกลไกการตอบสนองของสิ่งมีชีวิต',
        subtitle: 'คาร์โบไฮเดรต (พลังงานด่วน) • ลิพิด (สำรองพลังงาน/เยื่อหุ้ม) • โปรตีน (โครงสร้าง/เอนไซม์) • กรดนิวคลีอิก (พันธุกรรม)',
        render: () => svgBox('สารชีวโมเลกุลพื้นฐานของสิ่งมีชีวิต (Monomer → Polymer)', 'จำง่ายๆ: น้ำตาลเดี่ยว / กรดไขมัน / กรดอะมิโน / นิวคลีโอไทด์', '0 0 600 175', [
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
        ])
      };
    }

    return null;
  }

  function LessonDiagrams({ lesson }) {
    const cfg = getDiagramConfig(lesson);
    if (!cfg) return null;
    return cfg.render();
  }

  if (typeof window !== 'undefined') {
    window.LessonDiagrams = LessonDiagrams;
  }
})();
