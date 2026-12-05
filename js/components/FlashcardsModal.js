// ==========================================
// FlashcardsModal Component (Active Recall)
// Flip cards built from lesson vocabulary and formulas
// ==========================================

function FlashcardsModal({
  isOpen,
  onClose,
  lesson
}) {
  const cards = React.useMemo(() => {
    if (!lesson) return [];
    const list = [];
    (lesson.vocabulary || []).forEach(v => {
      list.push({
        type: 'คำศัพท์',
        front: v.term,
        sub: v.english || '',
        back: v.definition,
        isFormula: false
      });
    });
    (lesson.formulas || []).forEach(f => {
      list.push({
        type: 'สูตร',
        front: f.name,
        sub: 'คลิกเพื่อดูสมการ',
        back: f.note || '',
        latex: f.latex,
        isFormula: true
      });
    });
    return list;
  }, [lesson]);

  const [idx, setIdx] = React.useState(0);
  const [flipped, setFlipped] = React.useState(false);

  React.useEffect(() => {
    setIdx(0);
    setFlipped(false);
  }, [lesson && lesson.id]);

  React.useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === ' ') { e.preventDefault(); setFlipped(f => !f); }
      else if (e.key === 'ArrowRight' && idx < cards.length - 1) { setIdx(i => i + 1); setFlipped(false); }
      else if (e.key === 'ArrowLeft' && idx > 0) { setIdx(i => i - 1); setFlipped(false); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose, idx, cards.length]);

  if (!isOpen || !lesson || cards.length === 0) return null;

  const card = cards[idx] || cards[0];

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
    className: 'fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in'
  }, React.createElement('div', {
    className: 'bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full p-5 sm:p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5'
  }, [
    // Header
    React.createElement('div', { key: 'fc-head', className: 'flex items-center justify-between gap-2' }, [
      React.createElement('div', { key: 'fc-title' }, [
        React.createElement('span', { className: 'text-xs font-heading font-semibold text-pink-600 dark:text-sky-400' }, `Flashcards ทบทวนความจำ • บทที่ ${lesson.chapterNumber}`),
        React.createElement('h3', { className: 'font-heading font-bold text-base sm:text-lg text-slate-900 dark:text-white truncate max-w-xs sm:max-w-md' }, lesson.title)
      ]),
      React.createElement('button', {
        key: 'fc-close',
        onClick: onClose,
        className: 'p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white'
      }, React.createElement(Icons.X, { size: 18 }))
    ]),

    // Progress
    React.createElement('div', { key: 'fc-prog', className: 'flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400' }, [
      React.createElement('span', null, `การ์ดที่ ${idx + 1} / ${cards.length}`),
      React.createElement('span', { className: 'px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 font-heading' }, card.type)
    ]),

    // Card Surface
    React.createElement('div', {
      key: 'fc-card',
      onClick: () => setFlipped(f => !f),
      className: `min-h-[220px] p-6 rounded-2xl border-2 cursor-pointer flex flex-col items-center justify-center text-center transition-all select-none ${
        flipped
          ? 'bg-gradient-to-br from-emerald-50 to-sky-50 dark:from-emerald-950/40 dark:to-sky-950/40 border-emerald-400 dark:border-emerald-600'
          : 'bg-gradient-to-br from-pink-50/70 to-indigo-50/70 dark:from-slate-800 dark:to-slate-800/80 border-pink-300 dark:border-slate-600'
      }`
    }, !flipped ? [
      React.createElement('span', { key: 'f-hint', className: 'text-[11px] uppercase tracking-wider font-heading text-slate-400 mb-2' }, 'ด้านหน้า (แตะเพื่อดูคำตอบ)'),
      React.createElement('div', { key: 'f-main', className: 'font-heading font-bold text-xl sm:text-2xl text-slate-900 dark:text-white' }, card.front),
      card.sub && React.createElement('div', { key: 'f-sub', className: 'text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 italic' }, card.sub)
    ] : [
      React.createElement('span', { key: 'b-hint', className: 'text-[11px] uppercase tracking-wider font-heading text-emerald-600 dark:text-emerald-400 mb-2' }, 'คำตอบ / คำอธิบาย'),
      card.isFormula && card.latex && React.createElement('div', { key: 'b-latex', className: 'w-full overflow-x-auto my-2 text-slate-900 dark:text-white' }, renderLatex(card.latex)),
      card.back && React.createElement('p', { key: 'b-txt', className: 'text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed' }, card.back)
    ]),

    // Controls
    React.createElement('div', { key: 'fc-nav', className: 'flex items-center justify-between gap-2' }, [
      React.createElement('button', {
        key: 'fc-prev',
        disabled: idx === 0,
        onClick: () => { setIdx(i => Math.max(0, i - 1)); setFlipped(false); },
        className: 'px-4 py-2 rounded-xl text-xs sm:text-sm font-heading font-medium border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1'
      }, [
        React.createElement(Icons.ChevronLeft, { size: 16 }),
        React.createElement('span', null, 'ก่อนหน้า')
      ]),

      React.createElement('button', {
        key: 'fc-flip',
        onClick: () => setFlipped(f => !f),
        className: 'px-4 py-2 rounded-xl text-xs sm:text-sm font-heading font-semibold bg-pink-500 hover:bg-pink-600 text-white shadow-xs'
      }, flipped ? 'พลิกกลับ' : 'ดูเฉลย (Space)'),

      React.createElement('button', {
        key: 'fc-next',
        disabled: idx >= cards.length - 1,
        onClick: () => { setIdx(i => Math.min(cards.length - 1, i + 1)); setFlipped(false); },
        className: 'px-4 py-2 rounded-xl text-xs sm:text-sm font-heading font-medium border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-1'
      }, [
        React.createElement('span', null, 'ถัดไป'),
        React.createElement(Icons.ChevronRight, { size: 16 })
      ])
    ])
  ]));
}

if (typeof window !== 'undefined') {
  window.FlashcardsModal = FlashcardsModal;
}
