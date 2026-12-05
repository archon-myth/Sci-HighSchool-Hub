// ==========================================
// FormulaHub Component (Formula Cheat Sheet)
// Searchable & Filterable High School Science Formula Bank
// ==========================================

function FormulaHub({
  allLessons,
  onSelectLesson
}) {
  const [selectedSubject, setSelectedSubject] = React.useState('all');
  const [selectedGrade, setSelectedGrade] = React.useState('all');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [copiedKey, setCopiedKey] = React.useState('');
  const [showConverter, setShowConverter] = React.useState(false);
  const [convType, setConvType] = React.useState('temp');
  const [convInput, setConvInput] = React.useState('25');

  const allFormulas = React.useMemo(() => {
    const items = [];
    (allLessons || []).forEach(lesson => {
      (lesson.formulas || []).forEach((f, idx) => {
        items.push({
          key: `${lesson.id}-f-${idx}`,
          lesson,
          name: f.name,
          latex: f.latex,
          note: f.note || '',
          conditions: f.conditions || '',
          commonUnits: f.commonUnits || '',
          variables: lesson.variables || []
        });
      });
    });
    return items;
  }, [allLessons]);

  const filtered = React.useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return allFormulas.filter(item => {
      const matchSub = selectedSubject === 'all' || item.lesson.subject === selectedSubject;
      const matchGrade = selectedGrade === 'all' || (item.lesson.grade || 'm5') === selectedGrade;
      if (!matchSub || !matchGrade) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.latex.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q) ||
        item.lesson.title.toLowerCase().includes(q) ||
        item.variables.some(v => v.symbol.toLowerCase().includes(q) || v.meaning.toLowerCase().includes(q))
      );
    });
  }, [allFormulas, selectedSubject, selectedGrade, searchQuery]);

  const handleCopyLatex = (key, latex) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(latex);
      }
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1800);
    } catch (e) {}
  };

  const renderLatex = (latex) => {
    if (typeof katex !== 'undefined') {
      try {
        const html = katex.renderToString(latex, { displayMode: true, throwOnError: false });
        return React.createElement('div', { dangerouslySetInnerHTML: { __html: html } });
      } catch (e) {}
    }
    return React.createElement('code', { className: 'font-mono text-sm' }, latex);
  };

  return React.createElement('div', {
    className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10'
  }, [
    // Header
    React.createElement('div', { key: 'fh-head', className: 'mb-8 text-center sm:text-left' }, [
      React.createElement('div', {
        className: 'inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-sky-100 text-sky-900 dark:bg-sky-950 dark:text-sky-300 mb-3'
      }, [
        React.createElement(Icons.Zap, { size: 14 }),
        React.createElement('span', null, 'Formula Cheat Sheet • สรุปสูตรพร้อมหน่วยและตัวแปร')
      ]),
      React.createElement('h2', {
        className: 'font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2'
      }, 'คลังสูตรวิทยาศาสตร์ ม.ปลาย'),
      React.createElement('p', {
        className: 'text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl font-light'
      }, `รวบรวมสูตรและสมการสำคัญทั้งหมด ${allFormulas.length} สูตร ค้นหาได้จากชื่อสูตร สัญลักษณ์ตัวแปร (เช่น PV, pH, λ, ma) หรือชื่อบทเรียน`),
      React.createElement('button', {
        type: 'button',
        onClick: () => setShowConverter(s => !s),
        className: 'mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-heading font-semibold bg-amber-100 hover:bg-amber-200 text-amber-900 dark:bg-amber-950/60 dark:hover:bg-amber-900/60 dark:text-amber-200 border border-amber-300 dark:border-amber-800 transition-colors'
      }, [
        React.createElement(Icons.RefreshCw, { size: 15 }),
        React.createElement('span', null, showConverter ? 'ซ่อนตัวช่วยแปลงหน่วย SI' : 'ตัวช่วยแปลงหน่วย SI ที่ออกสอบบ่อย')
      ])
    ]),

    // Quick SI Unit Converter
    showConverter && (() => {
      const val = parseFloat(convInput);
      const valid = !isNaN(val);
      const outputs = !valid ? [] : (
        convType === 'temp' ? [
          { label: `${val} °C → เคลวิน (K)`, value: `${(val + 273.15).toFixed(2)} K (ใช้ ${val + 273} K ในข้อสอบ)` },
          { label: `${val} K → องศาเซลเซียส (°C)`, value: `${(val - 273.15).toFixed(2)} °C` }
        ] : convType === 'speed' ? [
          { label: `${val} km/h → m/s (× 5/18)`, value: `${(val * 5 / 18).toFixed(3)} m/s` },
          { label: `${val} m/s → km/h (× 18/5)`, value: `${(val * 18 / 5).toFixed(2)} km/h` }
        ] : convType === 'volume' ? [
          { label: `${val} cm³ (mL) → dm³ (L)`, value: `${(val / 1000).toFixed(4)} dm³ (L)` },
          { label: `${val} dm³ (L) → m³`, value: `${(val / 1000).toFixed(4)} m³` }
        ] : convType === 'pressure' ? [
          { label: `${val} atm → kPa`, value: `${(val * 101.325).toFixed(2)} kPa` },
          { label: `${val} atm → mmHg (torr)`, value: `${(val * 760).toFixed(1)} mmHg` }
        ] : [
          { label: `${val} cm → m`, value: `${(val / 100).toFixed(4)} m` },
          { label: `${val} mm → m`, value: `${(val / 1000).toFixed(5)} m` }
        ]
      );
      return React.createElement('div', {
        key: 'fh-converter',
        className: 'p-4 sm:p-5 rounded-2xl bg-amber-50/70 dark:bg-slate-800 border border-amber-200 dark:border-amber-800/60 mb-6 space-y-3 animate-fade-in'
      }, [
        React.createElement('div', { key: 'c-top', className: 'flex flex-wrap items-center gap-2 justify-between' }, [
          React.createElement('span', { className: 'font-heading font-bold text-sm text-amber-900 dark:text-amber-300' }, '⚡ Quick SI Unit Converter (ลดพลาดเรื่องหน่วย)'),
          React.createElement('div', { className: 'flex flex-wrap gap-1.5' }, [
            ['temp', 'อุณหภูมิ (°C/K)'],
            ['speed', 'ความเร็ว (km/h↔m/s)'],
            ['volume', 'ปริมาตร (mL/L/m³)'],
            ['pressure', 'ความดัน (atm/kPa)'],
            ['length', 'ความยาว (mm/cm/m)']
          ].map(([k, lbl]) => React.createElement('button', {
            key: k,
            type: 'button',
            onClick: () => setConvType(k),
            className: `px-2.5 py-1 rounded-lg text-xs font-heading font-medium border ${
              convType === k ? 'bg-amber-500 text-white border-amber-500' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`
          }, lbl)))
        ]),
        React.createElement('div', { key: 'c-body', className: 'flex flex-col sm:flex-row items-stretch sm:items-center gap-3' }, [
          React.createElement('input', {
            type: 'number',
            value: convInput,
            onChange: (e) => setConvInput(e.target.value),
            placeholder: 'กรอกตัวเลข...',
            className: 'w-full sm:w-40 px-3 py-2 rounded-xl border border-amber-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-sm font-mono text-slate-900 dark:text-white focus:outline-none'
          }),
          React.createElement('div', { className: 'flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2' },
            outputs.map((o, i) => React.createElement('div', {
              key: i,
              className: 'px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-slate-700 text-xs'
            }, [
              React.createElement('div', { className: 'text-slate-500 dark:text-slate-400' }, o.label),
              React.createElement('div', { className: 'font-mono font-bold text-sm text-amber-700 dark:text-amber-300' }, o.value)
            ]))
          )
        ])
      ]);
    })(),

    // Filter & Search Bar
    React.createElement('div', {
      key: 'fh-filters',
      className: 'p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 mb-8 space-y-3'
    }, [
      React.createElement('div', { className: 'flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3' }, [
        // Subject Pills
        React.createElement('div', { className: 'flex flex-wrap items-center gap-1.5' }, [
          { id: 'all', label: 'ทุกวิชา' },
          { id: 'physics', label: 'ฟิสิกส์' },
          { id: 'chemistry', label: 'เคมี' },
          { id: 'biology', label: 'ชีววิทยา' },
          { id: 'earth-space', label: 'โลกและอวกาศ' }
        ].map(s => React.createElement('button', {
          key: s.id,
          onClick: () => setSelectedSubject(s.id),
          className: `px-3 py-1.5 rounded-xl text-xs sm:text-sm font-heading font-medium transition-colors ${
            selectedSubject === s.id
              ? 'bg-gradient-to-r from-pink-500 to-sky-500 text-white shadow-xs'
              : 'bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
          }`
        }, s.label))),

        // Grade + Search
        React.createElement('div', { className: 'flex flex-wrap items-center gap-2' }, [
          React.createElement('select', {
            key: 'fh-grade',
            value: selectedGrade,
            onChange: (e) => setSelectedGrade(e.target.value),
            className: 'px-3 py-2 rounded-xl text-xs sm:text-sm font-heading border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200'
          }, [
            React.createElement('option', { value: 'all' }, 'ทุกระดับชั้น'),
            React.createElement('option', { value: 'm4' }, 'ม.4'),
            React.createElement('option', { value: 'm5' }, 'ม.5'),
            React.createElement('option', { value: 'm6' }, 'ม.6')
          ]),
          React.createElement('input', {
            key: 'fh-search',
            type: 'text',
            value: searchQuery,
            onChange: (e) => setSearchQuery(e.target.value),
            placeholder: 'ค้นหาสูตรหรือตัวแปร (เช่น PV, pH, F=ma)...',
            className: 'flex-1 min-w-[200px] px-3 py-2 rounded-xl text-xs sm:text-sm border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-pink-400'
          })
        ])
      ]),
      React.createElement('div', { className: 'text-xs text-slate-500 dark:text-slate-400 font-mono' }, `แสดง ${filtered.length} จาก ${allFormulas.length} สูตร`)
    ]),

    // Formula Cards Grid
    filtered.length > 0 ? React.createElement('div', {
      key: 'fh-grid',
      className: 'grid grid-cols-1 md:grid-cols-2 gap-5'
    }, filtered.map(item => React.createElement('div', {
      key: item.key,
      className: 'p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs flex flex-col justify-between gap-3'
    }, [
      React.createElement('div', { key: 'fh-top' }, [
        React.createElement('div', { className: 'flex items-center justify-between gap-2 mb-2' }, [
          React.createElement('span', {
            className: 'text-[11px] px-2.5 py-0.5 rounded-full font-heading font-semibold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
          }, `${item.lesson.subjectName} • ${item.lesson.grade === 'm4' ? 'ม.4' : item.lesson.grade === 'm6' ? 'ม.6' : 'ม.5'}`),
          React.createElement('button', {
            onClick: () => handleCopyLatex(item.key, item.latex),
            className: 'text-xs px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 font-mono transition-colors'
          }, copiedKey === item.key ? 'คัดลอกแล้ว ✓' : 'Copy LaTeX')
        ]),
        React.createElement('h3', { className: 'font-heading font-bold text-base text-slate-900 dark:text-white mb-2' }, item.name),
        React.createElement('div', { className: 'p-3 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-700 overflow-x-auto text-slate-900 dark:text-white' }, renderLatex(item.latex)),
        item.note && React.createElement('p', { className: 'text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed' }, item.note)
      ]),

      React.createElement('div', {
        key: 'fh-foot',
        className: 'pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between gap-2 text-xs'
      }, [
        React.createElement('span', { className: 'text-slate-500 dark:text-slate-400 truncate' }, `บทที่ ${item.lesson.chapterNumber}: ${item.lesson.title}`),
        onSelectLesson && React.createElement('button', {
          onClick: () => onSelectLesson(item.lesson),
          className: 'shrink-0 text-blue-600 dark:text-blue-400 hover:underline font-heading font-semibold'
        }, 'เปิดบทเรียน →')
      ])
    ]))) : React.createElement('div', {
      key: 'fh-empty',
      className: 'text-center py-14 rounded-3xl bg-white dark:bg-slate-800 border border-dashed border-slate-300 dark:border-slate-700 text-slate-500'
    }, 'ไม่พบสูตรที่ตรงกับคำค้นหา')
  ]);
}

if (typeof window !== 'undefined') {
  window.FormulaHub = FormulaHub;
}
