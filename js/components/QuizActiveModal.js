// ==========================================
// QuizActiveModal Component
// Interactive Quiz Player with Instant Grading, Explanation & Confetti
// ==========================================

function QuizActiveModal({
  isOpen,
  onClose,
  lesson,
  quizzes,
  onSaveQuizResult,
  timeLimitSeconds
}) {
  const [currentIdx, setCurrentIdx] = React.useState(0);
  const [selectedAnswers, setSelectedAnswers] = React.useState({});
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [remainingSeconds, setRemainingSeconds] = React.useState(timeLimitSeconds || 0);
  const bodyRef = React.useRef(null);

  // Reset state only when opening modal or switching to a different lesson
  const lessonId = lesson ? lesson.id : null;
  React.useEffect(() => {
    if (!isOpen) return;
    setCurrentIdx(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
    setRemainingSeconds(timeLimitSeconds || 0);
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  }, [lessonId, isOpen, timeLimitSeconds]);

  // Close on Escape key
  React.useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !quizzes || quizzes.length === 0) return null;

  const handleSelectOption = (qId, optionIdx) => {
    if (isSubmitted) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [qId]: optionIdx
    }));
  };

  const calculateScore = () => {
    let score = 0;
    quizzes.forEach(q => {
      if (selectedAnswers[q.id] === q.answer) {
        score++;
      }
    });
    return score;
  };

  const handleSubmitQuiz = () => {
    const score = calculateScore();
    const total = quizzes.length;
    const percentage = Math.round((score / total) * 100);

    setIsSubmitted(true);
    if (bodyRef.current) bodyRef.current.scrollTop = 0;

    // Trigger Confetti if score >= 80%
    if (percentage >= 80 && typeof confetti === 'function') {
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // Confetti fallback
      }
    }

    // Save to LocalStorage through callback
    if (onSaveQuizResult && lesson) {
      const wrongQuestionIds = quizzes
        .filter(q => selectedAnswers[q.id] !== q.answer)
        .map(q => q.id);

      onSaveQuizResult(lesson.id, {
        lessonId: lesson.id,
        lessonTitle: lesson.title,
        subject: lesson.subject,
        score,
        total,
        percentage,
        wrongQuestionIds,
        completedAt: new Date().toISOString()
      }, quizzes);
    }
  };

  // Countdown timer for Timed Mock Exam
  React.useEffect(() => {
    if (!isOpen || !timeLimitSeconds || isSubmitted) return;
    const timer = setInterval(() => {
      setRemainingSeconds(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen, timeLimitSeconds, isSubmitted]);

  // Auto-submit when countdown hits 0
  React.useEffect(() => {
    if (isOpen && timeLimitSeconds > 0 && !isSubmitted && remainingSeconds === 0) {
      handleSubmitQuiz();
    }
  }, [remainingSeconds, timeLimitSeconds, isOpen, isSubmitted]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleRetake = () => {
    setSelectedAnswers({});
    setIsSubmitted(false);
    setCurrentIdx(0);
    setRemainingSeconds(timeLimitSeconds || 0);
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  };

  const score = calculateScore();
  const total = quizzes.length;
  const percentage = Math.round((score / total) * 100);
  const answeredCount = Object.keys(selectedAnswers).length;

  const getGradeTier = (pct) => {
    if (pct >= 80) return { label: 'ยอดเยี่ยม (เกรด 4)', color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400 border-emerald-300', emoji: '🏆' };
    if (pct >= 60) return { label: 'ดีมาก ผ่านเกณฑ์', color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/60 dark:text-blue-400 border-blue-300', emoji: '🌟' };
    return { label: 'ควรทบทวนเนื้อหาเพิ่มเติม', color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-400 border-amber-300', emoji: '📖' };
  };

  const gradeTier = getGradeTier(percentage);
  const currentQ = quizzes[currentIdx];

  return React.createElement('div', {
    className: 'fixed inset-0 z-50 overflow-y-auto bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 animate-fade-in'
  }, [
    React.createElement('div', {
      key: 'quiz-modal-box',
      className: 'bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden'
    }, [
      // Quiz Header
      React.createElement('div', {
        key: 'quiz-header',
        className: 'p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between'
      }, [
        React.createElement('div', null, [
          React.createElement('div', {
            className: 'flex items-center gap-2 mb-1'
          }, [
            React.createElement('span', {
              className: 'text-xs px-2.5 py-0.5 rounded-full font-heading font-semibold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
            }, lesson ? lesson.subjectName : 'แบบทดสอบ'),
            React.createElement('span', {
              className: 'text-xs text-slate-500 dark:text-slate-400 font-mono'
            }, `บทที่ ${lesson ? lesson.chapterNumber : ''}`)
          ]),
          React.createElement('h3', {
            className: 'font-heading font-bold text-lg text-slate-900 dark:text-white line-clamp-1'
          }, lesson ? `แบบทดสอบ: ${lesson.title}` : 'แบบทดสอบความรู้')
        ]),

        React.createElement('div', { className: 'flex items-center gap-2' }, [
          timeLimitSeconds > 0 && !isSubmitted && React.createElement('span', {
            key: 'timer-badge',
            className: `px-2.5 py-1 rounded-xl font-mono text-xs sm:text-sm font-bold border ${
              remainingSeconds <= 60
                ? 'bg-rose-100 text-rose-700 border-rose-300 dark:bg-rose-950 dark:text-rose-300 animate-pulse'
                : 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950 dark:text-amber-300'
            }`
          }, `⏱️ ${formatTime(remainingSeconds)}`),
          React.createElement('button', {
            key: 'close-btn',
            onClick: onClose,
            'aria-label': 'ปิด',
            className: 'p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors'
          }, React.createElement(Icons.X, { size: 20 }))
        ])
      ]),

      // Body Area
      React.createElement('div', {
        key: 'quiz-body',
        ref: bodyRef,
        className: 'p-5 sm:p-7 overflow-y-auto flex-1'
      }, isSubmitted ? (
        // ================= RESULT VIEW =================
        React.createElement('div', { className: 'space-y-6' }, [
          // Score Summary Card
          React.createElement('div', {
            key: 'score-card',
            className: 'text-center p-6 rounded-3xl bg-gradient-to-b from-blue-50/60 to-slate-50 dark:from-slate-800/80 dark:to-slate-900 border border-slate-200 dark:border-slate-700'
          }, [
            React.createElement('div', { className: 'text-4xl mb-2' }, gradeTier.emoji),
            React.createElement('div', {
              className: 'font-heading font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white mb-1'
            }, `${score} / ${total}`),
            React.createElement('div', {
              className: 'font-mono text-lg text-blue-600 dark:text-blue-400 font-semibold mb-3'
            }, `คิดเป็น ${percentage}%`),
            React.createElement('div', {
              className: `inline-block px-4 py-1.5 rounded-full text-xs sm:text-sm font-heading font-semibold border ${gradeTier.color}`
            }, gradeTier.label)
          ]),

          // Detailed Explanations
          React.createElement('div', { key: 'review-list', className: 'space-y-4' }, [
            React.createElement('h4', {
              className: 'font-heading font-bold text-base text-slate-900 dark:text-white flex items-center gap-2'
            }, [
              React.createElement(Icons.Award, { size: 18 }),
              React.createElement('span', null, 'เฉลยและคำอธิบายโดยละเอียด')
            ]),

            quizzes.map((q, idx) => {
              const userChoice = selectedAnswers[q.id];
              const isCorrect = userChoice === q.answer;

              return React.createElement('div', {
                key: q.id,
                className: `p-4 sm:p-5 rounded-2xl border transition-all ${
                  isCorrect
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800'
                    : 'bg-rose-50/60 dark:bg-rose-950/20 border-rose-200 dark:border-rose-800'
                }`
              }, [
                React.createElement('div', {
                  className: 'flex items-start justify-between gap-2 mb-2'
                }, [
                  React.createElement('span', {
                    className: 'font-heading font-bold text-sm text-slate-900 dark:text-white'
                  }, [
                    `ข้อที่ ${idx + 1}: `,
                    window.RichText ? window.RichText.inline(q.question, `rev-q-${idx}`) : q.question
                  ]),
                  React.createElement('span', {
                    className: `text-xs font-mono font-bold px-2 py-0.5 rounded-md flex-shrink-0 ${
                      isCorrect ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
                    }`
                  }, isCorrect ? 'ถูกต้อง ✓' : 'ผิด ✗')
                ]),

                // Answer breakdown
                React.createElement('div', {
                  className: 'text-xs sm:text-sm space-y-1 mb-3'
                }, [
                  React.createElement('div', {
                    className: isCorrect ? 'text-emerald-800 dark:text-emerald-300 font-medium' : 'text-rose-800 dark:text-rose-300'
                  }, [
                    'คำตอบของคุณ: ',
                    userChoice !== undefined
                      ? [
                          `${['ก', 'ข', 'ค', 'ง'][userChoice] || String.fromCharCode(65 + userChoice)}. `,
                          window.RichText ? window.RichText.inline(q.options[userChoice], `rev-ua-${idx}`) : q.options[userChoice]
                        ]
                      : 'ไม่ได้ตอบ'
                  ]),
                  !isCorrect && React.createElement('div', {
                    className: 'text-emerald-700 dark:text-emerald-400 font-semibold'
                  }, [
                    `คำตอบที่ถูกต้อง: ${['ก', 'ข', 'ค', 'ง'][q.answer] || String.fromCharCode(65 + q.answer)}. `,
                    window.RichText ? window.RichText.inline(q.options[q.answer], `rev-ca-${idx}`) : q.options[q.answer]
                  ])
                ]),

                // Explanation Note
                React.createElement('div', {
                  className: 'p-3 rounded-xl bg-white/80 dark:bg-slate-800 text-xs text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80'
                }, [
                  React.createElement('span', { className: 'font-bold text-slate-800 dark:text-slate-200' }, '💡 คำอธิบายทางวิชาการ: '),
                  window.RichText ? window.RichText.inline(q.explanation, `rev-exp-${idx}`) : q.explanation
                ])
              ]);
            })
          ])
        ])
      ) : (
        // ================= QUESTIONS VIEW =================
        React.createElement('div', { className: 'space-y-6' }, [
          // Question Progress Indicator
          React.createElement('div', { key: 'progress-bar-area' }, [
            React.createElement('div', {
              className: 'flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-medium mb-2'
            }, [
              React.createElement('span', null, `ข้อที่ ${currentIdx + 1} จากทั้งหมด ${total} ข้อ`),
              React.createElement('span', null, `ตอบแล้ว ${answeredCount} / ${total}`)
            ]),
            React.createElement('div', {
              className: 'w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-3'
            }, React.createElement('div', {
              className: 'h-full bg-gradient-to-r from-pink-500 to-sky-500 transition-all duration-300',
              style: { width: `${((currentIdx + 1) / total) * 100}%` }
            })),
            // Quick Question Navigator Pills
            React.createElement('div', {
              className: 'flex items-center gap-1.5 flex-wrap'
            }, quizzes.map((qItem, qIdx) => {
              const isCurrent = qIdx === currentIdx;
              const isAnswered = selectedAnswers[qItem.id] !== undefined;
              return React.createElement('button', {
                key: qItem.id,
                type: 'button',
                onClick: () => setCurrentIdx(qIdx),
                className: `w-8 h-8 rounded-xl font-heading text-xs font-bold transition-all border ${
                  isCurrent
                    ? 'bg-gradient-to-r from-pink-500 to-sky-500 text-white border-transparent shadow-sm scale-105'
                    : isAnswered
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`
              }, qIdx + 1);
            }))
          ]),

          // Question Card
          React.createElement('div', {
            key: `q-${currentQ.id}`,
            className: 'space-y-4'
          }, [
            currentQ.passage && React.createElement('div', {
              key: `passage-${currentQ.id}`,
              className: 'p-4 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/70 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed space-y-1.5'
            }, window.RichText ? window.RichText.block(currentQ.passage) : currentQ.passage),
            React.createElement('h4', {
              className: 'font-heading font-bold text-base sm:text-lg text-slate-900 dark:text-white leading-relaxed'
            }, [
              `${currentIdx + 1}. `,
              window.RichText ? window.RichText.inline(currentQ.question, `q-${currentQ.id}`) : currentQ.question
            ]),

            // 4 Options
            React.createElement('div', {
              className: 'space-y-2.5 pt-2'
            }, currentQ.options.map((opt, optIdx) => {
              const isSelected = selectedAnswers[currentQ.id] === optIdx;
              const optionLetters = ['ก', 'ข', 'ค', 'ง'];

              return React.createElement('button', {
                key: optIdx,
                onClick: () => handleSelectOption(currentQ.id, optIdx),
                className: `w-full text-left p-3.5 sm:p-4 rounded-2xl border transition-all flex items-start gap-3 ${
                  isSelected
                    ? 'bg-gradient-to-r from-pink-50 to-sky-50 border-pink-400 text-slate-900 dark:from-pink-950/60 dark:to-sky-950/60 dark:text-white dark:border-pink-400 shadow-sm ring-1 ring-pink-400'
                    : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-pink-50/40 dark:hover:bg-slate-800'
                }`
              }, [
                React.createElement('span', {
                  className: `w-6 h-6 rounded-full flex items-center justify-center font-heading text-xs font-bold flex-shrink-0 mt-0.5 ${
                    isSelected
                      ? 'bg-gradient-to-r from-pink-500 to-sky-500 text-white'
                      : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-600'
                  }`
                }, optionLetters[optIdx]),

                React.createElement('span', {
                  className: 'text-sm sm:text-base leading-snug'
                }, window.RichText ? window.RichText.inline(opt, `opt-${currentQ.id}-${optIdx}`) : opt)
              ]);
            }))
          ])
        ])
      )),

      // Quiz Modal Footer
      React.createElement('div', {
        key: 'quiz-footer',
        className: 'p-4 sm:p-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between'
      }, isSubmitted ? [
        React.createElement('button', {
          key: 'btn-retake',
          onClick: handleRetake,
          className: 'px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-heading text-xs sm:text-sm font-medium flex items-center gap-1.5 transition-colors shadow-xs'
        }, [
          React.createElement(Icons.RefreshCw, { size: 16 }),
          React.createElement('span', null, 'ทำแบบทดสอบใหม่')
        ]),

        React.createElement('button', {
          key: 'btn-close-sub',
          onClick: onClose,
          className: 'px-5 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white font-heading text-xs sm:text-sm font-medium hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors'
        }, 'ปิดหน้าต่าง')
      ] : [
        // Navigation within questions
        React.createElement('button', {
          key: 'btn-prev-q',
          disabled: currentIdx === 0,
          onClick: () => setCurrentIdx(prev => Math.max(0, prev - 1)),
          className: `px-3.5 py-2 rounded-xl text-xs sm:text-sm font-heading font-medium flex items-center gap-1 ${
            currentIdx === 0
              ? 'opacity-40 cursor-not-allowed text-slate-400'
              : 'text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`
        }, [
          React.createElement(Icons.ChevronLeft, { size: 16 }),
          React.createElement('span', null, 'ข้อย้อนหลัง')
        ]),

        React.createElement('div', {
          key: 'footer-right-actions',
          className: 'flex items-center gap-2'
        }, [
          currentIdx < total - 1 && React.createElement('button', {
            key: 'btn-next-q',
            onClick: () => setCurrentIdx(prev => Math.min(total - 1, prev + 1)),
            className: 'px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-heading text-xs sm:text-sm font-medium flex items-center gap-1 transition-colors'
          }, [
            React.createElement('span', null, 'ข้อถัดไป'),
            React.createElement(Icons.ChevronRight, { size: 16 })
          ]),
          (currentIdx === total - 1 || answeredCount === total) && React.createElement('button', {
            key: 'btn-submit-q',
            onClick: handleSubmitQuiz,
            className: `px-5 py-2 rounded-xl font-heading text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-all ${
              answeredCount === total
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20'
                : 'bg-amber-500 hover:bg-amber-600 text-white shadow-md shadow-amber-500/20'
            }`
          }, [
            React.createElement(Icons.CheckCircle, { size: 16 }),
            React.createElement('span', null, answeredCount === total ? 'ส่งคำตอบตรวจคะแนน' : `ส่งคำตอบ (${answeredCount}/${total} ข้อ)`)
          ])
        ])
      ])
    ])
  ]);
}

if (typeof window !== 'undefined') {
  window.QuizActiveModal = QuizActiveModal;
}
