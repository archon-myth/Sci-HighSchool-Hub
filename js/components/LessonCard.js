// ==========================================
// LessonCard Component
// Beautiful Card with depth, read status, tags, and quick actions
// ==========================================

function LessonCard({
  lesson,
  isRead,
  quizResult = null,
  isBookmarked = false,
  onToggleBookmark,
  onOpenModal,
  onStartQuiz
}) {
  const getSubjectBadge = (subject) => {
    switch (subject) {
      case 'biology':
        return {
          label: 'ชีววิทยา',
          bg: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
          icon: Icons.Leaf
        };
      case 'chemistry':
        return {
          label: 'เคมี',
          bg: 'bg-purple-100 text-purple-800 dark:bg-purple-950/80 dark:text-purple-300 border-purple-200 dark:border-purple-800',
          icon: Icons.Flask
        };
      case 'physics':
        return {
          label: 'ฟิสิกส์',
          bg: 'bg-blue-100 text-blue-800 dark:bg-blue-950/80 dark:text-blue-300 border-blue-200 dark:border-blue-800',
          icon: Icons.Zap
        };
      case 'earth-space':
        return {
          label: 'โลกและอวกาศ',
          bg: 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border-amber-200 dark:border-amber-800',
          icon: Icons.Globe
        };
      default:
        return {
          label: 'วิทยาศาสตร์',
          bg: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border-slate-200',
          icon: Icons.Atom
        };
    }
  };

  const badge = getSubjectBadge(lesson.subject);

  return React.createElement('div', {
    onClick: () => onOpenModal(lesson),
    className: 'bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/90 dark:border-slate-700/80 shadow-xs hover-lift flex flex-col justify-between overflow-hidden relative group transition-all duration-200 cursor-pointer'
  }, [
    // Top Color Accent Bar
    React.createElement('div', {
      key: 'accent-bar',
      className: `h-2 w-full bg-gradient-to-r ${lesson.bannerGradient}`
    }),

    // Card Body
    React.createElement('div', {
      key: 'card-body',
      className: 'p-5 flex-1 flex flex-col justify-between'
    }, [
      React.createElement('div', { key: 'content-top' }, [
        // Badges: Subject, Grade, Track, Semester & Read status
        React.createElement('div', {
          className: 'flex items-center justify-between gap-2 mb-3'
        }, [
          React.createElement('div', {
            className: 'flex items-center gap-1.5 flex-wrap'
          }, [
            React.createElement('span', {
              className: `inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-heading font-medium border ${badge.bg}`
            }, [
              React.createElement(badge.icon, { size: 13 }),
              React.createElement('span', null, badge.label)
            ]),

            React.createElement('span', {
              className: 'text-[11px] px-2 py-0.5 rounded-md font-heading font-semibold bg-pink-50 text-pink-700 dark:bg-pink-950/60 dark:text-pink-300 border border-pink-200/70 dark:border-pink-800/60'
            }, lesson.grade === 'm4' ? 'ม.4' : lesson.grade === 'm6' ? 'ม.6' : 'ม.5'),

            React.createElement('span', {
              className: `text-[11px] px-2 py-0.5 rounded-md font-heading font-medium ${
                lesson.track === 'core'
                  ? 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300 border border-sky-200/70 dark:border-sky-800/60'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
              }`
            }, lesson.track === 'core' ? 'หลัก' : 'เสริม')
          ]),

          // Read & Quiz status indicator badges
          React.createElement('div', {
            className: 'flex items-center gap-1.5 flex-wrap justify-end'
          }, [
            isRead && React.createElement('span', {
              key: 'read-badge',
              className: 'inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800'
            }, [
              React.createElement(Icons.CheckCircle, { size: 12 }),
              React.createElement('span', null, 'อ่านแล้ว')
            ]),
            quizResult && React.createElement('span', {
              key: 'quiz-badge',
              className: `inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full font-mono font-bold border ${
                quizResult.percentage >= 80
                  ? 'bg-amber-50 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-700'
                  : quizResult.percentage >= 60
                  ? 'bg-blue-50 text-blue-700 border-blue-300 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-700'
                  : 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-700'
              }`
            }, `${quizResult.percentage >= 80 ? '🏆' : quizResult.percentage >= 60 ? '🌟' : '📝'} ${quizResult.score}/${quizResult.total}`)
          ])
        ]),

        // Lesson Title
        React.createElement('h3', {
          onClick: () => onOpenModal(lesson),
          className: 'font-heading font-bold text-lg text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 cursor-pointer transition-colors line-clamp-1 mb-1'
        }, `บทที่ ${lesson.chapterNumber} ${lesson.title}`),

        // English Title
        React.createElement('p', {
          className: 'text-xs text-slate-500 dark:text-slate-400 italic mb-3 truncate font-light'
        }, lesson.titleEn),

        // Short Description
        React.createElement('p', {
          className: 'text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed mb-4'
        }, lesson.shortDesc)
      ]),

      // Tags and Reading Time
      React.createElement('div', { key: 'content-bottom' }, [
        React.createElement('div', {
          className: 'flex flex-wrap gap-1.5 mb-4'
        }, (lesson.tags || []).slice(0, 3).map((tag, idx) => React.createElement('span', {
          key: idx,
          className: 'text-xs px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 font-mono'
        }, `#${tag}`))),

        // Estimated Read Time
        React.createElement('div', {
          className: 'flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-4'
        }, [
          React.createElement(Icons.Clock, { size: 14 }),
          React.createElement('span', null, `เวลาอ่านประมาณ ${lesson.readTime}`)
        ]),

        // Card Action Buttons
        React.createElement('div', {
          className: 'pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center gap-2'
        }, [
          React.createElement('button', {
            key: 'btn-read-more',
            onClick: (e) => { e.stopPropagation(); onOpenModal(lesson); },
            className: 'flex-1 py-2 px-3 rounded-xl bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/60 dark:hover:bg-blue-900/60 text-blue-700 dark:text-blue-300 font-heading text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors'
          }, [
            React.createElement('span', null, 'อ่านเนื้อหา'),
            React.createElement(Icons.ChevronRight, { size: 16 })
          ]),

          React.createElement('button', {
            key: 'btn-take-quiz',
            onClick: (e) => { e.stopPropagation(); onStartQuiz(lesson.id); },
            title: 'ทำแบบทดสอบประจำบทนี้ (5 ข้อ)',
            className: 'py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-heading text-xs sm:text-sm font-medium flex items-center justify-center gap-1 transition-colors'
          }, [
            React.createElement(Icons.HelpCircle, { size: 16, className: 'text-amber-500' }),
            React.createElement('span', { className: 'hidden sm:inline' }, 'ทำควิซ')
          ]),

          onToggleBookmark && React.createElement('button', {
            key: 'btn-bookmark-card',
            onClick: (e) => { e.stopPropagation(); onToggleBookmark(lesson.id); },
            title: isBookmarked ? 'นำออกจากบุ๊กมาร์ก' : 'บันทึกบุ๊กมาร์ก',
            'aria-label': isBookmarked ? 'นำออกจากบุ๊กมาร์ก' : 'บันทึกบุ๊กมาร์ก',
            className: `p-2 rounded-xl border transition-colors ${
              isBookmarked
                ? 'bg-amber-50 border-amber-300 text-amber-600 dark:bg-amber-950/60 dark:border-amber-700 dark:text-amber-400'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 hover:text-amber-500 hover:border-amber-300'
            }`
          }, React.createElement(Icons.Bookmark, { size: 16 }))
        ])
      ])
    ])
  ]);
}

if (typeof window !== 'undefined') {
  window.LessonCard = LessonCard;
}
