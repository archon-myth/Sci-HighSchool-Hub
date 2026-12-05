// ==========================================
// SubjectFilter Component
// 4 Distinct Science Categories with Dedicated Colors & Counters
// ==========================================

function SubjectFilter({
  selectedSubject,
  setSelectedSubject,
  selectedSemester,
  setSelectedSemester,
  selectedGrade = 'all',
  setSelectedGrade,
  selectedTrack = 'all',
  setSelectedTrack,
  selectedStatus = 'all',
  setSelectedStatus,
  onlyBookmarked = false,
  setOnlyBookmarked,
  bookmarkCount = 0,
  totalMatchingLessons,
  onResetFilters
}) {
  const [showMoreFilters, setShowMoreFilters] = React.useState(false);
  const hubStats = (typeof window !== 'undefined' && typeof window.getHubStats === 'function') ? window.getHubStats() : null;
  const sc = (hubStats && hubStats.subjectCounts) || { biology: 10, chemistry: 5, physics: 6, 'earth-space': 6 };
  const totalAll = (hubStats && hubStats.totalLessons) || 84;
  const t1Count = (hubStats && hubStats.term1Count) || 0;
  const t2Count = (hubStats && hubStats.term2Count) || 0;

  const subjects = [
    {
      id: 'all',
      nameTh: 'ทุกสาขาวิชา',
      nameEn: 'All Science Fields',
      icon: Icons.Atom,
      count: totalAll,
      colorClass: 'border-pink-400 bg-gradient-to-r from-pink-50 to-sky-50 text-pink-700 dark:from-pink-950/70 dark:to-sky-950/70 dark:text-sky-300 dark:border-pink-500',
      activeGradient: 'from-pink-500 to-sky-500 text-white'
    },
    {
      id: 'biology',
      nameTh: 'ชีววิทยา',
      nameEn: 'Biology',
      icon: Icons.Leaf,
      count: sc.biology || 0,
      colorClass: 'border-emerald-500 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-600',
      activeGradient: 'from-emerald-600 to-teal-700 text-white'
    },
    {
      id: 'chemistry',
      nameTh: 'เคมี',
      nameEn: 'Chemistry',
      icon: Icons.Flask,
      count: sc.chemistry || 0,
      colorClass: 'border-purple-500 bg-purple-50 text-purple-800 dark:bg-purple-950/70 dark:text-purple-300 dark:border-purple-600',
      activeGradient: 'from-purple-600 to-indigo-700 text-white'
    },
    {
      id: 'physics',
      nameTh: 'ฟิสิกส์',
      nameEn: 'Physics',
      icon: Icons.Zap,
      count: sc.physics || 0,
      colorClass: 'border-blue-500 bg-blue-50 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300 dark:border-blue-600',
      activeGradient: 'from-blue-600 to-cyan-700 text-white'
    },
    {
      id: 'earth-space',
      nameTh: 'โลก ดาราศาสตร์ และอวกาศ',
      nameEn: 'Earth, Astronomy & Space',
      icon: Icons.Globe,
      count: sc['earth-space'] || 0,
      colorClass: 'border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-600',
      activeGradient: 'from-amber-600 to-rose-700 text-white'
    }
  ];

  return React.createElement('div', {
    id: 'lessons-section',
    className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'
  }, [
    // Header & Quick Filters Bar
    React.createElement('div', {
      key: 'filter-header',
      className: 'flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6'
    }, [
      React.createElement('div', { key: 'filter-title' }, [
        React.createElement('h2', {
          className: 'font-heading text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5'
        }, [
          React.createElement(Icons.BookOpen, { size: 28, className: 'text-pink-500 dark:text-sky-400' }),
          React.createElement('span', null, 'หมวดหมู่บทเรียน')
        ]),
        React.createElement('p', {
          className: 'text-sm text-slate-500 dark:text-slate-400 mt-1'
        }, `พบบทเรียนทั้งหมด ${totalMatchingLessons} บทเรียนที่ตรงกับเงื่อนไข`)
      ]),

      // Semester Filter Buttons
      React.createElement('div', {
        key: 'semester-toggle-group',
        className: 'flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 self-start sm:self-auto'
      }, [
        { id: 'all', label: `ทั้งหมด (${totalAll} บท)` },
        { id: '1', label: `ภาคเรียนที่ 1 (${t1Count} บท)` },
        { id: '2', label: `ภาคเรียนที่ 2 (${t2Count} บท)` }
      ].map(sem => {
        const isSelected = selectedSemester === sem.id;
        return React.createElement('button', {
          key: sem.id,
          onClick: () => setSelectedSemester(sem.id),
          className: `px-3 py-1.5 rounded-lg text-xs sm:text-sm font-heading font-medium transition-all ${
            isSelected
              ? 'bg-white dark:bg-slate-700 text-blue-700 dark:text-blue-300 shadow-xs font-semibold'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`
        }, sem.label);
      }))
    ]),

    // Mobile Toggle for Extra Filters (Grade / Track / Bookmark)
    React.createElement('div', {
      key: 'mobile-filter-toggle-row',
      className: 'sm:hidden flex items-center justify-between gap-2 mb-3'
    }, [
      React.createElement('button', {
        key: 'btn-toggle-extra-filters',
        type: 'button',
        onClick: () => setShowMoreFilters(prev => !prev),
        className: 'px-3 py-1.5 rounded-xl text-xs font-heading font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-1.5 shadow-xs'
      }, [
        React.createElement(Icons.Search, { size: 14, className: 'text-pink-500' }),
        React.createElement('span', null, showMoreFilters ? 'ซ่อนตัวกรองเพิ่มเติม ▲' : 'ตัวกรองระดับชั้น / หลักสูตร / บุ๊กมาร์ก ▾')
      ]),
      onResetFilters && (selectedSubject !== 'all' || selectedSemester !== 'all' || selectedGrade !== 'all' || selectedTrack !== 'all' || selectedStatus !== 'all' || onlyBookmarked) && React.createElement('button', {
        key: 'mobile-quick-reset',
        onClick: onResetFilters,
        className: 'px-2.5 py-1.5 rounded-xl text-xs font-heading font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800'
      }, 'ล้าง')
    ]),

    // Grade, Track & Bookmark Filter Bar
    React.createElement('div', {
      key: 'grade-track-bar',
      className: `${showMoreFilters ? 'flex' : 'hidden sm:flex'} flex-wrap items-center justify-between gap-3 mb-6 p-3 rounded-2xl bg-slate-50/90 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80`
    }, [
      React.createElement('div', {
        key: 'grade-track-groups',
        className: 'flex flex-wrap items-center gap-3'
      }, [
        // Grade Selector
        setSelectedGrade && React.createElement('div', {
          key: 'grade-group',
          className: 'flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700'
        }, [
          { id: 'all', label: 'ม.ปลาย (ทั้งหมด)' },
          { id: 'm4', label: 'ม.4' },
          { id: 'm5', label: 'ม.5' },
          { id: 'm6', label: 'ม.6' }
        ].map(g => React.createElement('button', {
          key: g.id,
          onClick: () => setSelectedGrade(g.id),
          className: `px-2.5 py-1 rounded-lg text-xs font-heading font-medium transition-all ${
            selectedGrade === g.id
              ? 'bg-pink-500 text-white shadow-xs font-semibold'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`
        }, g.label))),

        // Track Selector (Core vs Elective)
        setSelectedTrack && React.createElement('div', {
          key: 'track-group',
          className: 'flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700'
        }, [
          { id: 'all', label: 'ทุกหลักสูตร' },
          { id: 'core', label: 'วิชาหลัก (พื้นฐาน)' },
          { id: 'elective', label: 'วิชาเพิ่มเติม' }
        ].map(t => React.createElement('button', {
          key: t.id,
          onClick: () => setSelectedTrack(t.id),
          className: `px-2.5 py-1 rounded-lg text-xs font-heading font-medium transition-all ${
            selectedTrack === t.id
              ? 'bg-sky-500 text-white shadow-xs font-semibold'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`
        }, t.label)))
      ]),

      // Status Selector + Bookmark Toggle + Reset Filters
      React.createElement('div', {
        key: 'right-filter-pills',
        className: 'flex items-center gap-2 flex-wrap'
      }, [
        setSelectedStatus && React.createElement('select', {
          key: 'status-select',
          value: selectedStatus,
          onChange: (e) => setSelectedStatus(e.target.value),
          'aria-label': 'กรองตามสถานะการเรียน',
          className: 'px-2.5 py-1.5 rounded-xl text-xs font-heading font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 focus:outline-none'
        }, [
          React.createElement('option', { value: 'all' }, 'สถานะ: ทั้งหมด'),
          React.createElement('option', { value: 'unread' }, 'ยังไม่อ่าน'),
          React.createElement('option', { value: 'read' }, 'อ่านแล้ว ✓'),
          React.createElement('option', { value: 'unquizzed' }, 'ยังไม่ทำควิซ'),
          React.createElement('option', { value: 'quizzed' }, 'ทำควิซแล้ว 🏆')
        ]),
        setOnlyBookmarked && React.createElement('button', {
          key: 'bookmark-filter-btn',
          onClick: () => setOnlyBookmarked(!onlyBookmarked),
          className: `px-3 py-1.5 rounded-xl text-xs font-heading font-semibold flex items-center gap-1.5 border transition-all ${
            onlyBookmarked
              ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400'
          }`
        }, [
          React.createElement(Icons.Bookmark, { size: 14 }),
          React.createElement('span', null, `ที่บุ๊กมาร์ก (${bookmarkCount})`)
        ]),

        onResetFilters && (selectedSubject !== 'all' || selectedSemester !== 'all' || selectedGrade !== 'all' || selectedTrack !== 'all' || selectedStatus !== 'all' || onlyBookmarked) && React.createElement('button', {
          key: 'reset-filter-pill',
          onClick: onResetFilters,
          className: 'px-3 py-1.5 rounded-xl text-xs font-heading font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 hover:bg-rose-100 dark:hover:bg-rose-900/50 flex items-center gap-1 transition-colors'
        }, [
          React.createElement(Icons.RefreshCw, { size: 13 }),
          React.createElement('span', null, 'ล้างตัวกรอง')
        ])
      ])
    ]),

    // 4 + 1 Subject Cards Grid
    React.createElement('div', {
      key: 'subject-cards-grid',
      className: 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-8'
    }, subjects.map(sub => {
      const isSelected = selectedSubject === sub.id;
      return React.createElement('button', {
        key: sub.id,
        onClick: () => setSelectedSubject(sub.id),
        className: `p-3.5 sm:p-4 rounded-2xl text-left border transition-all duration-200 flex flex-col justify-between hover-lift relative overflow-hidden group ${
          isSelected
            ? `bg-gradient-to-br ${sub.activeGradient} shadow-md shadow-blue-500/10 border-transparent`
            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600'
        }`
      }, [
        // Top Icon & Count
        React.createElement('div', {
          key: 'card-top',
          className: 'flex items-center justify-between w-full mb-3'
        }, [
          React.createElement('div', {
            className: `p-2 rounded-xl ${
              isSelected
                ? 'bg-white/20 text-white'
                : 'bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 group-hover:scale-110 transition-transform'
            }`
          }, React.createElement(sub.icon, { size: 20 })),

          React.createElement('span', {
            className: `text-xs font-mono font-medium px-2 py-0.5 rounded-md ${
              isSelected
                ? 'bg-white/25 text-white'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
            }`
          }, `${sub.count} บท`)
        ]),

        // Title and En
        React.createElement('div', { key: 'card-bottom' }, [
          React.createElement('div', {
            className: `font-heading font-bold text-sm sm:text-base leading-snug line-clamp-1 ${
              isSelected ? 'text-white' : 'text-slate-900 dark:text-white'
            }`
          }, sub.nameTh),
          React.createElement('div', {
            className: `text-xs truncate ${
              isSelected ? 'text-white/80' : 'text-slate-500 dark:text-slate-400'
            }`
          }, sub.nameEn)
        ])
      ]);
    }))
  ]);
}

if (typeof window !== 'undefined') {
  window.SubjectFilter = SubjectFilter;
}
