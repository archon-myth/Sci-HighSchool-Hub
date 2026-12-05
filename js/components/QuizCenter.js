// ==========================================
// QuizCenter Component
// Comprehensive Quiz Hub for testing knowledge across all 27 lessons
// ==========================================

function QuizCenter({
  allLessons,
  allQuizzes,
  quizScores,
  onStartQuiz
}) {
  const [selectedSubject, setSelectedSubject] = React.useState('all');
  const [selectedSemester, setSelectedSemester] = React.useState('all');
  const [selectedGrade, setSelectedGrade] = React.useState('all');
  const [selectedTrack, setSelectedTrack] = React.useState('all');
  const [searchTerm, setSearchTerm] = React.useState('');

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
