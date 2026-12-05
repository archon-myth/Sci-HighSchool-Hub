// ==========================================
// Hero Component
// Modern Science Hero with Real-time Search and Dynamic Counters
// ==========================================

function Hero({
  searchQuery,
  setSearchQuery,
  onExploreClick,
  onTakeQuizClick,
  stats
}) {
  const searchInputRef = React.useRef(null);

  React.useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === '/' && document.activeElement && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        if (searchInputRef.current) searchInputRef.current.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleClearSearch = () => {
    setSearchQuery('');
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  return React.createElement('section', {
    className: 'relative overflow-hidden pt-8 pb-12 sm:pt-14 sm:pb-20 border-b border-slate-200/60 dark:border-slate-800/60'
  }, [
    // Decorative subtle pink-blue two-tone background gradients
    React.createElement('div', {
      key: 'bg-glow-1',
      className: 'absolute top-0 left-1/4 -translate-x-1/2 w-full max-w-4xl h-96 bg-gradient-to-b from-pink-200/50 via-pink-100/25 to-transparent dark:from-pink-900/25 dark:via-fuchsia-950/10 dark:to-transparent pointer-events-none -z-10 blur-3xl'
    }),
    React.createElement('div', {
      key: 'bg-glow-2',
      className: 'absolute -top-16 right-4 w-96 h-96 bg-sky-300/30 dark:bg-sky-500/15 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse-glow'
    }),

    React.createElement('div', {
      key: 'hero-container',
      className: 'max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center'
    }, [
      // Top Pill Badge
      React.createElement('div', {
        key: 'hero-badge',
        className: 'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-pink-50 to-sky-50 dark:from-pink-950/60 dark:to-sky-950/60 border border-pink-200/80 dark:border-pink-800/60 text-pink-700 dark:text-sky-300 text-xs sm:text-sm font-heading font-medium mb-5 shadow-xs'
      }, [
        React.createElement(Icons.Sparkles, { size: 16, className: 'text-pink-500 dark:text-pink-400' }),
        React.createElement('span', null, `หลักสูตร สสวท. (Project 14 & SciMath) • ม.4–ม.6 หลัก+เสริม ${stats.totalLessons || 84} บทเรียน`)
      ]),

      // Main Headline
      React.createElement('h1', {
        key: 'hero-title',
        className: 'font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight sm:leading-tight mb-4'
      }, [
        React.createElement('span', { key: 'h-en', className: 'block mb-2' }, 'Explore The World of Science'),
        React.createElement('span', {
          key: 'h-th',
          className: 'bg-gradient-to-r from-pink-600 via-fuchsia-500 to-sky-500 dark:from-pink-400 dark:via-fuchsia-400 dark:to-sky-400 bg-clip-text text-transparent block text-2xl sm:text-4xl lg:text-5xl font-bold'
        }, 'ศูนย์รวมความรู้วิทยาศาสตร์ ม.ปลาย (ม.4–ม.6)')
      ]),

      // Subtitle
      React.createElement('p', {
        key: 'hero-subtitle',
        className: 'max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-300 font-light leading-relaxed mb-8'
      }, 'เรียนรู้ เข้าใจ และเตรียมพร้อมสู่การสอบ ด้วยสรุปเนื้อหาเชิงลึก สูตรคำนวณ แผนภาพ และแบบทดสอบมาตรฐานพร้อมเฉลยละเอียด'),

      // Real-time Search Box
      React.createElement('div', {
        key: 'hero-search',
        className: 'max-w-2xl mx-auto mb-8 relative'
      }, [
        React.createElement('div', {
          className: 'relative flex items-center shadow-lg shadow-pink-500/10 rounded-2xl overflow-hidden border border-pink-200 dark:border-slate-700 bg-white dark:bg-slate-800 transition-all focus-within:ring-2 focus-within:ring-pink-400 focus-within:border-sky-400'
        }, [
          React.createElement('div', {
            key: 'search-icon',
            className: 'pl-4 text-slate-400 dark:text-slate-500 flex items-center'
          }, React.createElement(Icons.Search, { size: 22 })),

          React.createElement('input', {
            key: 'search-input',
            ref: searchInputRef,
            type: 'text',
            value: searchQuery,
            onChange: (e) => setSearchQuery(e.target.value),
            placeholder: 'ค้นหาบทเรียน เช่น การสืบพันธุ์พืช, แก๊ส, SHM, คลื่น, กรดเบส, เอกภพ...',
            className: 'w-full py-3.5 sm:py-4 px-3.5 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm sm:text-base font-normal bg-transparent focus:outline-none'
          }),

          searchQuery ? React.createElement('button', {
            key: 'clear-btn',
            type: 'button',
            onClick: handleClearSearch,
            className: 'pr-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors'
          }, React.createElement(Icons.X, { size: 18 })) : React.createElement('kbd', {
            key: 'shortcut-kbd',
            className: 'hidden sm:inline-flex items-center px-2 py-0.5 mr-3 text-xs font-mono text-slate-400 bg-slate-100 dark:bg-slate-700/80 border border-slate-200 dark:border-slate-600 rounded-md'
          }, '/')
        ]),

        // Search shortcut hint
        React.createElement('div', {
          key: 'search-meta',
          className: 'flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 px-2 mt-2 font-medium'
        }, [
          React.createElement('span', null, '💡 ค้นหาได้จากชื่อบทเรียน, สาขาวิชา, สูตร, หรือคำศัพท์วิทยาศาสตร์'),
          searchQuery && React.createElement('span', {
            className: 'text-blue-600 dark:text-blue-400 font-semibold'
          }, `กำลังค้นหา: "${searchQuery}"`)
        ])
      ]),

      // Action Buttons
      React.createElement('div', {
        key: 'hero-buttons',
        className: 'flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-10'
      }, [
        React.createElement('button', {
          key: 'btn-explore',
          onClick: onExploreClick,
          className: 'px-6 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-sky-500 hover:from-pink-600 hover:to-sky-600 text-white font-heading font-medium text-sm sm:text-base shadow-md shadow-pink-500/25 hover:shadow-lg hover:shadow-sky-500/30 transition-all flex items-center gap-2 group'
        }, [
          React.createElement('span', null, 'สำรวจบทเรียนทั้งหมด'),
          React.createElement(Icons.ArrowRight, { size: 18, className: 'group-hover:translate-x-1 transition-transform' })
        ]),

        React.createElement('button', {
          key: 'btn-quiz',
          onClick: onTakeQuizClick,
          className: 'px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-heading font-medium text-sm sm:text-base border border-slate-300 dark:border-slate-700 transition-all flex items-center gap-2'
        }, [
          React.createElement(Icons.HelpCircle, { size: 18, className: 'text-amber-500' }),
          React.createElement('span', null, `ทำแบบทดสอบวัดระดับ (${(stats.totalLessons || 84) * 5} ข้อ)`)
        ])
      ]),

      // Stats Bar Cards
      React.createElement('div', {
        key: 'hero-stats',
        className: 'grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto'
      }, [
        { label: 'สาขาวิชาหลัก', val: '4 วิชา', sub: 'ชีวะ เคมี ฟิสิกส์ โลกอวกาศ', icon: Icons.Atom, color: 'text-blue-600 dark:text-blue-400' },
        { label: 'บทเรียนมาตรฐาน', val: `${stats.totalLessons || 84} บท`, sub: 'ม.4–ม.6 วิชาหลัก & เพิ่มเติม', icon: Icons.BookOpen, color: 'text-emerald-600 dark:text-emerald-400' },
        { label: 'คลังแบบทดสอบ', val: `${(stats.totalLessons || 84) * 5} ข้อ`, sub: 'พร้อมเฉลยอธิบายละเอียด', icon: Icons.HelpCircle, color: 'text-purple-600 dark:text-purple-400' },
        { label: 'หลักสูตรอ้างอิง', val: 'สสวท.', sub: 'Project 14 & SciMath', icon: Icons.Award, color: 'text-amber-600 dark:text-amber-400' }
      ].map((st, i) => React.createElement('div', {
        key: i,
        className: 'p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 shadow-xs flex items-center gap-3 text-left hover-lift'
      }, [
        React.createElement('div', {
          key: 'st-icon',
          className: `p-2.5 rounded-xl bg-slate-100 dark:bg-slate-700/60 ${st.color}`
        }, React.createElement(st.icon, { size: 20 })),
        React.createElement('div', { key: 'st-text' }, [
          React.createElement('div', {
            className: 'font-heading font-bold text-slate-900 dark:text-white text-base sm:text-lg'
          }, st.val),
          React.createElement('div', {
            className: 'text-xs text-slate-500 dark:text-slate-400 font-medium'
          }, st.label)
        ])
      ])))
    ])
  ]);
}

if (typeof window !== 'undefined') {
  window.Hero = Hero;
}
