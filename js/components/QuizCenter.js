// ==========================================
// QuizCenter Component
// Comprehensive Quiz Hub for testing knowledge across all 27 lessons
// ==========================================

function QuizCenter({
  allLessons,
  allQuizzes,
  quizScores,
  onStartQuiz,
  onStartCustomQuiz
}) {
  const [selectedSubject, setSelectedSubject] = React.useState('all');
  const [selectedSemester, setSelectedSemester] = React.useState('all');
  const [selectedGrade, setSelectedGrade] = React.useState('all');
  const [selectedTrack, setSelectedTrack] = React.useState('all');
  const [searchTerm, setSearchTerm] = React.useState('');
  const [mockSubject, setMockSubject] = React.useState('all');
  const [mockCount, setMockCount] = React.useState(10);

  const wrongQuestions = React.useMemo(() => {
    const wrongIdSet = new Set();
    Object.values(quizScores || {}).forEach(res => {
      if (res && Array.isArray(res.wrongQuestionIds)) {
        res.wrongQuestionIds.forEach(id => wrongIdSet.add(id));
      }
    });
    return (allQuizzes || []).filter(q => wrongIdSet.has(q.id));
  }, [quizScores, allQuizzes]);

  const handleLaunchMistakeReview = () => {
    if (!onStartCustomQuiz || wrongQuestions.length === 0) return;
    onStartCustomQuiz({
      lesson: {
        id: '__mistakes__',
        subjectName: 'ทบทวนจุดอ่อน',
        chapterNumber: 'รวมบท',
        title: `ซ่อมข้อที่เคยตอบผิด (${wrongQuestions.length} ข้อ)`
      },
      quizzes: wrongQuestions,
      timeLimitSeconds: 0
    });
  };

  const handleLaunchMockExam = () => {
    if (!onStartCustomQuiz) return;
    const lessonMap = {};
    (allLessons || []).forEach(l => { lessonMap[l.id] = l; });
    const pool = (allQuizzes || []).filter(q => {
      if (mockSubject === 'all') return true;
      const l = lessonMap[q.lessonId];
      return l && l.subject === mockSubject;
    });
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, mockCount);
    if (shuffled.length === 0) return;
    const subNames = { all: 'รวมทุกวิชา', biology: 'ชีววิทยา', chemistry: 'เคมี', physics: 'ฟิสิกส์', 'earth-space': 'โลกและอวกาศ' };
    onStartCustomQuiz({
      lesson: {
        id: '__mock__',
        subject: mockSubject,
        subjectName: `Mock Exam • ${subNames[mockSubject] || mockSubject}`,
        chapterNumber: `${shuffled.length} ข้อ`,
        title: `สอบจำลองจับเวลา (${subNames[mockSubject] || mockSubject})`
      },
      quizzes: shuffled,
      timeLimitSeconds: shuffled.length * 90 // 1.5 minutes per question
    });
  };

  const filteredLessons = allLessons.filter(lesson => {
    const matchSubject = selectedSubject === 'all' || lesson.subject === selectedSubject;
    const matchSemester = selectedSemester === 'all' || lesson.semester === parseInt(selectedSemester, 10);
    const matchGrade = selectedGrade === 'all' || (lesson.grade || 'm5') === selectedGrade;
    const matchTrack = selectedTrack === 'all' || (lesson.track || 'elective') === selectedTrack;
    const matchSearch = !searchTerm || lesson.title.toLowerCase().includes(searchTerm.toLowerCase()) || lesson.subjectName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchSubject && matchSemester && matchGrade && matchTrack && matchSearch;
  });

  const getSubjectColor = (subject) => {
    switch (subject) {
      case 'biology': return 'border-emerald-500 text-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-300';
      case 'chemistry': return 'border-purple-500 text-purple-700 bg-purple-50 dark:bg-purple-950/60 dark:text-purple-300';
      case 'physics': return 'border-blue-500 text-blue-700 bg-blue-50 dark:bg-blue-950/60 dark:text-blue-300';
      case 'earth-space': return 'border-amber-500 text-amber-700 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-300';
      default: return 'border-slate-500 text-slate-700 bg-slate-50';
    }
  };

  return React.createElement('div', {
    className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10'
  }, [
    // Header
    React.createElement('div', {
      key: 'quiz-hub-header',
      className: 'mb-8 text-center sm:text-left'
    }, [
      React.createElement('div', {
        className: 'inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300 mb-3'
      }, [
        React.createElement(Icons.Award, { size: 14 }),
        React.createElement('span', null, 'คลังข้อสอบวัดผลสัมฤทธิ์ทางการเรียน')
      ]),
      React.createElement('h2', {
        className: 'font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2'
      }, 'คลังแบบทดสอบวิทยาศาสตร์ ม.ปลาย (ม.4–ม.6)'),
      React.createElement('p', {
        className: 'text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl font-light'
      }, `ฝึกทำแบบทดสอบปรนัย 4 ตัวเลือก ครบทั้ง ${allLessons.length} บทเรียน (รวม ${allQuizzes.length} ข้อ) ทั้งวิชาหลักและวิชาเพิ่มเติม พร้อมตรวจคะแนนและดูเฉลยละเอียดทันที`)
    ]),

    // Special Practice Modes: Mistake Review, Timed Mock Exam & Case Study
    onStartCustomQuiz && React.createElement('div', {
      key: 'special-quiz-modes',
      className: 'grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6'
    }, [
      // Card 1: Mistake Review
      React.createElement('div', {
        key: 'mistake-card',
        className: 'p-5 rounded-2xl bg-gradient-to-br from-rose-50 to-amber-50 dark:from-rose-950/30 dark:to-slate-800 border border-rose-200 dark:border-rose-800/60 flex flex-col justify-between gap-3'
      }, [
        React.createElement('div', null, [
          React.createElement('div', { className: 'flex items-center justify-between gap-2 mb-1' }, [
            React.createElement('span', { className: 'font-heading font-bold text-base text-rose-900 dark:text-rose-200' }, '🎯 ทบทวนเฉพาะข้อที่เคยตอบผิด'),
            React.createElement('span', { className: 'text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-rose-500 text-white' }, `${wrongQuestions.length} ข้อ`)
          ]),
          React.createElement('p', { className: 'text-xs text-slate-600 dark:text-slate-300' },
            wrongQuestions.length > 0
              ? 'ดึงเฉพาะข้อที่คุณเคยตอบพลาดจากทุกบทมาฝึกซ้ำ เมื่อตอบถูกแล้วระบบจะตัดออกจากรายการให้อัตโนมัติ'
              : 'ยอดเยี่ยมมาก! ตอนนี้ยังไม่มีข้อที่ตอบผิดค้างอยู่ ลองทำแบบทดสอบบทเรียนหรือสอบจำลองได้เลย'
          )
        ]),
        React.createElement('button', {
          type: 'button',
          disabled: wrongQuestions.length === 0,
          onClick: handleLaunchMistakeReview,
          className: `w-full sm:w-auto self-start px-4 py-2 rounded-xl font-heading text-xs sm:text-sm font-bold transition-all ${
            wrongQuestions.length > 0
              ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-sm'
              : 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
          }`
        }, wrongQuestions.length > 0 ? `ซ่อมข้อที่เคยผิด (${wrongQuestions.length} ข้อ)` : 'ไม่มีข้อผิดค้างอยู่ ✓')
      ]),

      // Card 2: Timed Mock Exam
      React.createElement('div', {
        key: 'mock-card',
        className: 'p-5 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-slate-800 border border-blue-200 dark:border-blue-800/60 flex flex-col justify-between gap-3'
      }, [
        React.createElement('div', null, [
          React.createElement('div', { className: 'flex items-center justify-between gap-2 mb-1' }, [
            React.createElement('span', { className: 'font-heading font-bold text-base text-blue-900 dark:text-blue-200' }, '⏱️ โหมดสอบจำลองจับเวลา (Mock Exam)'),
            React.createElement('span', { className: 'text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-blue-600 text-white' }, `${Math.round(mockCount * 1.5)} นาที`)
          ]),
          React.createElement('p', { className: 'text-xs text-slate-600 dark:text-slate-300' }, 'สุ่มข้อสอบคละบทตามรายวิชา พร้อมนาฬิกาจับเวลาถอยหลังและส่งคำตอบอัตโนมัติเมื่อหมดเวลา')
        ]),
        React.createElement('div', { className: 'flex flex-wrap items-center gap-2' }, [
          React.createElement('select', {
            value: mockSubject,
            onChange: (e) => setMockSubject(e.target.value),
            className: 'px-3 py-2 rounded-xl text-xs font-heading border border-blue-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200'
          }, [
            React.createElement('option', { value: 'all' }, 'คละทุกวิชา'),
            React.createElement('option', { value: 'biology' }, 'เฉพาะชีววิทยา'),
            React.createElement('option', { value: 'chemistry' }, 'เฉพาะเคมี'),
            React.createElement('option', { value: 'physics' }, 'เฉพาะฟิสิกส์'),
            React.createElement('option', { value: 'earth-space' }, 'เฉพาะโลกและอวกาศ')
          ]),
          React.createElement('select', {
            value: mockCount,
            onChange: (e) => setMockCount(parseInt(e.target.value, 10)),
            className: 'px-3 py-2 rounded-xl text-xs font-heading border border-blue-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200'
          }, [
            React.createElement('option', { value: 10 }, '10 ข้อ (15 นาที)'),
            React.createElement('option', { value: 20 }, '20 ข้อ (30 นาที)'),
            React.createElement('option', { value: 30 }, '30 ข้อ (45 นาที)')
          ]),
          React.createElement('button', {
            type: 'button',
            onClick: handleLaunchMockExam,
            className: 'px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-heading text-xs sm:text-sm font-bold shadow-sm transition-colors'
          }, 'เริ่มสอบจำลอง')
        ])
      ]),

      // Card 3: A-Level Case Study Passage Mode
      window.CASE_STUDY_QUIZZES && window.CASE_STUDY_QUIZZES.length > 0 && React.createElement('div', {
        key: 'case-study-card',
        className: 'p-5 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-slate-800 border border-purple-200 dark:border-purple-800/60 flex flex-col justify-between gap-3'
      }, [
        React.createElement('div', null, [
          React.createElement('div', { className: 'flex items-center justify-between gap-2 mb-1' }, [
            React.createElement('span', { className: 'font-heading font-bold text-base text-purple-900 dark:text-purple-200' }, '📚 ข้อสอบวิเคราะห์บทความ (A-Level)'),
            React.createElement('span', { className: 'text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-purple-600 text-white' }, `${window.CASE_STUDY_QUIZZES.length} ข้อ`)
          ]),
          React.createElement('p', { className: 'text-xs text-slate-600 dark:text-slate-300' }, 'โจทย์สถานการณ์จริงและบทความการทดลอง 4 สาขาวิชา (จับเวลา 20 นาที) ฝึกวิเคราะห์ข้อมูลก่อนสอบจริง')
        ]),
        React.createElement('button', {
          type: 'button',
          onClick: () => onStartCustomQuiz({
            lesson: {
              id: '__case_study__',
              subjectName: 'A-Level Case Study',
              chapterNumber: `${window.CASE_STUDY_QUIZZES.length} ข้อ`,
              title: 'ข้อสอบวิเคราะห์บทความและสถานการณ์จริง'
            },
            quizzes: window.CASE_STUDY_QUIZZES,
            timeLimitSeconds: 1200
          }),
          className: 'w-full sm:w-auto self-start px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-heading text-xs sm:text-sm font-bold shadow-sm transition-colors'
        }, 'เริ่มทำข้อสอบบทความ')
      ])
    ]),

    // Filters Bar
    React.createElement('div', {
      key: 'quiz-filters',
      className: 'p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 mb-8 flex flex-col md:flex-row items-center justify-between gap-4'
    }, [
      // Subject Pills
      React.createElement('div', {
        className: 'flex flex-wrap items-center gap-2 w-full md:w-auto'
      }, [
        { id: 'all', label: 'ทุกวิชา' },
        { id: 'biology', label: 'ชีววิทยา' },
        { id: 'chemistry', label: 'เคมี' },
        { id: 'physics', label: 'ฟิสิกส์' },
        { id: 'earth-space', label: 'โลกและอวกาศ' }
      ].map(s => React.createElement('button', {
        key: s.id,
        onClick: () => setSelectedSubject(s.id),
        className: `px-3 py-1.5 rounded-xl text-xs sm:text-sm font-heading font-medium transition-all ${
          selectedSubject === s.id
            ? 'bg-blue-600 text-white shadow-xs'
            : 'bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
        }`
      }, s.label))),

      // Right filters: Grade, Track, Semester & Search
      React.createElement('div', {
        className: 'flex flex-wrap items-center gap-2 w-full md:w-auto justify-end'
      }, [
        React.createElement('select', {
          key: 'grade-select',
          value: selectedGrade,
          onChange: (e) => setSelectedGrade(e.target.value),
          className: 'px-3 py-2 rounded-xl text-xs sm:text-sm font-heading border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none'
        }, [
          React.createElement('option', { value: 'all' }, 'ทุกระดับชั้น'),
          React.createElement('option', { value: 'm4' }, 'ม.4'),
          React.createElement('option', { value: 'm5' }, 'ม.5'),
          React.createElement('option', { value: 'm6' }, 'ม.6')
        ]),
        React.createElement('select', {
          key: 'track-select',
          value: selectedTrack,
          onChange: (e) => setSelectedTrack(e.target.value),
          className: 'px-3 py-2 rounded-xl text-xs sm:text-sm font-heading border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none'
        }, [
          React.createElement('option', { value: 'all' }, 'หลัก + เพิ่มเติม'),
          React.createElement('option', { value: 'core' }, 'วิชาหลัก (พื้นฐาน)'),
          React.createElement('option', { value: 'elective' }, 'วิชาเพิ่มเติม')
        ]),
        React.createElement('select', {
          key: 'sem-select',
          value: selectedSemester,
          onChange: (e) => setSelectedSemester(e.target.value),
          className: 'px-3 py-2 rounded-xl text-xs sm:text-sm font-heading border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none'
        }, [
          React.createElement('option', { value: 'all' }, 'ทุกภาคเรียน'),
          React.createElement('option', { value: '1' }, 'ภาคเรียนที่ 1'),
          React.createElement('option', { value: '2' }, 'ภาคเรียนที่ 2')
        ]),

        React.createElement('div', {
          key: 'search-mini',
          className: 'relative'
        }, [
          React.createElement('input', {
            type: 'text',
            value: searchTerm,
            onChange: (e) => setSearchTerm(e.target.value),
            placeholder: 'ค้นหาชื่อบทเรียน...',
            className: 'w-40 sm:w-56 py-1.5 pl-8 pr-3 text-xs sm:text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none text-slate-800 dark:text-slate-100'
          }),
          React.createElement('div', {
            className: 'absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400'
          }, React.createElement(Icons.Search, { size: 14 }))
        ])
      ])
    ]),

    // Quiz Cards Grid (27 Quizzes)
    React.createElement('div', {
      key: 'quiz-grid',
      className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'
    }, filteredLessons.map(lesson => {
      const result = quizScores[lesson.id];
      const isTaken = !!result;

      return React.createElement('div', {
        key: lesson.id,
        className: 'p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover-lift shadow-xs flex flex-col justify-between'
      }, [
        React.createElement('div', null, [
          // Header info
          React.createElement('div', {
            className: 'flex items-center justify-between gap-2 mb-2'
          }, [
            React.createElement('span', {
              className: `text-xs px-2.5 py-0.5 rounded-full font-heading font-medium border ${getSubjectColor(lesson.subject)}`
            }, lesson.subjectName),

            React.createElement('span', {
              className: 'text-xs text-slate-500 dark:text-slate-400 font-mono'
            }, `เทอม ${lesson.semester}`)
          ]),

          React.createElement('h3', {
            className: 'font-heading font-bold text-base sm:text-lg text-slate-900 dark:text-white line-clamp-1 mb-1'
          }, `บทที่ ${lesson.chapterNumber} ${lesson.title}`),

          React.createElement('p', {
            className: 'text-xs text-slate-500 dark:text-slate-400 italic mb-4 truncate'
          }, lesson.titleEn)
        ]),

        // Result and Action
        React.createElement('div', {
          className: 'pt-4 border-t border-slate-100 dark:border-slate-700/60'
        }, [
          isTaken ? (
            React.createElement('div', {
              className: 'flex items-center justify-between mb-3 bg-slate-50 dark:bg-slate-700/40 p-2.5 rounded-xl'
            }, [
              React.createElement('div', null, [
                React.createElement('div', { className: 'text-xs text-slate-500 dark:text-slate-400' }, 'คะแนนล่าสุด'),
                React.createElement('div', { className: 'font-heading font-bold text-sm text-slate-800 dark:text-white' }, `${result.score} / ${result.total} (${result.percentage}%)`)
              ]),
              React.createElement('span', {
                className: `text-xs px-2 py-1 rounded-lg font-heading font-bold ${
                  result.percentage >= 80 ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                }`
              }, result.percentage >= 80 ? 'ยอดเยี่ยม 🏆' : 'ผ่านเกณฑ์ 🌟')
            ])
          ) : (
            React.createElement('div', {
              className: 'text-xs text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-1.5'
            }, [
              React.createElement(Icons.HelpCircle, { size: 14 }),
              React.createElement('span', null, 'ยังไม่ได้ทำแบบทดสอบ (5 ข้อ)')
            ])
          ),

          React.createElement('button', {
            onClick: () => onStartQuiz(lesson.id),
            className: `w-full py-2.5 px-4 rounded-xl font-heading text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
              isTaken
                ? 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200'
                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-600/30'
            }`
          }, [
            React.createElement(Icons.HelpCircle, { size: 16 }),
            React.createElement('span', null, isTaken ? 'ทำแบบทดสอบอีกครั้ง' : 'เริ่มทำแบบทดสอบ')
          ])
        ])
      ]);
    }))
  ]);
}

if (typeof window !== 'undefined') {
  window.QuizCenter = QuizCenter;
}
