// ==========================================
// Footer Component
// Modern Academic Footer with links, accreditation and copyright
// ==========================================

function Footer({ setActiveTab, setSelectedSemester, setSelectedSubject }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubjectClick = (subId) => {
    setActiveTab('lessons');
    setSelectedSubject(subId);
    scrollToTop();
  };

  const handleSemesterClick = (semId) => {
    setActiveTab('lessons');
    setSelectedSemester(semId);
    scrollToTop();
  };

  return React.createElement('footer', {
    className: 'relative z-10 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 py-12 transition-colors'
  }, [
    React.createElement('div', {
      key: 'footer-content',
      className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'
    }, [
      // Top Grid
      React.createElement('div', {
        className: 'grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-200 dark:border-slate-800'
      }, [
        // Col 1: About the Hub
        React.createElement('div', { className: 'md:col-span-1 space-y-3' }, [
          React.createElement('div', {
            className: 'flex items-center gap-2.5 font-heading font-bold text-lg text-slate-900 dark:text-white'
          }, [
            React.createElement('div', {
              key: 'footer-logo',
              className: 'w-9 h-9 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-0.5 flex items-center justify-center overflow-hidden shadow-sm'
            }, React.createElement('img', {
              src: (typeof window !== 'undefined' && window.WIT_SIP_LOGO) || 'assets/images/logo-wit-sip.png',
              alt: 'WIT & SIP Logo',
              className: 'w-full h-full object-contain'
            })),
            React.createElement('span', { key: 'footer-brand' }, 'Sci-Hub ม.ปลาย')
          ]),
          React.createElement('p', {
            className: 'text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400 font-light'
          }, 'ศูนย์รวมความรู้วิทยาศาสตร์ระดับชั้นมัธยมศึกษาปีที่ 5 พัฒนาขึ้นเพื่อเป็นสื่อประกอบการเรียนรู้และทบทวนเนื้อหาเตรียมสอบอย่างมีประสิทธิภาพ'),
          React.createElement('div', {
            className: 'text-xs font-semibold text-blue-600 dark:text-blue-400'
          }, 'ห้องเรียนพิเศษวิทยาศาสตร์พลังสิบ')
        ]),

        // Col 2: 4 Subjects Links
        React.createElement('div', { className: 'space-y-3' }, [
          React.createElement('h4', {
            className: 'font-heading font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider'
          }, '4 สาขาวิชา'),
          React.createElement('ul', { className: 'space-y-2 text-xs sm:text-sm' }, [
            { id: 'biology', name: 'ชีววิทยา (10 บทเรียน)' },
            { id: 'chemistry', name: 'เคมี (5 บทเรียน)' },
            { id: 'physics', name: 'ฟิสิกส์ (6 บทเรียน)' },
            { id: 'earth-space', name: 'โลก ดาราศาสตร์ และอวกาศ (6 บท)' }
          ].map(s => React.createElement('li', { key: s.id }, [
            React.createElement('button', {
              onClick: () => handleSubjectClick(s.id),
              className: 'hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-left'
            }, s.name)
          ])))
        ]),

        // Col 3: Semester Links & Quizzes
        React.createElement('div', { className: 'space-y-3' }, [
          React.createElement('h4', {
            className: 'font-heading font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider'
          }, 'ภาคเรียน & ควิซ'),
          React.createElement('ul', { className: 'space-y-2 text-xs sm:text-sm' }, [
            React.createElement('li', { key: 't1' }, [
              React.createElement('button', {
                onClick: () => handleSemesterClick('1'),
                className: 'hover:text-blue-600 dark:hover:text-blue-400 transition-colors'
              }, 'บทเรียนภาคเรียนที่ 1 (13 บท)')
            ]),
            React.createElement('li', { key: 't2' }, [
              React.createElement('button', {
                onClick: () => handleSemesterClick('2'),
                className: 'hover:text-blue-600 dark:hover:text-blue-400 transition-colors'
              }, 'บทเรียนภาคเรียนที่ 2 (14 บท)')
            ]),
            React.createElement('li', { key: 'q-all' }, [
              React.createElement('button', {
                onClick: () => { setActiveTab('quizzes'); scrollToTop(); },
                className: 'hover:text-blue-600 dark:hover:text-blue-400 transition-colors'
              }, 'คลังแบบทดสอบ 420 ข้อ')
            ]),
            React.createElement('li', { key: 'prog-all' }, [
              React.createElement('button', {
                onClick: () => { setActiveTab('progress'); scrollToTop(); },
                className: 'hover:text-blue-600 dark:hover:text-blue-400 transition-colors'
              }, 'แดชบอร์ดความก้าวหน้า')
            ])
          ])
        ]),

        // Col 4: Academic Reference & Developers
        React.createElement('div', { className: 'space-y-3' }, [
          React.createElement('h4', {
            className: 'font-heading font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider'
          }, 'แหล่งอ้างอิงวิชาการ'),
          React.createElement('p', {
            className: 'text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light'
          }, 'อ้างอิงมาตรฐานหลักสูตรแกนกลางและหนังสือเรียน สสวท. กระทรวงศึกษาธิการ'),
          React.createElement('a', {
            href: 'https://www.ipst.ac.th/educationlevel/m5',
            target: '_blank',
            rel: 'noopener noreferrer',
            className: 'inline-flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium'
          }, [
            React.createElement('span', null, 'ipst.ac.th/educationlevel/m5'),
            React.createElement(Icons.ExternalLink, { size: 13 })
          ]),
          React.createElement('div', { className: 'pt-2 text-xs text-slate-400' }, [
            React.createElement('span', { className: 'block font-semibold text-slate-600 dark:text-slate-300' }, 'โครงงาน IS ครูสุชาติ'),
            React.createElement('span', null, 'พัฒนาโดย: สิปปกร, ญาณิดา, ปิยะธิดา')
          ])
        ])
      ]),

      // Bottom Bar
      React.createElement('div', {
        className: 'pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400'
      }, [
        React.createElement('p', null, '© 2026 Sci-Hub Knowledge Hub. จัดทำเพื่อการศึกษาโดยนักเรียนห้องวิทย์พลังสิบ. ไม่สงวนลิขสิทธิ์เพื่อการศึกษา.'),
        React.createElement('button', {
          onClick: scrollToTop,
          className: 'hover:text-blue-600 dark:hover:text-blue-400 font-heading font-medium flex items-center gap-1'
        }, [
          React.createElement('span', null, 'กลับสู่ด้านบนสุด'),
          React.createElement('span', null, '↑')
        ])
      ])
    ])
  ]);
}

if (typeof window !== 'undefined') {
  window.Footer = Footer;
}
