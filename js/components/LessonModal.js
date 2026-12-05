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
  onOpenFlashcards,
  onSelectLesson,
  allLessons,
  onShare
}) {
  const modalBodyRef = React.useRef(null);
  const [activeSection, setActiveSection] = React.useState('sec-overview');
  const [scrollProgress, setScrollProgress] = React.useState(0);

  React.useEffect(() => {
    setActiveSection('sec-overview');
    setScrollProgress(0);
    if (modalBodyRef.current) {
      modalBodyRef.current.scrollTop = 0;
    }
  }, [lesson && lesson.id]);

  const handleBodyScroll = () => {
    const el = modalBodyRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll > 0) {
      setScrollProgress(Math.min(100, Math.round((el.scrollTop / maxScroll) * 100)));
    }
  };

  const scrollToSection = (secId) => {
    setActiveSection(secId);
    const container = modalBodyRef.current;
    const el = document.getElementById(secId);
    if (container && el) {
      const containerTop = container.getBoundingClientRect().top;
      const elTop = el.getBoundingClientRect().top;
      const offset = container.scrollTop + (elTop - containerTop) - 16;
      container.scrollTo({ top: Math.max(0, offset), behavior: 'smooth' });
    }
  };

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
    // Modal Container (Max-w-5xl on desktop for 2-column reader, full screen on mobile)
    React.createElement('div', {
      key: 'modal-container',
      className: 'bg-white dark:bg-slate-900 rounded-none sm:rounded-3xl max-w-5xl w-full h-full sm:h-[92vh] flex flex-col shadow-2xl border-0 sm:border border-slate-200 dark:border-slate-800 overflow-hidden relative'
    }, [
      // 1. Compact Sticky Top Bar (~52px)
      React.createElement('div', {
        key: 'modal-topbar',
        className: `px-3 sm:px-5 py-2.5 bg-gradient-to-r ${lesson.bannerGradient} text-white flex-shrink-0 flex items-center justify-between gap-2`
      }, [
        React.createElement('div', {
          key: 'topbar-left',
          className: 'flex items-center gap-2 min-w-0'
        }, [
          React.createElement('button', {
            key: 'btn-back-close',
            onClick: onClose,
            'aria-label': 'กลับหน้ารวมบทเรียน',
            className: 'px-2.5 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-colors shrink-0 flex items-center gap-1 text-xs font-heading font-medium'
          }, [
            React.createElement(Icons.ChevronLeft, { size: 16 }),
            React.createElement('span', { className: 'hidden sm:inline' }, 'กลับ')
          ]),
          React.createElement('span', {
            key: 'topbar-ch',
            className: 'px-2 py-0.5 rounded-md text-[11px] font-mono bg-black/25 text-white/95 shrink-0'
          }, `บทที่ ${lesson.chapterNumber}`),
          React.createElement('h2', {
            key: 'topbar-title',
            className: 'font-heading font-bold text-sm sm:text-base truncate text-white'
          }, lesson.title)
        ]),

        React.createElement('div', {
          key: 'topbar-actions',
          className: 'flex items-center gap-1.5 shrink-0'
        }, [
          React.createElement('button', {
            key: 'top-read',
            onClick: () => onToggleRead(lesson.id),
            title: isRead ? 'อ่านจบแล้ว' : 'ทำเครื่องหมายว่าอ่านแล้ว',
            className: `px-2.5 py-1.5 rounded-xl text-xs font-heading font-medium flex items-center gap-1 transition-colors shrink-0 ${
              isRead ? 'bg-emerald-500 text-white' : 'bg-white/20 hover:bg-white/30 text-white'
            }`
          }, [
            React.createElement(Icons.CheckCircle, { size: 15 }),
            React.createElement('span', { className: 'hidden sm:inline' }, isRead ? 'อ่านแล้ว' : 'ยังไม่จบ')
          ]),

          onToggleBookmark && React.createElement('button', {
            key: 'top-bm',
            onClick: () => onToggleBookmark(lesson.id),
            title: isBookmarked ? 'นำออกจากบุ๊กมาร์ก' : 'บุ๊กมาร์ก',
            className: `p-1.5 rounded-xl transition-colors shrink-0 ${
              isBookmarked ? 'bg-amber-400 text-slate-900' : 'bg-white/20 hover:bg-white/30 text-white'
            }`
          }, React.createElement(Icons.Bookmark, { size: 15 })),

          React.createElement('button', {
            key: 'top-close-x',
            onClick: onClose,
            'aria-label': 'ปิดหน้าต่าง',
            className: 'hidden sm:inline-flex p-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white transition-colors shrink-0'
          }, React.createElement(Icons.X, { size: 16 }))
        ])
      ]),

      // Reading Progress Bar
      React.createElement('div', {
        key: 'reading-progress-track',
        className: 'h-1 w-full bg-slate-200 dark:bg-slate-800 flex-shrink-0'
      }, React.createElement('div', {
        className: 'h-full bg-gradient-to-r from-pink-500 to-sky-500 transition-all duration-150',
        style: { width: `${scrollProgress}%` }
      })),

      // 2. Mobile/Tablet Persistent Slim Quick-Jump TOC Bar (< lg)
      React.createElement('nav', {
        key: 'modal-toc-mobile',
        'aria-label': 'สารบัญบทเรียน',
        className: 'lg:hidden flex-shrink-0 flex flex-nowrap overflow-x-auto items-center gap-1.5 px-3 sm:px-5 py-2 bg-slate-100/95 dark:bg-slate-800/95 border-b border-slate-200 dark:border-slate-700/80 text-xs'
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
      ].map(item => {
        const isCurrent = activeSection === item.id;
        return React.createElement('button', {
          key: item.id,
          type: 'button',
          onClick: () => scrollToSection(item.id),
          className: `shrink-0 px-2.5 py-1 rounded-lg font-heading font-medium transition-colors border ${
            isCurrent
              ? 'bg-pink-500 text-white border-pink-500 shadow-xs font-semibold'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-pink-600 dark:hover:text-sky-400 border-slate-200/80 dark:border-slate-700'
          }`
        }, item.label);
      })),

      // 3. Main 2-Column Body Wrapper (Desktop Sidebar + Scrollable Reading Area)
      React.createElement('div', {
        key: 'modal-2col-wrap',
        className: 'flex-1 flex flex-col lg:flex-row overflow-hidden'
      }, [
        // Desktop Left Sticky Sidebar TOC (lg+)
        React.createElement('aside', {
          key: 'desktop-toc-sidebar',
          className: 'hidden lg:flex lg:w-64 flex-shrink-0 flex-col justify-between p-4 bg-slate-50/90 dark:bg-slate-800/50 border-r border-slate-200 dark:border-slate-800 overflow-y-auto'
        }, [
          React.createElement('div', { key: 'toc-list-wrap', className: 'space-y-1' }, [
            React.createElement('div', {
              key: 'toc-heading',
              className: 'text-[11px] font-heading font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-2.5 mb-2'
            }, 'สารบัญบทเรียน'),
            ...[
              { id: 'sec-overview', label: '1. ภาพรวมของบทเรียน' },
              { id: 'sec-objectives', label: '2. จุดประสงค์การเรียนรู้' },
              { id: 'sec-content', label: '3. เนื้อหาหลัก' },
              { id: 'sec-vocab', label: '4. คำศัพท์สำคัญ' },
              ...(lesson.formulas && lesson.formulas.length > 0 ? [{ id: 'sec-formulas', label: '5. สูตรและสมการ' }] : []),
              ...(lesson.variables && lesson.variables.length > 0 ? [{ id: 'sec-variables', label: '6. ตารางตัวแปร' }] : []),
              { id: 'sec-apps', label: '7. การประยุกต์ใช้' },
              { id: 'sec-tips', label: '8. เทคนิคทำข้อสอบ' },
              { id: 'sec-refs', label: '9. แหล่งอ้างอิง' }
            ].map(item => {
              const isCurrent = activeSection === item.id;
              return React.createElement('button', {
                key: item.id,
                type: 'button',
                onClick: () => scrollToSection(item.id),
                className: `w-full text-left px-3 py-2 rounded-xl text-xs font-heading font-medium transition-colors ${
                  isCurrent
                    ? 'bg-gradient-to-r from-pink-500 to-sky-500 text-white shadow-xs font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700/60'
                }`
              }, item.label);
            })
          ]),

          React.createElement('div', {
            key: 'sidebar-progress-box',
            className: 'pt-4 mt-4 border-t border-slate-200 dark:border-slate-700/80 space-y-2'
          }, [
            React.createElement('div', {
              key: 'sp-txt',
              className: 'flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono'
            }, [
              React.createElement('span', null, 'ความคืบหน้าการอ่าน'),
              React.createElement('span', { className: 'font-bold text-pink-600 dark:text-sky-400' }, `${scrollProgress}%`)
            ]),
            React.createElement('button', {
              key: 'sp-quiz',
              onClick: () => {
                onClose();
                onStartQuiz(lesson.id);
              },
              className: 'w-full py-2.5 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-heading text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors'
            }, [
              React.createElement(Icons.HelpCircle, { size: 15 }),
              React.createElement('span', null, 'ทำแบบทดสอบบทนี้')
            ])
          ])
        ]),

        // Scrollable Reading Column
        React.createElement('div', {
          key: 'modal-body',
          ref: modalBodyRef,
          onScroll: handleBodyScroll,
          className: 'overflow-y-auto p-4 sm:p-8 space-y-8 flex-1 text-slate-700 dark:text-slate-300 text-[15px] leading-7 sm:text-base sm:leading-relaxed'
        }, [
        // Scrollable Lesson Hero Card (scrolls naturally out of view while reading)
        React.createElement('div', {
          key: 'lesson-hero-card',
          className: `p-5 sm:p-6 rounded-2xl bg-gradient-to-r ${lesson.bannerGradient} text-white shadow-md`
        }, [
          React.createElement('div', {
            className: 'flex items-center gap-2 flex-wrap mb-3'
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

          React.createElement('h1', {
            className: 'font-heading text-xl sm:text-3xl font-extrabold tracking-tight text-white mb-1 leading-snug'
          }, lesson.title),

          React.createElement('p', {
            className: 'text-xs sm:text-sm text-white/85 font-light italic mb-4'
          }, lesson.titleEn),

          React.createElement('div', {
            className: 'flex flex-wrap items-center gap-2 pt-1'
          }, [
            React.createElement('button', {
              key: 'btn-toggle-read',
              onClick: () => onToggleRead(lesson.id),
              className: `px-3.5 py-2 rounded-xl text-xs sm:text-sm font-heading font-medium flex items-center gap-1.5 transition-all shadow-xs ${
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
              className: 'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-heading font-medium bg-amber-400 hover:bg-amber-300 text-slate-900 flex items-center gap-1.5 shadow-xs transition-colors'
            }, [
              React.createElement(Icons.HelpCircle, { size: 16 }),
              React.createElement('span', null, 'ทำแบบทดสอบบทนี้ (5 ข้อ)')
            ]),

            onShare && React.createElement('button', {
              key: 'btn-modal-share',
              onClick: () => onShare(lesson),
              className: 'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-heading font-medium bg-white/20 hover:bg-white/30 text-white backdrop-blur-md flex items-center gap-1.5 shadow-xs transition-colors'
            }, [
              React.createElement(Icons.Share2, { size: 16 }),
              React.createElement('span', null, 'แชร์บทเรียนนี้')
            ]),

            onOpenFlashcards && ((lesson.vocabulary && lesson.vocabulary.length > 0) || (lesson.formulas && lesson.formulas.length > 0)) && React.createElement('button', {
              key: 'btn-modal-flashcards',
              onClick: () => onOpenFlashcards(lesson),
              className: 'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-heading font-medium bg-white/20 hover:bg-white/30 text-white backdrop-blur-md flex items-center gap-1.5 shadow-xs transition-colors'
            }, [
              React.createElement(Icons.Sparkles, { size: 16 }),
              React.createElement('span', null, 'ทบทวน Flashcards')
            ])
          ])
        ]),

        // สรุป 1 นาที (1-Minute TL;DR Box)
        ((lesson.tldr && lesson.tldr.length > 0) || (lesson.objectives && lesson.objectives.length > 0)) && React.createElement('div', {
          key: 'tldr-box',
          className: 'p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-pink-50/80 via-white to-sky-50/80 dark:from-pink-950/30 dark:via-slate-800/80 dark:to-sky-950/30 border border-pink-200/80 dark:border-pink-800/50 shadow-xs'
        }, [
          React.createElement('div', {
            key: 'tldr-title',
            className: 'font-heading font-bold text-sm sm:text-base text-pink-700 dark:text-sky-300 flex items-center gap-2 mb-2.5'
          }, [
            React.createElement(Icons.Zap, { size: 17, className: 'text-pink-500 dark:text-sky-400' }),
            React.createElement('span', null, 'สรุปเร็วใน 1 นาที (Key Takeaways)')
          ]),
          React.createElement('ul', {
            key: 'tldr-list',
            className: 'space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200'
          }, (lesson.tldr || lesson.objectives.slice(0, 3)).map((item, idx) => React.createElement('li', {
            key: idx,
            className: 'flex items-start gap-2'
          }, [
            React.createElement('span', { className: 'text-pink-500 dark:text-sky-400 font-bold' }, '•'),
            React.createElement('span', null, window.RichText ? window.RichText.inline(item, `tldr-${idx}`) : item)
          ])))
        ]),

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
          }, window.RichText ? window.RichText.block(lesson.keyContent) : lesson.keyContent),
          window.LessonDiagrams && React.createElement(window.LessonDiagrams, { lesson })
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
      ])
      ]),

      // Modal Footer: Clean Navigation + Primary Quiz CTA (No redundant close button)
      React.createElement('div', {
        key: 'modal-footer',
        className: 'px-3 sm:px-5 py-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/95 flex items-center justify-between gap-2 flex-shrink-0'
      }, [
        prevLesson
          ? React.createElement('button', {
              onClick: () => onSelectLesson(prevLesson),
              className: 'px-3 py-2 rounded-xl text-xs sm:text-sm font-heading font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 flex items-center gap-1 transition-colors min-w-0'
            }, [
              React.createElement(Icons.ChevronLeft, { size: 18, className: 'shrink-0' }),
              React.createElement('span', { className: 'truncate max-w-[110px] sm:max-w-[180px]' }, prevLesson.title)
            ])
          : React.createElement('div', null),

        React.createElement('button', {
          onClick: () => {
            onClose();
            onStartQuiz(lesson.id);
          },
          className: 'px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-heading text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-xs transition-colors shrink-0'
        }, [
          React.createElement(Icons.HelpCircle, { size: 16 }),
          React.createElement('span', null, 'ทำควิซ')
        ]),

        nextLesson
          ? React.createElement('button', {
              onClick: () => onSelectLesson(nextLesson),
              className: 'px-3 py-2 rounded-xl text-xs sm:text-sm font-heading font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/60 flex items-center gap-1 transition-colors min-w-0'
            }, [
              React.createElement('span', { className: 'truncate max-w-[110px] sm:max-w-[180px]' }, nextLesson.title),
              React.createElement(Icons.ChevronRight, { size: 18, className: 'shrink-0' })
            ])
          : React.createElement('div', null)
      ])
    ])
  ]);
}

if (typeof window !== 'undefined') {
  window.LessonModal = LessonModal;
}
