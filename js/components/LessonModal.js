// ==========================================
// LessonModal Component
// Full-detail Academic Drawer with All 9 Curriculum Sections, KaTeX & Audio-visual elements
// ==========================================

function LessonModal({
  lesson,
  isOpen,
  onClose,
  isRead,
  onToggleRead,
  isBookmarked = false,
  onToggleBookmark,
  onStartQuiz,
  onSelectLesson,
  allLessons,
  onShare
}) {
  const modalBodyRef = React.useRef(null);

  React.useEffect(() => {
    if (modalBodyRef.current) {
      modalBodyRef.current.scrollTop = 0;
    }
  }, [lesson && lesson.id]);

  React.useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !lesson) return null;

  // Render LaTeX math string with KaTeX
  const renderMath = (latex) => {
    if (typeof katex !== 'undefined') {
      try {
        const html = katex.renderToString(latex, {
          displayMode: true,
          throwOnError: false
        });
        return React.createElement('div', {
          dangerouslySetInnerHTML: { __html: html }
        });
      } catch (err) {
        return React.createElement('code', { className: 'font-mono text-sm block' }, latex);
      }
    }
    return React.createElement('code', { className: 'font-mono text-sm block' }, latex);
  };

  // Find previous and next lessons
  const currentIndex = allLessons.findIndex(l => l.id === lesson.id);
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

  return React.createElement('div', {
    className: 'fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-0 sm:p-4 md:p-6 animate-fade-in'
  }, [
    // Modal Container
    React.createElement('div', {
      key: 'modal-container',
      className: 'bg-white dark:bg-slate-900 rounded-none sm:rounded-3xl max-w-4xl w-full h-full sm:h-auto max-h-screen sm:max-h-[92vh] flex flex-col shadow-2xl border-0 sm:border border-slate-200 dark:border-slate-800 overflow-hidden relative'
    }, [
      // Modal Header with Banner Gradient
      React.createElement('div', {
        key: 'modal-header',
        className: `relative p-6 sm:p-8 bg-gradient-to-r ${lesson.bannerGradient} text-white flex-shrink-0`
      }, [
        // Top row: Badges and Close button
        React.createElement('div', {
          className: 'flex items-center justify-between gap-3 mb-3'
        }, [
          React.createElement('div', {
            className: 'flex items-center gap-2 flex-wrap'
          }, [
            React.createElement('span', {
              className: 'px-3 py-1 rounded-full text-xs font-heading font-semibold bg-white/20 text-white backdrop-blur-md'
            }, lesson.subjectName),
            React.createElement('span', {
              className: 'px-2.5 py-1 rounded-full text-xs font-mono bg-black/20 text-white/90'
            }, `ภาคเรียนที่ ${lesson.semester}`),
            React.createElement('span', {
              className: 'px-2.5 py-1 rounded-full text-xs font-mono bg-black/20 text-white/90'
            }, `บทที่ ${lesson.chapterNumber}`)
          ]),

          React.createElement('button', {
            onClick: onClose,
            'aria-label': 'ปิดหน้าต่าง',
            className: 'p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors'
          }, React.createElement(Icons.X, { size: 20 }))
        ]),

        // Main Title
        React.createElement('h2', {
          className: 'font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-1 leading-snug'
        }, lesson.title),

        React.createElement('p', {
          className: 'text-sm sm:text-base text-white/80 font-light italic mb-4'
        }, lesson.titleEn),

        // Action Toolbar: Mark as Read & Take Quiz
        React.createElement('div', {
          className: 'flex flex-wrap items-center gap-2.5 pt-2'
        }, [
          React.createElement('button', {
            key: 'btn-toggle-read',
            onClick: () => onToggleRead(lesson.id),
            className: `px-4 py-2 rounded-xl text-xs sm:text-sm font-heading font-medium flex items-center gap-2 transition-all shadow-xs ${
              isRead
                ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                : 'bg-white/20 hover:bg-white/30 text-white backdrop-blur-md'
            }`
          }, [
            React.createElement(Icons.CheckCircle, { size: 16 }),
            React.createElement('span', null, isRead ? 'อ่านจบแล้ว (คลิกเพื่อยกเลิก)' : 'ทำเครื่องหมายว่าอ่านแล้ว')
          ]),

          React.createElement('button', {
            key: 'btn-modal-quiz',
            onClick: () => {
              onClose();
              onStartQuiz(lesson.id);
            },
            className: 'px-4 py-2 rounded-xl text-xs sm:text-sm font-heading font-medium bg-amber-500 hover:bg-amber-600 text-slate-900 flex items-center gap-2 shadow-xs transition-colors'
          }, [
            React.createElement(Icons.HelpCircle, { size: 16 }),
            React.createElement('span', null, 'ทำแบบทดสอบบทนี้ (5 ข้อ)')
          ]),

          onShare && React.createElement('button', {
            key: 'btn-modal-share',
            onClick: () => onShare(lesson),
            className: 'px-4 py-2 rounded-xl text-xs sm:text-sm font-heading font-medium bg-white/20 hover:bg-white/30 text-white backdrop-blur-md flex items-center gap-2 shadow-xs transition-colors'
          }, [
            React.createElement(Icons.Share2, { size: 16 }),
            React.createElement('span', null, 'แชร์บทเรียนนี้')
          ]),

          onToggleBookmark && React.createElement('button', {
            key: 'btn-modal-bookmark',
            onClick: () => onToggleBookmark(lesson.id),
            className: `px-4 py-2 rounded-xl text-xs sm:text-sm font-heading font-medium flex items-center gap-2 shadow-xs transition-colors ${
              isBookmarked
                ? 'bg-amber-400 text-slate-900 hover:bg-amber-300'
                : 'bg-white/20 hover:bg-white/30 text-white backdrop-blur-md'
            }`
          }, [
            React.createElement(Icons.Bookmark, { size: 16 }),
            React.createElement('span', null, isBookmarked ? 'บุ๊กมาร์กแล้ว' : 'บุ๊กมาร์ก')
          ])
        ])
      ]),

      // Scrollable Modal Body: 9 Sections
      React.createElement('div', {
        key: 'modal-body',
        ref: modalBodyRef,
        className: 'overflow-y-auto p-4 sm:p-8 space-y-8 flex-1 text-slate-700 dark:text-slate-300'
      }, [
        // Quick-Jump Table of Contents (horizontally scrollable on mobile)
        React.createElement('nav', {
          key: 'modal-toc',
          'aria-label': 'สารบัญบทเรียน',
          className: 'flex flex-nowrap overflow-x-auto sm:flex-wrap items-center gap-1.5 p-2.5 sm:p-3 rounded-2xl bg-slate-100/80 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 text-xs'
        }, [
          { id: 'sec-overview', label: '1. ภาพรวม' },
          { id: 'sec-objectives', label: '2. จุดประสงค์' },
          { id: 'sec-content', label: '3. เนื้อหาหลัก' },
          { id: 'sec-vocab', label: '4. คำศัพท์' },
          ...(lesson.formulas && lesson.formulas.length > 0 ? [{ id: 'sec-formulas', label: '5. สูตร' }] : []),
          ...(lesson.variables && lesson.variables.length > 0 ? [{ id: 'sec-variables', label: '6. ตัวแปร' }] : []),
          { id: 'sec-apps', label: '7. ประยุกต์ใช้' },
          { id: 'sec-tips', label: '8. เทคนิคข้อสอบ' },
          { id: 'sec-refs', label: '9. อ้างอิง' }
        ].map(item => React.createElement('button', {
          key: item.id,
          type: 'button',
          onClick: () => {
            const el = document.getElementById(item.id);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          },
          className: 'shrink-0 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-pink-600 dark:hover:text-sky-400 border border-slate-200/80 dark:border-slate-700 font-heading font-medium transition-colors'
        }, item.label))),

        // 1. ภาพรวมของบทเรียน (Overview)
        React.createElement('section', { key: 'sec-overview', id: 'sec-overview' }, [
          React.createElement('h3', {
            className: 'font-heading text-lg font-bold flex items-center gap-2 mb-2 text-pink-600 dark:text-sky-400'
          }, [
            React.createElement(Icons.BookOpen, { size: 20 }),
            React.createElement('span', null, '1. ภาพรวมของบทเรียน (Overview)')
          ]),
          React.createElement('p', {
            className: 'text-sm sm:text-base leading-relaxed bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700/60'
          }, lesson.overview)
        ]),

        // 2. จุดประสงค์การเรียนรู้ (Objectives)
        React.createElement('section', { key: 'sec-objectives', id: 'sec-objectives' }, [
          React.createElement('h3', {
            className: 'font-heading text-lg font-bold flex items-center gap-2 mb-3 text-pink-600 dark:text-sky-400'
          }, [
            React.createElement(Icons.CheckCircle, { size: 20 }),
            React.createElement('span', null, '2. จุดประสงค์การเรียนรู้ (Learning Objectives)')
          ]),
          React.createElement('ul', {
            className: 'space-y-2'
          }, (lesson.objectives || []).map((obj, i) => React.createElement('li', {
            key: i,
            className: 'flex items-start gap-2.5 text-sm sm:text-base'
          }, [
            React.createElement('span', {
              className: 'w-5 h-5 rounded-full bg-gradient-to-r from-pink-500 to-sky-500 text-white flex items-center justify-center text-xs font-mono flex-shrink-0 mt-0.5'
            }, i + 1),
            React.createElement('span', null, obj)
          ])))
        ]),

        // 3. สรุปเนื้อหาสำคัญ (Key Content)
        React.createElement('section', { key: 'sec-content', id: 'sec-content' }, [
          React.createElement('h3', {
            className: 'font-heading text-lg font-bold flex items-center gap-2 mb-3 text-pink-600 dark:text-sky-400'
          }, [
            React.createElement(Icons.Sparkles, { size: 20 }),
            React.createElement('span', null, '3. สรุปเนื้อหาสำคัญ (Key Concepts & Theories)')
          ]),
          React.createElement('div', {
            className: 'prose-science bg-white dark:bg-slate-800/40 p-5 sm:p-6 rounded-2xl border border-pink-100 dark:border-slate-700/80 leading-relaxed text-sm sm:text-base'
          }, window.RichText ? window.RichText.block(lesson.keyContent) : lesson.keyContent)
        ]),

        // 4. คำศัพท์ทางวิทยาศาสตร์ (Vocabulary)
        React.createElement('section', { key: 'sec-vocab', id: 'sec-vocab' }, [
          React.createElement('h3', {
            className: 'font-heading text-lg font-bold flex items-center gap-2 mb-3 text-pink-600 dark:text-sky-400'
          }, [
            React.createElement(Icons.Bookmark, { size: 20 }),
            React.createElement('span', null, '4. คำศัพท์ทางวิทยาศาสตร์ (Scientific Vocabulary)')
          ]),
          React.createElement('div', {
            className: 'grid grid-cols-1 sm:grid-cols-2 gap-3'
          }, (lesson.vocabulary || []).map((voc, i) => React.createElement('div', {
            key: i,
            className: 'p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700'
          }, [
            React.createElement('div', {
              className: 'flex items-baseline justify-between gap-2 mb-1'
            }, [
              React.createElement('span', {
                className: 'font-heading font-bold text-sm text-slate-900 dark:text-white'
              }, voc.term),
              React.createElement('span', {
                className: 'text-xs text-blue-600 dark:text-blue-400 font-mono italic'
              }, voc.english)
            ]),
            React.createElement('p', {
              className: 'text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-normal'
            }, voc.definition)
          ])))
        ]),

        // 5. สูตรและสมการที่สำคัญ (Formulas)
        lesson.formulas && lesson.formulas.length > 0 && React.createElement('section', { key: 'sec-formulas', id: 'sec-formulas' }, [
          React.createElement('h3', {
            className: 'font-heading text-lg font-bold flex items-center gap-2 mb-3 text-pink-600 dark:text-sky-400'
          }, [
            React.createElement(Icons.Zap, { size: 20 }),
            React.createElement('span', null, '5. สูตรและสมการที่สำคัญ (Key Formulas & Equations)')
          ]),
          React.createElement('div', {
            className: 'space-y-3'
          }, lesson.formulas.map((form, i) => React.createElement('div', {
            key: i,
            className: 'p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700'
          }, [
            React.createElement('div', {
              className: 'text-xs font-heading font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1'
            }, form.name),
            renderMath(form.latex),
            form.note && React.createElement('p', {
              className: 'text-xs text-slate-500 dark:text-slate-400 mt-2 italic font-mono'
            }, `* คำอธิบาย: ${form.note}`)
          ])))
        ]),

        // 6. คำอธิบายตัวแปรและหน่วย (Variables & Units)
        lesson.variables && lesson.variables.length > 0 && React.createElement('section', { key: 'sec-variables', id: 'sec-variables' }, [
          React.createElement('h3', {
            className: 'font-heading text-lg font-bold flex items-center gap-2 mb-3 text-pink-600 dark:text-sky-400'
          }, [
            React.createElement(Icons.Activity, { size: 20 }),
            React.createElement('span', null, '6. คำอธิบายตัวแปรและหน่วย (Variables & Units)')
          ]),
          React.createElement('div', {
            className: 'overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700'
          }, [
            React.createElement('table', {
              className: 'min-w-full divide-y divide-slate-200 dark:divide-slate-700 text-left text-xs sm:text-sm'
            }, [
              React.createElement('thead', {
                key: 'var-head',
                className: 'bg-slate-100 dark:bg-slate-800 font-heading font-semibold text-slate-700 dark:text-slate-300'
              }, React.createElement('tr', null, [
                React.createElement('th', { className: 'p-3' }, 'สัญลักษณ์'),
                React.createElement('th', { className: 'p-3' }, 'ความหมาย'),
                React.createElement('th', { className: 'p-3' }, 'หน่วยสากล (SI Unit)')
              ])),
              React.createElement('tbody', {
                key: 'var-body',
                className: 'divide-y divide-slate-200 dark:divide-slate-700/60 font-normal'
              }, lesson.variables.map((v, i) => React.createElement('tr', {
                key: i,
                className: 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
              }, [
                React.createElement('td', { className: 'p-3 font-mono font-bold text-pink-600 dark:text-sky-400' }, window.RichText ? window.RichText.inline(v.symbol, `var-${i}`) : v.symbol),
                React.createElement('td', { className: 'p-3' }, v.meaning),
                React.createElement('td', { className: 'p-3 text-slate-500 dark:text-slate-400 font-mono' }, v.unit)
              ])))
            ])
          ])
        ]),

        // 7. ตัวอย่างการประยุกต์ใช้ในชีวิตประจำวัน (Applications)
        React.createElement('section', { key: 'sec-apps', id: 'sec-apps' }, [
          React.createElement('h3', {
            className: 'font-heading text-lg font-bold flex items-center gap-2 mb-3 text-pink-600 dark:text-sky-400'
          }, [
            React.createElement(Icons.Globe, { size: 20 }),
            React.createElement('span', null, '7. ตัวอย่างการประยุกต์ใช้ในชีวิตประจำวัน (Real-world Applications)')
          ]),
          React.createElement('div', {
            className: 'grid grid-cols-1 sm:grid-cols-2 gap-3.5'
          }, (lesson.applications || []).map((app, i) => React.createElement('div', {
            key: i,
            className: 'p-4 rounded-xl bg-blue-50/50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700'
          }, [
            React.createElement('h4', {
              className: 'font-heading font-bold text-sm text-blue-900 dark:text-blue-300 mb-1.5'
            }, `• ${app.title}`),
            React.createElement('p', {
              className: 'text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed'
            }, app.description)
          ])))
        ]),

        // 8. จุดเน้นที่ควรจำก่อนสอบ (Exam Tips)
        React.createElement('section', { key: 'sec-tips', id: 'sec-tips' }, [
          React.createElement('h3', {
            className: 'font-heading text-lg font-bold text-amber-600 dark:text-amber-400 flex items-center gap-2 mb-3'
          }, [
            React.createElement(Icons.Award, { size: 20 }),
            React.createElement('span', null, '8. จุดเน้นที่ควรจำก่อนสอบ (Exam Pitfalls & Tips)')
          ]),
          React.createElement('div', {
            className: 'p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 space-y-2.5'
          }, (lesson.examTips || []).map((tip, i) => React.createElement('div', {
            key: i,
            className: 'flex items-start gap-2.5 text-xs sm:text-sm text-amber-950 dark:text-amber-200 leading-relaxed'
          }, [
            React.createElement('span', { className: 'text-amber-500 font-bold' }, '⚡'),
            React.createElement('span', null, window.RichText ? window.RichText.inline(tip, `tip-${i}`) : tip)
          ])))
        ]),

        // 9. แหล่งอ้างอิงเพิ่มเติม (References)
        React.createElement('section', { key: 'sec-refs', id: 'sec-refs' }, [
          React.createElement('h3', {
            className: 'font-heading text-lg font-bold flex items-center gap-2 mb-3 text-pink-600 dark:text-sky-400'
          }, [
            React.createElement(Icons.ExternalLink, { size: 20 }),
            React.createElement('span', null, '9. แหล่งอ้างอิงเพิ่มเติม (Official References)')
          ]),
          React.createElement('div', {
            className: 'space-y-2'
          }, (lesson.references || []).map((ref, i) => React.createElement('a', {
            key: i,
            href: ref.url,
            target: '_blank',
            rel: 'noopener noreferrer',
            className: 'p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-between hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-colors text-xs sm:text-sm'
          }, [
            React.createElement('div', null, [
              React.createElement('div', { className: 'font-medium text-slate-800 dark:text-slate-200' }, ref.title),
              React.createElement('div', { className: 'text-xs text-slate-500 dark:text-slate-400 font-light' }, ref.organization)
            ]),
            React.createElement(Icons.ExternalLink, { size: 16, className: 'text-blue-600 dark:text-blue-400 ml-2' })
          ])))
        ])
      ]),

      // Modal Footer: Navigation between lessons
      React.createElement('div', {
        key: 'modal-footer',
        className: 'p-4 sm:p-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 flex items-center justify-between gap-3 flex-shrink-0'
      }, [
        prevLesson
          ? React.createElement('button', {
              onClick: () => onSelectLesson(prevLesson),
              className: 'px-3 py-2 rounded-xl text-xs sm:text-sm font-heading font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 flex items-center gap-1.5 transition-colors'
            }, [
              React.createElement(Icons.ChevronLeft, { size: 18 }),
              React.createElement('span', { className: 'hidden sm:inline' }, 'บทก่อนหน้า:'),
              React.createElement('span', { className: 'truncate max-w-[120px] sm:max-w-[180px]' }, prevLesson.title)
            ])
          : React.createElement('div', null),

        React.createElement('button', {
          onClick: onClose,
          className: 'px-5 py-2 rounded-xl bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900 font-heading text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity'
        }, 'ปิดหน้าต่าง'),

        nextLesson
          ? React.createElement('button', {
              onClick: () => onSelectLesson(nextLesson),
              className: 'px-3 py-2 rounded-xl text-xs sm:text-sm font-heading font-medium text-blue-700 dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/60 flex items-center gap-1.5 transition-colors'
            }, [
              React.createElement('span', { className: 'hidden sm:inline' }, 'บทถัดไป:'),
              React.createElement('span', { className: 'truncate max-w-[120px] sm:max-w-[180px]' }, nextLesson.title),
              React.createElement(Icons.ChevronRight, { size: 18 })
            ])
          : React.createElement('div', null)
      ])
    ])
  ]);
}

if (typeof window !== 'undefined') {
  window.LessonModal = LessonModal;
}
