// ==========================================
// Navbar Component
// Responsive navigation bar with Dark Mode toggle and Mobile drawer
// ==========================================

function Navbar({
  activeTab,
  setActiveTab,
  selectedSemester,
  setSelectedSemester,
  theme,
  toggleTheme,
  weatherMode,
  setWeatherMode,
  progressStats,
  onShare
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [weatherMenuOpen, setWeatherMenuOpen] = React.useState(false);
  const [isFullscreen, setIsFullscreen] = React.useState(() => Boolean(typeof document !== 'undefined' && document.fullscreenElement));
  const weatherMenuRef = React.useRef(null);

  React.useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = () => {
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen();
        }
      } else if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    } catch (e) {}
  };

  React.useEffect(() => {
    const handleOutside = (e) => {
      if (weatherMenuRef.current && !weatherMenuRef.current.contains(e.target)) {
        setWeatherMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const weatherOptions = [
    { id: 'off', label: 'ปกติ (ปิด)', emoji: '✨', activeClass: 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-white' },
    { id: 'rain', label: 'โหมดฝนตก', emoji: '🌧️', activeClass: 'bg-sky-500/20 text-sky-700 dark:text-sky-300' },
    { id: 'snow', label: 'โหมดหิมะตก', emoji: '❄️', activeClass: 'bg-cyan-500/20 text-cyan-700 dark:text-cyan-200' },
    { id: 'desert', label: 'โหมดทะเลทราย', emoji: '🏜️', activeClass: 'bg-amber-500/20 text-amber-700 dark:text-amber-300' },
    { id: 'spring', label: 'โหมดฤดูใบไม้ผลิ', emoji: '🌸', activeClass: 'bg-pink-500/20 text-pink-700 dark:text-pink-300' }
  ];
  const currentWeather = weatherOptions.find(w => w.id === weatherMode) || weatherOptions[0];

  const navItems = [
    { id: 'lessons', label: 'บทเรียนทั้งหมด', icon: Icons.BookOpen },
    { id: 'quizzes', label: 'คลังแบบทดสอบ', icon: Icons.HelpCircle },
    { id: 'progress', label: 'ความก้าวหน้า', icon: Icons.Activity, badge: `${progressStats.completedCount}/${progressStats.totalCount}` },
    { id: 'about', label: 'เกี่ยวกับผู้จัดทำ', icon: Icons.Users }
  ];

  const handleNavClick = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return React.createElement('header', {
    className: 'sticky top-4 sm:top-5 z-40 w-full px-2 sm:px-4'
  }, [
    React.createElement('div', {
      key: 'nav-container',
      className: 'max-w-[1440px] mx-auto px-3 sm:px-5 h-16 sm:h-20 rounded-2xl glass-nav transition-all duration-200 flex items-center justify-between gap-2'
    }, [
      // Left: Logo & School Badge
      React.createElement('div', {
        key: 'logo-area',
        onClick: () => handleNavClick('lessons'),
        className: 'flex items-center gap-2.5 cursor-pointer group select-none shrink-0'
      }, [
        React.createElement('div', {
          key: 'logo-icon',
          className: 'w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/90 border border-white/70 p-1 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform overflow-hidden'
        }, React.createElement('img', {
          src: (typeof window !== 'undefined' && window.WIT_SIP_LOGO) || 'assets/images/logo-wit-sip.png',
          alt: 'WIT & SIP Logo',
          className: 'w-full h-full object-contain'
        })),
        
        React.createElement('div', { key: 'logo-text' }, [
          React.createElement('div', {
            className: 'flex items-center gap-1.5'
          }, [
            React.createElement('span', {
              className: 'font-heading font-bold text-lg sm:text-xl tracking-tight bg-gradient-to-r from-pink-600 via-fuchsia-500 to-sky-500 dark:from-pink-400 dark:via-fuchsia-400 dark:to-sky-400 bg-clip-text text-transparent whitespace-nowrap'
            }, 'Sci-M.5'),
            React.createElement('span', {
              className: 'text-[11px] px-2 py-0.5 rounded-full font-medium bg-white/70 dark:bg-white/10 text-pink-700 dark:text-sky-300 border border-pink-200/80 dark:border-white/15 hidden xl:inline-block whitespace-nowrap'
            }, 'วิทย์พลังสิบ')
          ]),
          React.createElement('p', {
            className: 'text-[11px] text-slate-600 dark:text-slate-300 font-medium hidden 2xl:block whitespace-nowrap'
          }, 'Knowledge Hub • วิทยาศาสตร์ ม.5')
        ])
      ]),

      // Middle: Desktop Navigation Items
      React.createElement('nav', {
        key: 'desktop-nav',
        className: 'hidden md:flex items-center gap-1'
      }, navItems.map(item => {
        const isActive = activeTab === item.id;
        return React.createElement('button', {
          key: item.id,
          onClick: () => handleNavClick(item.id),
          className: `px-2.5 lg:px-3 py-2 rounded-xl font-heading text-xs lg:text-sm font-medium flex items-center gap-1.5 whitespace-nowrap transition-all duration-150 ${
            isActive
              ? 'bg-gradient-to-r from-pink-500 to-sky-500 text-white shadow-sm shadow-pink-500/25'
              : 'text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/10'
          }`
        }, [
          React.createElement(item.icon, { key: 'icon', size: 16 }),
          React.createElement('span', { key: 'label' }, item.label),
          item.badge && React.createElement('span', {
            key: 'badge',
            className: `text-[11px] px-1.5 py-0.5 rounded-md font-mono ${
              isActive ? 'bg-white/25 text-white' : 'bg-white/60 dark:bg-white/10 text-slate-700 dark:text-slate-200 border border-white/60 dark:border-white/15'
            }`
          }, item.badge)
        ]);
      })),

      // Right: Semester Quick Switch & Theme Toggle & Mobile Menu Button
      React.createElement('div', {
        key: 'right-actions',
        className: 'flex items-center gap-1.5 sm:gap-2 shrink-0'
      }, [
        // Semester Selector Pills
        React.createElement('div', {
          key: 'semester-selector',
          className: 'hidden xl:flex items-center p-1 rounded-xl bg-white/40 dark:bg-white/10 border border-white/60 dark:border-white/15 text-xs font-heading font-medium'
        }, [
          { val: 'all', label: 'ทุกเทอม' },
          { val: '1', label: 'เทอม 1' },
          { val: '2', label: 'เทอม 2' }
        ].map(sem => React.createElement('button', {
          key: sem.val,
          onClick: () => setSelectedSemester(sem.val),
          className: `px-2.5 py-1 rounded-lg whitespace-nowrap transition-all ${
            selectedSemester === sem.val
              ? 'bg-white/80 dark:bg-white/20 text-pink-600 dark:text-white shadow-xs font-semibold'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
          }`
        }, sem.label))),

        // Share Link Button
        onShare && React.createElement('button', {
          key: 'share-btn',
          onClick: () => onShare(null),
          'aria-label': 'แชร์ลิงก์เว็บไซต์',
          title: 'แชร์ลิงก์เว็บไซต์',
          className: 'px-2.5 py-2 sm:px-3 rounded-xl border border-white/60 dark:border-white/15 bg-white/50 dark:bg-white/10 text-pink-700 dark:text-sky-300 hover:bg-white/80 dark:hover:bg-white/20 shadow-xs transition-all flex items-center gap-1.5 text-xs font-heading font-semibold whitespace-nowrap'
        }, [
          React.createElement(Icons.Share2, { key: 's-icon', size: 15 }),
          React.createElement('span', { key: 's-label', className: 'hidden sm:inline' }, 'แชร์ลิงก์')
        ]),

        // Atmospheric Weather Mode Selector Dropdown
        typeof setWeatherMode === 'function' && React.createElement('div', {
          key: 'weather-dropdown-wrap',
          ref: weatherMenuRef,
          className: 'relative'
        }, [
          React.createElement('button', {
            key: 'weather-btn',
            onClick: () => setWeatherMenuOpen(prev => !prev),
            'aria-label': 'เลือกโหมดบรรยากาศ',
            title: `บรรยากาศ: ${currentWeather.label}`,
            className: `px-2.5 py-2 rounded-xl border shadow-xs transition-all flex items-center gap-1.5 text-xs font-heading font-semibold whitespace-nowrap ${
              weatherMode && weatherMode !== 'off'
                ? 'border-sky-400/80 bg-white/80 dark:bg-white/20 text-slate-800 dark:text-white ring-1 ring-pink-300/60'
                : 'border-white/60 dark:border-white/15 bg-white/50 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-white/80 dark:hover:bg-white/20'
            }`
          }, [
            React.createElement('span', { key: 'w-emoji', className: 'text-sm leading-none' }, currentWeather.emoji),
            React.createElement('span', { key: 'w-lbl', className: 'hidden sm:inline' }, weatherMode === 'off' ? 'บรรยากาศ' : currentWeather.label.replace('โหมด', ''))
          ]),

          weatherMenuOpen && React.createElement('div', {
            key: 'weather-menu',
            className: 'absolute right-0 mt-2 w-48 p-1.5 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-pink-200/70 dark:border-slate-700 shadow-xl z-50 space-y-1 animate-fade-in'
          }, weatherOptions.map(opt => {
            const isSelected = weatherMode === opt.id;
            return React.createElement('button', {
              key: opt.id,
              onClick: () => {
                setWeatherMode(opt.id);
                setWeatherMenuOpen(false);
              },
              className: `w-full px-3 py-2 rounded-xl text-left text-xs font-heading font-semibold flex items-center justify-between transition-colors ${
                isSelected
                  ? opt.activeClass
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`
            }, [
              React.createElement('span', { key: 'l', className: 'flex items-center gap-2' }, [
                React.createElement('span', { key: 'e', className: 'text-sm' }, opt.emoji),
                React.createElement('span', { key: 't' }, opt.label)
              ]),
              isSelected && React.createElement('span', { key: 'chk', className: 'text-[10px]' }, '●')
            ]);
          }))
        ]),

        // Dark / Light Mode Toggle Button
        React.createElement('button', {
          key: 'theme-btn',
          onClick: toggleTheme,
          'aria-label': 'สลับโหมดมืด/สว่าง',
          title: theme === 'dark' ? 'เปลี่ยนเป็นโหมดสว่าง' : 'เปลี่ยนเป็นโหมดมืด',
          className: 'p-2.5 rounded-xl border border-white/60 dark:border-white/15 bg-white/50 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-white/80 dark:hover:bg-white/20 shadow-xs transition-colors'
        }, React.createElement(theme === 'dark' ? Icons.Sun : Icons.Moon, { size: 18 })),

        // Fullscreen Toggle Button
        React.createElement('button', {
          key: 'fullscreen-btn',
          onClick: toggleFullscreen,
          'aria-label': isFullscreen ? 'ออกจากโหมดเต็มจอ' : 'แสดงผลเต็มจอ',
          title: isFullscreen ? 'ออกจากโหมดเต็มจอ (Esc)' : 'แสดงผลเต็มจอ',
          className: `p-2.5 rounded-xl border shadow-xs transition-colors ${
            isFullscreen
              ? 'border-pink-400/80 bg-pink-500/20 text-pink-700 dark:text-pink-300'
              : 'border-white/60 dark:border-white/15 bg-white/50 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-white/80 dark:hover:bg-white/20'
          }`
        }, React.createElement(isFullscreen ? Icons.Minimize2 : Icons.Maximize2, { size: 18 })),

        // Mobile Hamburger Menu Button
        React.createElement('button', {
          key: 'mobile-btn',
          onClick: () => setMobileMenuOpen(!mobileMenuOpen),
          'aria-label': 'เปิดเมนู',
          className: 'md:hidden p-2.5 rounded-xl border border-white/60 dark:border-white/15 bg-white/50 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-white/80 dark:hover:bg-white/20'
        }, React.createElement(mobileMenuOpen ? Icons.X : Icons.Menu, { size: 20 }))
      ])
    ]),

    // Mobile Navigation Drawer (Dropdown)
    mobileMenuOpen && React.createElement('div', {
      key: 'mobile-menu-drawer',
      className: 'md:hidden px-4 pt-2 pb-6 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl animate-fade-in'
    }, [
      // Mobile Semester Selection
      React.createElement('div', {
        key: 'mobile-semester',
        className: 'mb-4 pt-2'
      }, [
        React.createElement('span', {
          className: 'text-xs font-heading font-semibold text-slate-400 uppercase tracking-wider block mb-2'
        }, 'เลือกภาคเรียน'),
        React.createElement('div', {
          className: 'grid grid-cols-3 gap-2'
        }, [
          { val: 'all', label: 'ทั้งหมด' },
          { val: '1', label: 'ภาคเรียนที่ 1' },
          { val: '2', label: 'ภาคเรียนที่ 2' }
        ].map(s => React.createElement('button', {
          key: s.val,
          onClick: () => setSelectedSemester(s.val),
          className: `py-1.5 px-2 rounded-lg text-xs font-heading text-center font-medium border ${
            selectedSemester === s.val
              ? 'bg-blue-50 border-blue-500 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 dark:border-blue-600'
              : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
          }`
        }, s.label)))
      ]),

      // Mobile Nav Links
      React.createElement('div', {
        key: 'mobile-links',
        className: 'space-y-1'
      }, navItems.map(item => {
        const isActive = activeTab === item.id;
        return React.createElement('button', {
          key: item.id,
          onClick: () => handleNavClick(item.id),
          className: `w-full text-left px-3 py-2.5 rounded-xl font-heading text-sm font-medium flex items-center justify-between ${
            isActive
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`
        }, [
          React.createElement('div', {
            key: 'item-content',
            className: 'flex items-center gap-3'
          }, [
            React.createElement(item.icon, { size: 18 }),
            React.createElement('span', null, item.label)
          ]),
          item.badge && React.createElement('span', {
            key: 'item-badge',
            className: `text-xs px-2 py-0.5 rounded-full font-mono ${
              isActive ? 'bg-white/20 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`
          }, item.badge)
        ]);
      }))
    ])
  ]);
}

if (typeof window !== 'undefined') {
  window.Navbar = Navbar;
}
