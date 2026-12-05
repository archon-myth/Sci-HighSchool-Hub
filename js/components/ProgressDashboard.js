// ==========================================
// ProgressDashboard Component
// Learning Analytics, Subject Breakdown, Quiz Score History & LocalStorage Reset
// ==========================================

function ProgressDashboard({
  allLessons,
  readLessons,
  quizScores,
  quizHistory = {},
  bookmarks = [],
  onExportProgress,
  onImportProgress,
  onResetProgress,
  onSelectLesson,
  onStartQuiz
}) {
  const fileInputRef = React.useRef(null);
  const totalLessons = allLessons.length; // 27
  const readCount = readLessons.length;
  const overallPercentage = totalLessons > 0 ? Math.round((readCount / totalLessons) * 100) : 0;

  // Quizzes statistics
  const quizEntries = Object.values(quizScores);
  const totalQuizzesTaken = quizEntries.length;
  const avgQuizScore = totalQuizzesTaken > 0
    ? Math.round(quizEntries.reduce((acc, curr) => acc + curr.percentage, 0) / totalQuizzesTaken)
    : 0;

  // Subject breakdown calculation
  const getSubjectProgress = (subjectKey) => {
    const subjectLessons = allLessons.filter(l => l.subject === subjectKey);
    const completed = subjectLessons.filter(l => readLessons.includes(l.id)).length;
    const total = subjectLessons.length;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, pct };
  };

  const bioProgress = getSubjectProgress('biology');
  const chemProgress = getSubjectProgress('chemistry');
  const physProgress = getSubjectProgress('physics');
  const earthProgress = getSubjectProgress('earth-space');

  const subjectsData = [
    { name: 'ชีววิทยา', key: 'biology', data: bioProgress, color: 'bg-emerald-500', barBg: 'bg-emerald-100 dark:bg-emerald-950', icon: Icons.Leaf },
    { name: 'เคมี', key: 'chemistry', data: chemProgress, color: 'bg-purple-500', barBg: 'bg-purple-100 dark:bg-purple-950', icon: Icons.Flask },
    { name: 'ฟิสิกส์', key: 'physics', data: physProgress, color: 'bg-blue-500', barBg: 'bg-blue-100 dark:bg-blue-950', icon: Icons.Zap },
    { name: 'โลก ดาราศาสตร์ และอวกาศ', key: 'earth-space', data: earthProgress, color: 'bg-amber-500', barBg: 'bg-amber-100 dark:bg-amber-950', icon: Icons.Globe }
  ];

  const handleConfirmReset = () => {
    if (window.confirm('คุณแน่ใจหรือไม่ว่าต้องการรีเซ็ตข้อมูลความก้าวหน้าและประวัติคะแนนทั้งหมด? (การดำเนินการนี้ไม่สามารถยกเลิกได้)')) {
      onResetProgress();
    }
  };

  return React.createElement('div', {
    className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10'
  }, [
    // Header & Reset Button
    React.createElement('div', {
      key: 'dash-header',
      className: 'flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8'
    }, [
      React.createElement('div', null, [
        React.createElement('div', {
          className: 'inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300 mb-2'
        }, [
          React.createElement(Icons.Activity, { size: 14 }),
          React.createElement('span', null, 'แดชบอร์ดติดตามการเรียนรู้ส่วนบุคคล')
        ]),
        React.createElement('h2', {
          className: 'font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight'
        }, 'บันทึกความก้าวหน้าในการเรียน'),
        React.createElement('p', {
          className: 'text-sm text-slate-500 dark:text-slate-400 font-light mt-1'
        }, 'ข้อมูลทั้งหมดถูกบันทึกอัตโนมัติในเบราว์เซอร์ของคุณผ่านระบบ LocalStorage เพื่อให้กลับมาเรียนต่อได้ทุกเมื่อ')
      ]),

      React.createElement('div', {
        key: 'dash-actions',
        className: 'flex flex-wrap items-center gap-2 self-start sm:self-auto'
      }, [
        onExportProgress && React.createElement('button', {
          key: 'export-btn',
          onClick: onExportProgress,
          className: 'px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 font-heading text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors'
        }, [
          React.createElement(Icons.Share2, { size: 15 }),
          React.createElement('span', null, 'Export JSON')
        ]),

        onImportProgress && React.createElement('button', {
          key: 'import-btn',
          onClick: () => fileInputRef.current && fileInputRef.current.click(),
          className: 'px-3.5 py-2.5 rounded-xl border border-blue-300 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50 font-heading text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-colors'
        }, [
          React.createElement(Icons.BookOpen, { size: 15 }),
          React.createElement('span', null, 'Import JSON')
        ]),

        onImportProgress && React.createElement('input', {
          key: 'import-file',
          ref: fileInputRef,
          type: 'file',
          accept: 'application/json,.json',
          className: 'hidden',
          onChange: (e) => {
            const file = e.target.files && e.target.files[0];
            if (file) {
              onImportProgress(file);
              e.target.value = '';
            }
          }
        }),

        React.createElement('button', {
          key: 'reset-btn',
          onClick: handleConfirmReset,
          className: 'px-4 py-2.5 rounded-xl border border-rose-300 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/50 font-heading text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors'
        }, [
          React.createElement(Icons.RefreshCw, { size: 16 }),
          React.createElement('span', null, 'รีเซ็ตข้อมูลทั้งหมด')
        ])
      ])
    ]),

    // Top 4 Metrics Cards
    React.createElement('div', {
      key: 'metric-cards',
      className: 'grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8'
    }, [
      { label: 'บทเรียนที่อ่านแล้ว', val: `${readCount} / ${totalLessons}`, sub: `คิดเป็น ${overallPercentage}% ของทั้งหมด`, icon: Icons.BookOpen, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/60 dark:text-blue-400' },
      { label: 'ความก้าวหน้าโดยรวม', val: `${overallPercentage}%`, sub: `${totalLessons - readCount} บทเรียนที่ยังไม่ได้อ่าน`, icon: Icons.Activity, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400' },
      { label: 'แบบทดสอบที่ทำแล้ว', val: `${totalQuizzesTaken} / ${totalLessons}`, sub: `ทำไปแล้ว ${totalQuizzesTaken * 5} ข้อ`, icon: Icons.HelpCircle, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/60 dark:text-purple-400' },
      { label: 'คะแนนควิซเฉลี่ย', val: totalQuizzesTaken > 0 ? `${avgQuizScore}%` : '-', sub: totalQuizzesTaken > 0 ? 'จากแบบทดสอบที่ทำทั้งหมด' : 'ยังไม่มีประวัติการทำควิซ', icon: Icons.Award, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-400' }
    ].map((m, i) => React.createElement('div', {
      key: i,
      className: 'p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs flex flex-col justify-between hover-lift'
    }, [
      React.createElement('div', { className: 'flex items-center justify-between mb-3' }, [
        React.createElement('span', { className: 'text-xs text-slate-500 dark:text-slate-400 font-medium' }, m.label),
        React.createElement('div', { className: `p-2 rounded-xl ${m.color}` }, React.createElement(m.icon, { size: 18 }))
      ]),
      React.createElement('div', null, [
        React.createElement('div', { className: 'font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white' }, m.val),
        React.createElement('div', { className: 'text-xs text-slate-500 dark:text-slate-400 mt-1' }, m.sub)
      ])
    ]))),

    // Big Overall Progress Bar
    React.createElement('div', {
      key: 'overall-progress-box',
      className: 'p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs mb-8'
    }, [
      React.createElement('div', { className: 'flex items-center justify-between mb-3' }, [
        React.createElement('h3', { className: 'font-heading font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2' }, [
          React.createElement(Icons.Sparkles, { size: 20, className: 'text-amber-500' }),
          React.createElement('span', null, 'ความสำเร็จตามเป้าหมายการเรียนรู้วิทยาศาสตร์ ม.ปลาย (ม.4–ม.6)')
        ]),
        React.createElement('span', { className: 'font-mono font-bold text-xl text-blue-600 dark:text-blue-400' }, `${overallPercentage}%`)
      ]),
      React.createElement('div', {
        className: 'w-full h-4 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden'
      }, React.createElement('div', {
        className: 'h-full bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 transition-all duration-500 rounded-full',
        style: { width: `${overallPercentage}%` }
      })),
      React.createElement('div', {
        className: 'mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400'
      }, [
        React.createElement('span', null, 'เริ่มต้นเรียนรู้'),
        React.createElement('span', null, `อ่านสำเร็จ ${readCount} จาก ${totalLessons} บทเรียนมาตรฐาน สสวท.`)
      ])
    ]),

    // 4 Subjects Progress Breakdown
    React.createElement('div', {
      key: 'subjects-breakdown',
      className: 'grid grid-cols-1 md:grid-cols-2 gap-5 mb-8'
    }, subjectsData.map(sub => React.createElement('div', {
      key: sub.key,
      className: 'p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs hover-lift'
    }, [
      React.createElement('div', { className: 'flex items-center justify-between mb-3' }, [
        React.createElement('div', { className: 'flex items-center gap-2.5' }, [
          React.createElement('div', { className: `p-2 rounded-xl text-white ${sub.color}` }, React.createElement(sub.icon, { size: 18 })),
          React.createElement('span', { className: 'font-heading font-bold text-base text-slate-900 dark:text-white' }, sub.name)
        ]),
        React.createElement('span', { className: 'font-mono text-sm font-bold text-slate-700 dark:text-slate-300' }, `${sub.data.completed} / ${sub.data.total} บท (${sub.data.pct}%)`)
      ]),
      React.createElement('div', {
        className: `w-full h-3 rounded-full ${sub.barBg} overflow-hidden`
      }, React.createElement('div', {
        className: `h-full ${sub.color} transition-all duration-500 rounded-full`,
        style: { width: `${sub.data.pct}%` }
      }))
    ]))),

    // Recent Quiz History Table
    React.createElement('div', {
      key: 'quiz-history-table',
      className: 'p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs'
    }, [
      React.createElement('h3', {
        className: 'font-heading font-bold text-lg text-slate-900 dark:text-white mb-4 flex items-center gap-2'
      }, [
        React.createElement(Icons.Award, { size: 20, className: 'text-purple-600' }),
        React.createElement('span', null, 'ประวัติผลการทดสอบล่าสุด (Quiz History)')
      ]),

      totalQuizzesTaken > 0 ? (
        React.createElement('div', { className: 'overflow-x-auto' }, [
          React.createElement('table', {
            className: 'min-w-full divide-y divide-slate-200 dark:divide-slate-700 text-left text-xs sm:text-sm'
          }, [
            React.createElement('thead', {
              className: 'bg-slate-50 dark:bg-slate-800/80 font-heading text-slate-600 dark:text-slate-300'
            }, React.createElement('tr', null, [
              React.createElement('th', { className: 'p-3' }, 'บทเรียน'),
              React.createElement('th', { className: 'p-3' }, 'ล่าสุด / สูงสุด'),
              React.createElement('th', { className: 'p-3' }, 'เปอร์เซ็นต์'),
              React.createElement('th', { className: 'p-3' }, 'จำนวนครั้ง'),
              React.createElement('th', { className: 'p-3' }, 'ระดับผลสัมฤทธิ์'),
              React.createElement('th', { className: 'p-3 text-right' }, 'การดำเนินการ')
            ])),
            React.createElement('tbody', {
              className: 'divide-y divide-slate-100 dark:divide-slate-700/60'
            }, quizEntries.map((rec, i) => {
              const attempts = quizHistory[rec.lessonId] || [rec];
              const bestPct = Math.max(...attempts.map(a => a.percentage || 0));
              return React.createElement('tr', {
                key: i,
                className: 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
              }, [
                React.createElement('td', { className: 'p-3 font-medium text-slate-900 dark:text-white' }, rec.lessonTitle),
                React.createElement('td', { className: 'p-3 font-mono font-bold' }, `${rec.score} / ${rec.total}`),
                React.createElement('td', { className: 'p-3 font-mono font-bold text-blue-600 dark:text-blue-400' }, `${rec.percentage}% (สูงสุด ${bestPct}%)`),
                React.createElement('td', { className: 'p-3 font-mono text-slate-500 dark:text-slate-400' }, `${attempts.length} ครั้ง`),
                React.createElement('td', { className: 'p-3' }, [
                  React.createElement('span', {
                    className: `text-xs px-2.5 py-0.5 rounded-full font-heading font-semibold ${
                      rec.percentage >= 80 ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                    }`
                  }, rec.percentage >= 80 ? 'ยอดเยี่ยม 🏆' : 'ผ่านเกณฑ์ 🌟')
                ]),
                React.createElement('td', { className: 'p-3 text-right' }, [
                  React.createElement('button', {
                    onClick: () => onStartQuiz(rec.lessonId),
                    className: 'text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 font-semibold underline'
                  }, 'ทำซ้ำ')
                ])
              ]);
            }))
          ])
        ])
      ) : (
        React.createElement('div', {
          className: 'text-center py-10 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700'
        }, [
          React.createElement(Icons.HelpCircle, { size: 36, className: 'mx-auto text-slate-400 mb-2' }),
          React.createElement('p', { className: 'text-sm text-slate-500 dark:text-slate-400 font-medium' }, 'ยังไม่มีประวัติการทำแบบทดสอบ'),
          React.createElement('p', { className: 'text-xs text-slate-400 dark:text-slate-500 mt-1' }, 'เลือกบทเรียนที่ต้องการเพื่อเริ่มทำแบบทดสอบวัดผลสัมฤทธิ์')
        ])
      )
    ])
  ]);
}

if (typeof window !== 'undefined') {
  window.ProgressDashboard = ProgressDashboard;
}
