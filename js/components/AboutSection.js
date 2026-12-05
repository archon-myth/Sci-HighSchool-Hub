// ==========================================
// AboutSection Component
// Formal Academic Profile of the Student Development Team
// โครงการห้องเรียนพิเศษวิทยาศาสตร์พลังสิบ (IS ครูสุชาติ)
// ==========================================

function AboutSection() {
  // Crisp Pixel-Art SVG Decorations
  const PixelCrown = () => React.createElement('svg', {
    width: 34, height: 26, viewBox: '0 0 16 12', fill: 'none',
    className: 'drop-shadow-md'
  }, [
    React.createElement('rect', { key: 'b1', x: 1, y: 9, width: 14, height: 2, fill: '#D97706' }),
    React.createElement('rect', { key: 'b2', x: 1, y: 7, width: 14, height: 2, fill: '#FACC15' }),
    React.createElement('rect', { key: 'l1', x: 1, y: 3, width: 2, height: 4, fill: '#FACC15' }),
    React.createElement('rect', { key: 'l2', x: 3, y: 5, width: 2, height: 2, fill: '#FDE047' }),
    React.createElement('rect', { key: 'm1', x: 7, y: 1, width: 2, height: 6, fill: '#FACC15' }),
    React.createElement('rect', { key: 'm2', x: 5, y: 4, width: 2, height: 3, fill: '#FDE047' }),
    React.createElement('rect', { key: 'm3', x: 9, y: 4, width: 2, height: 3, fill: '#FDE047' }),
    React.createElement('rect', { key: 'r1', x: 13, y: 3, width: 2, height: 4, fill: '#FACC15' }),
    React.createElement('rect', { key: 'r2', x: 11, y: 5, width: 2, height: 2, fill: '#FDE047' }),
    React.createElement('rect', { key: 'g1', x: 7, y: 7, width: 2, height: 2, fill: '#EF4444' }),
    React.createElement('rect', { key: 'g2', x: 3, y: 7, width: 1, height: 1, fill: '#38BDF8' }),
    React.createElement('rect', { key: 'g3', x: 12, y: 7, width: 1, height: 1, fill: '#38BDF8' })
  ]);

  const PixelHeart = ({ color = '#EC4899', highlight = '#F9A8D4' }) => React.createElement('svg', {
    width: 24, height: 22, viewBox: '0 0 11 10', fill: 'none',
    className: 'drop-shadow-sm'
  }, [
    React.createElement('rect', { key: 'h1', x: 1, y: 1, width: 3, height: 2, fill: color }),
    React.createElement('rect', { key: 'h2', x: 7, y: 1, width: 3, height: 2, fill: color }),
    React.createElement('rect', { key: 'h3', x: 0, y: 2, width: 11, height: 3, fill: color }),
    React.createElement('rect', { key: 'h4', x: 1, y: 5, width: 9, height: 2, fill: color }),
    React.createElement('rect', { key: 'h5', x: 3, y: 7, width: 5, height: 2, fill: color }),
    React.createElement('rect', { key: 'h6', x: 5, y: 9, width: 1, height: 1, fill: color }),
    React.createElement('rect', { key: 'hl', x: 2, y: 2, width: 1, height: 1, fill: highlight })
  ]);

  const PixelSparkle = ({ color = '#38BDF8' }) => React.createElement('svg', {
    width: 22, height: 22, viewBox: '0 0 9 9', fill: 'none',
    className: 'drop-shadow-sm'
  }, [
    React.createElement('rect', { key: 's1', x: 4, y: 0, width: 1, height: 9, fill: color }),
    React.createElement('rect', { key: 's2', x: 0, y: 4, width: 9, height: 1, fill: color }),
    React.createElement('rect', { key: 's3', x: 3, y: 3, width: 3, height: 3, fill: '#FFFFFF' }),
    React.createElement('rect', { key: 's4', x: 4, y: 4, width: 1, height: 1, fill: color })
  ]);

  const teamMembers = [
    {
      id: 1,
      name: 'นาย สิปปกร ทองไสล',
      role: 'หัวหน้านักพัฒนาเว็บไซต์ (Lead Web Developer)',
      desc: 'รับผิดชอบการออกแบบสถาปัตยกรรมระบบเว็บแอปพลิเคชัน SPA, การจัดทำฐานข้อมูลบทเรียน และการพัฒนาระบบคำนวณแบบทดสอบ',
      avatarColor: 'from-blue-600 to-indigo-700',
      photo: (typeof window !== 'undefined' && window.TEAM_SIPPAKON_PHOTO) || 'assets/images/team-sippakon.jpg',
      photoCover: true,
      nameClass: 'bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 dark:from-amber-300 dark:via-yellow-200 dark:to-amber-400 bg-clip-text text-transparent',
      frameBorderClass: 'border-amber-400/90 dark:border-amber-300/80 shadow-amber-400/20',
      hasCrown: true
    },
    {
      id: 2,
      name: 'นางสาว ญาณิดา วารี',
      role: 'ผู้เชี่ยวชาญเนื้อหาวิชาการ (Academic Content Specialist)',
      desc: 'รับผิดชอบการสืบค้นและเรียบเรียงเนื้อหาวิชาชีววิทยาและเคมี ตรวจสอบความถูกต้องตามหนังสือเรียนรายวิชาเพิ่มเติม สสวท.',
      avatarColor: 'from-emerald-600 to-teal-700',
      photo: (typeof window !== 'undefined' && window.TEAM_YANIDA_PHOTO) || 'assets/images/team-yanida.png',
      nameClass: 'text-sky-600 dark:text-sky-400',
      frameBorderClass: 'border-sky-300/90 dark:border-sky-400/60',
      decorations: 'sky'
    },
    {
      id: 3,
      name: 'นางสาว ปิยะธิดา วรรณทวี',
      role: 'ผู้ออกแบบประสบการณ์ผู้ใช้และสื่อ (UI/UX & Media Designer)',
      desc: 'รับผิดชอบการออกแบบประสบการณ์ผู้ใช้ (UI/UX) คัดเลือกชุดสี วิทยาการจัดพิมพ์ (Typography) และรวบรวมข้อสอบวัดผลสัมฤทธิ์',
      avatarColor: 'from-purple-600 to-pink-700',
      photo: (typeof window !== 'undefined' && window.TEAM_PIYATHIDA_PHOTO) || 'assets/images/team-piyathida.png',
      nameClass: 'text-pink-600 dark:text-pink-400',
      frameBorderClass: 'border-pink-300/90 dark:border-pink-400/60',
      decorations: 'pink'
    }
  ];

  return React.createElement('div', {
    className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'
  }, [
    // Header Banner
    React.createElement('div', {
      key: 'about-banner',
      className: 'text-center max-w-3xl mx-auto mb-12'
    }, [
      React.createElement('div', {
        className: 'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-heading font-semibold bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300 mb-4'
      }, [
        React.createElement(Icons.Award, { size: 16 }),
        React.createElement('span', null, 'โครงงานการศึกษาค้นคว้าด้วยตนเอง (Independent Study - IS)')
      ]),
      React.createElement('h2', {
        className: 'font-heading text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4'
      }, 'เกี่ยวกับผู้จัดทำเว็บไซต์'),
      React.createElement('p', {
        className: 'text-base sm:text-lg text-slate-600 dark:text-slate-300 font-light leading-relaxed'
      }, '“เว็บไซต์นี้จัดทำขึ้นเพื่อเป็นสื่อประกอบการเรียนรู้และทบทวนเนื้อหาวิชาวิทยาศาสตร์ระดับชั้นมัธยมศึกษาปีที่ 5”')
    ]),

    // Project Info Card
    React.createElement('div', {
      key: 'project-desc-card',
      className: 'mb-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-pink-600 via-fuchsia-700 to-sky-700 text-white shadow-xl relative overflow-hidden'
    }, [
      React.createElement('div', {
        key: 'glow',
        className: 'absolute -right-20 -bottom-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl'
      }),
      React.createElement('div', {
        key: 'content',
        className: 'relative z-10 max-w-4xl'
      }, [
        React.createElement('div', {
          className: 'flex items-center gap-3 text-cyan-400 font-heading font-semibold text-sm mb-3'
        }, [
          React.createElement('div', {
            key: 'about-logo',
            className: 'w-10 h-10 rounded-xl bg-white/95 p-1 flex items-center justify-center shadow-md shrink-0'
          }, React.createElement('img', {
            src: (typeof window !== 'undefined' && window.WIT_SIP_LOGO) || 'assets/images/logo-wit-sip.png',
            alt: 'WIT & SIP Logo',
            className: 'w-full h-full object-contain'
          })),
          React.createElement('span', { key: 'about-program' }, 'โครงการห้องเรียนพิเศษวิทยาศาสตร์พลังสิบ')
        ]),
        React.createElement('h3', {
          className: 'font-heading text-xl sm:text-2xl font-bold mb-4'
        }, 'Sci-Hub Knowledge Hub: นวัตกรรมการเรียนรู้วิทยาศาสตร์ ม.ปลาย ยุคดิจิทัล'),
        React.createElement('p', {
          className: 'text-sm sm:text-base text-slate-200 leading-relaxed font-light mb-6'
        }, 'โครงการเว็บไซต์สื่อการเรียนรู้นี้ พัฒนาขึ้นโดยนักเรียนห้องเรียนพิเศษวิทยาศาสตร์พลังสิบ ชั้นมัธยมศึกษาปีที่ 5 ภายใต้การควบคุมและให้คำปรึกษาของครูผู้สอน เพื่อสร้างสรรค์สื่อดิจิทัลเพื่อการศึกษาแบบเปิด (Open Educational Resources) ที่รวบรวมเนื้อหา 4 สาขาวิชา ได้แก่ ชีววิทยา เคมี ฟิสิกส์ และโลก ดาราศาสตร์ และอวกาศ ทั้งภาคเรียนที่ 1 และ 2 ครบถ้วนตามมาตรฐานหลักสูตรแกนกลาง สสวท. ช่วยลดความเหลื่อมล้ำและส่งเสริมการเรียนรู้ตลอดชีวิตด้วยตนเอง'),

        React.createElement('div', {
          className: 'grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10 text-xs sm:text-sm'
        }, [
          React.createElement('div', null, [
            React.createElement('span', { className: 'text-slate-400 block' }, 'ครูที่ปรึกษาโครงงาน:'),
            React.createElement('span', { className: 'font-semibold text-white' }, 'ครูสุชาติ และคณะครูกลุ่มสาระฯ วิทยาศาสตร์')
          ]),
          React.createElement('div', null, [
            React.createElement('span', { className: 'text-slate-400 block' }, 'แผนการเรียน:'),
            React.createElement('span', { className: 'font-semibold text-white' }, 'ห้องเรียนพิเศษวิทยาศาสตร์พลังสิบ ม.ปลาย')
          ]),
          React.createElement('div', null, [
            React.createElement('span', { className: 'text-slate-400 block' }, 'มาตรฐานอ้างอิง:'),
            React.createElement('span', { className: 'font-semibold text-white' }, 'หลักสูตร สสวท. (IPST Curriculum)')
          ])
        ])
      ])
    ]),

    // Team Members Cards
    React.createElement('div', {
      key: 'team-section',
      className: 'mb-12'
    }, [
      React.createElement('h3', {
        className: 'font-heading text-2xl font-bold text-slate-900 dark:text-white mb-6 text-center'
      }, 'พัฒนาเว็บไซต์โดย นักเรียนห้องวิทย์พลังสิบ'),

      React.createElement('div', {
        className: 'grid grid-cols-1 md:grid-cols-3 gap-6'
      }, teamMembers.map(member => React.createElement('div', {
        key: member.id,
        className: 'p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs hover-lift flex flex-col justify-between text-center'
      }, [
        React.createElement('div', null, [
          // Avatar with cute pixel corner decorations
          member.photo ? React.createElement('div', {
            className: 'relative w-44 mx-auto mb-4'
          }, [
            React.createElement('div', {
              key: 'frame',
              className: `w-44 h-56 rounded-2xl overflow-hidden shadow-md bg-gradient-to-b from-sky-50 via-white to-pink-50 dark:from-slate-700/60 dark:via-slate-800 dark:to-slate-900 border-2 ${member.frameBorderClass || 'border-pink-300/80 dark:border-sky-400/50'} flex items-end justify-center ${member.photoCover ? '' : 'pt-2 px-2'}`
            }, React.createElement('img', {
              src: member.photo,
              alt: member.name,
              className: member.photoCover ? 'w-full h-full object-cover object-center' : 'w-full h-full object-contain object-bottom'
            })),

            // Gold Pixel Crown on top-right corner for Lead Developer
            member.hasCrown && React.createElement('div', {
              key: 'crown-badge',
              className: 'absolute -top-4 -right-3 rotate-12 pointer-events-none select-none'
            }, React.createElement(PixelCrown)),

            // Cute decorations for Yanida (sky-blue theme)
            member.decorations === 'sky' && React.createElement(React.Fragment, { key: 'sky-deco' }, [
              React.createElement('div', {
                key: 'sky-tr',
                className: 'absolute -top-2.5 -right-2.5 rotate-12 pointer-events-none select-none'
              }, React.createElement(PixelSparkle, { color: '#38BDF8' })),
              React.createElement('div', {
                key: 'sky-bl',
                className: 'absolute -bottom-2 -left-2 -rotate-12 pointer-events-none select-none'
              }, React.createElement(PixelHeart, { color: '#38BDF8', highlight: '#BAE6FD' }))
            ]),

            // Cute decorations for Piyathida (pink theme)
            member.decorations === 'pink' && React.createElement(React.Fragment, { key: 'pink-deco' }, [
              React.createElement('div', {
                key: 'pink-tr',
                className: 'absolute -top-2.5 -right-2.5 rotate-12 pointer-events-none select-none'
              }, React.createElement(PixelHeart, { color: '#EC4899', highlight: '#FBCFE8' })),
              React.createElement('div', {
                key: 'pink-bl',
                className: 'absolute -bottom-2 -left-2 -rotate-12 pointer-events-none select-none'
              }, React.createElement(PixelSparkle, { color: '#F472B6' }))
            ])
          ]) : React.createElement('div', {
            className: `w-24 h-24 mx-auto rounded-2xl bg-gradient-to-tr ${member.avatarColor} text-white font-heading font-extrabold text-2xl flex items-center justify-center shadow-md mb-4`
          }, member.name.charAt( member.name.startsWith('นาย') ? 4 : 8 )),

          React.createElement('h4', {
            className: `font-heading font-bold text-lg mb-1 ${member.nameClass || 'text-slate-900 dark:text-white'}`
          }, member.name),

          React.createElement('span', {
            className: 'inline-block text-xs font-heading font-semibold text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/80 mb-3'
          }, member.role),

          React.createElement('p', {
            className: 'text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light'
          }, member.desc)
        ]),

        React.createElement('div', {
          className: 'pt-4 mt-6 border-t border-slate-100 dark:border-slate-700/60 text-xs text-slate-400 font-mono'
        }, 'นักเรียนระดับชั้น มัธยมศึกษาปีที่ 5')
      ])))
    ]),

    // Academic Reference Citation
    React.createElement('div', {
      key: 'academic-sources',
      className: 'p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-center max-w-3xl mx-auto'
    }, [
      React.createElement('h4', {
        className: 'font-heading font-bold text-base text-slate-900 dark:text-white mb-2 flex items-center justify-center gap-2'
      }, [
        React.createElement(Icons.Award, { size: 18, className: 'text-blue-600' }),
        React.createElement('span', null, 'เอกสารและการรับรองทางวิชาการ (Academic Accuracy)')
      ]),
      React.createElement('p', {
        className: 'text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-3 leading-relaxed'
      }, 'เนื้อหาทั้งหมดได้รับการตรวจสอบและอ้างอิงโดยตรงจากหนังสือเรียนรายวิชาเพิ่มเติมและคู่มือครู สถาบันส่งเสริมการสอนวิทยาศาสตร์และเทคโนโลยี (สสวท.) กระทรวงศึกษาธิการ เพื่อให้ถูกต้องตามมาตรฐานหลักสูตรระดับชั้นมัธยมศึกษาปีที่ 5'),
      React.createElement('a', {
        href: 'https://www.ipst.ac.th/educationlevel/m5',
        target: '_blank',
        rel: 'noopener noreferrer',
        className: 'inline-flex items-center gap-2 text-xs sm:text-sm font-heading font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 underline'
      }, [
        React.createElement('span', null, 'เยี่ยมชมเว็บไซต์สถาบันส่งเสริมการสอนวิทยาศาสตร์และเทคโนโลยี (สสวท.) ระดับ ม.ปลาย'),
        React.createElement(Icons.ExternalLink, { size: 14 })
      ])
    ])
  ]);
}

if (typeof window !== 'undefined') {
  window.AboutSection = AboutSection;
}
