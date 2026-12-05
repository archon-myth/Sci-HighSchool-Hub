// ==========================================
// Sci-HighSchool-Hub: Main React Application
// Senior Full-Stack SPA Architecture
// ==========================================

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error ? String(error.message || error) : 'Unknown error' };
  }
  render() {
    if (this.state.hasError) {
      return React.createElement('div', {
        className: 'min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-950 text-center'
      }, [
        React.createElement('div', {
          key: 'eb-box',
          className: 'max-w-md w-full p-6 rounded-3xl bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800 shadow-xl space-y-4'
        }, [
          React.createElement('h2', {
            key: 'eb-title',
            className: 'font-heading font-bold text-xl text-rose-600 dark:text-rose-400'
          }, 'เกิดข้อผิดพลาดในการแสดงผล'),
          React.createElement('p', {
            key: 'eb-msg',
            className: 'text-xs font-mono text-slate-500 dark:text-slate-400 break-words bg-slate-100 dark:bg-slate-800 p-3 rounded-xl'
          }, this.state.errorMessage),
          React.createElement('button', {
            key: 'eb-btn',
            onClick: () => window.location.reload(),
            className: 'px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-heading text-sm font-semibold transition-colors'
          }, 'โหลดหน้าเว็บใหม่')
        ])
      ]);
    }
    return this.props.children;
  }
}

function App() {
  // Data Sources (from window globals)
  const allLessons = window.LESSONS_DATA || [];
  const allQuizzes = window.QUIZZES_DATA || [];

  // Navigation State
  const [activeTab, setActiveTab] = React.useState('lessons'); // 'lessons' | 'quizzes' | 'progress' | 'about'
  const [selectedSemester, setSelectedSemester] = React.useState('all'); // 'all' | '1' | '2'
  const [selectedSubject, setSelectedSubject] = React.useState('all'); // 'all' | 'biology' | 'chemistry' | 'physics' | 'earth-space'
  const [selectedGrade, setSelectedGrade] = React.useState('all'); // 'all' | 'm4' | 'm5' | 'm6'
  const [selectedTrack, setSelectedTrack] = React.useState('all'); // 'all' | 'core' | 'elective'
  const [selectedStatus, setSelectedStatus] = React.useState('all'); // 'all' | 'unread' | 'read' | 'unquizzed' | 'quizzed'
  const [onlyBookmarked, setOnlyBookmarked] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');

  // Modal States
  const [modalLesson, setModalLesson] = React.useState(null);
  const [flashcardsLesson, setFlashcardsLesson] = React.useState(null);
  const [activeQuizLessonId, setActiveQuizLessonId] = React.useState(null);
  const [customQuizSession, setCustomQuizSession] = React.useState(null);
  const [shareToast, setShareToast] = React.useState('');
  const [showShareGuide, setShowShareGuide] = React.useState(false);

  // LocalStorage Persistent States
  const [theme, setTheme] = React.useState(() => {
    try {
      const savedTheme = localStorage.getItem('sci_m5_theme');
      if (savedTheme) return savedTheme;
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch (e) {
      return 'light';
    }
  });

  const [weatherMode, setWeatherMode] = React.useState(() => {
    try {
      const saved = localStorage.getItem('sci_m5_weather_mode');
      if (saved) return saved;
      return localStorage.getItem('sci_m5_rain_mode') === 'true' ? 'rain' : 'off';
    } catch (e) {
      return 'off';
    }
  });

  const [readLessons, setReadLessons] = React.useState(() => {
    try {
      const saved = localStorage.getItem('sci_m5_read_lessons');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [quizScores, setQuizScores] = React.useState(() => {
    try {
      const saved = localStorage.getItem('sci_m5_quiz_scores');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  const [quizHistory, setQuizHistory] = React.useState(() => {
    try {
      const saved = localStorage.getItem('sci_m5_quiz_history');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  const [bookmarks, setBookmarks] = React.useState(() => {
    try {
      const saved = localStorage.getItem('sci_m5_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Sync Theme with DOM
  React.useEffect(() => {
    try {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      localStorage.setItem('sci_m5_theme', theme);
    } catch (e) {}
  }, [theme]);

  // Sync Read Lessons with LocalStorage
  React.useEffect(() => {
    try {
      localStorage.setItem('sci_m5_read_lessons', JSON.stringify(readLessons));
    } catch (e) {}
  }, [readLessons]);

  // Sync Quiz Scores with LocalStorage
  React.useEffect(() => {
    try {
      localStorage.setItem('sci_m5_quiz_scores', JSON.stringify(quizScores));
    } catch (e) {}
  }, [quizScores]);

  // Sync Weather Mode with LocalStorage
  React.useEffect(() => {
    try {
      localStorage.setItem('sci_m5_weather_mode', weatherMode);
    } catch (e) {}
  }, [weatherMode]);

  // Sync URL Hash for Deep-Linking (#lesson=id, #quiz=id, #tab=...)
  React.useEffect(() => {
    const applyHash = () => {
      try {
        const hash = window.location.hash || '';
        const params = new URLSearchParams(hash.replace(/^#/, ''));
        const lessonId = params.get('lesson');
        const quizId = params.get('quiz');
        const tab = params.get('tab');

        if (lessonId) {
          const found = allLessons.find(l => l.id === lessonId);
          if (found) {
            setModalLesson(found);
            setActiveQuizLessonId(null);
            return;
          }
        }
        if (quizId) {
          const found = allLessons.find(l => l.id === quizId);
          if (found) {
            setActiveQuizLessonId(quizId);
            setModalLesson(null);
            return;
          }
        }
        if (tab && ['lessons', 'formulas', 'quizzes', 'progress', 'about'].includes(tab)) {
          setActiveTab(tab);
        }
      } catch (e) {}
    };

    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, [allLessons]);

  const updateUrlHash = (nextHash) => {
    try {
      const target = nextHash ? `#${nextHash}` : window.location.pathname + window.location.search;
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', target);
      } else if (nextHash) {
        window.location.hash = nextHash;
      }
    } catch (e) {}
  };

  // Share Link Handler
  const handleShare = async (lesson) => {
    const isLocalFile = window.location.protocol === 'file:';
    if (isLocalFile) {
      setShowShareGuide(true);
      return;
    }

    const baseUrl = `${window.location.origin}${window.location.pathname}${window.location.search}`;
    const shareHash = lesson ? `#lesson=${lesson.id}` : (activeTab !== 'lessons' ? `#tab=${activeTab}` : '');
    const shareUrl = `${baseUrl}${shareHash}`;
    const shareTitle = lesson ? `${lesson.title} | Sci-Hub Knowledge Hub` : 'Sci-Hub Knowledge Hub | ศูนย์รวมความรู้วิทยาศาสตร์ ม.ปลาย (ม.4–ม.6)';
    const shareText = lesson ? `มาอ่านสรุปบทเรียน "${lesson.title}" (${lesson.subjectName}) กัน!` : `ศูนย์รวมความรู้วิทยาศาสตร์ ม.ปลาย (ม.4–ม.6) ครบ ${allLessons.length} บทเรียน พร้อมแบบทดสอบ ${allQuizzes.length} ข้อ`;

    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        return;
      } catch (e) {
        if (e && e.name === 'AbortError') return;
      }
    }

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const ta = document.createElement('textarea');
        ta.value = shareUrl;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setShareToast(lesson ? `คัดลอกลิงก์บทเรียน "${lesson.title}" แล้ว!` : 'คัดลอกลิงก์เว็บไซต์แล้ว! ส่งให้เพื่อนได้เลย');
      setTimeout(() => setShareToast(''), 3200);
    } catch (e) {
      window.prompt('คัดลอกลิงก์ด้านล่างเพื่อแชร์:', shareUrl);
    }
  };

  // Handlers
  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const applyDom = () => {
      if (nextTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      setTheme(nextTheme);
    };

    if (typeof document.startViewTransition === 'function') {
      try {
        document.startViewTransition(() => {
          if (typeof ReactDOM !== 'undefined' && ReactDOM.flushSync) {
            ReactDOM.flushSync(applyDom);
          } else {
            applyDom();
          }
        });
        return;
      } catch (e) {}
    }

    document.documentElement.classList.add('theme-transitioning');
    applyDom();
    setTimeout(() => {
      document.documentElement.classList.remove('theme-transitioning');
    }, 650);
  };

  const toggleReadLesson = (lessonId) => {
    setReadLessons(prev => {
      if (prev.includes(lessonId)) {
        return prev.filter(id => id !== lessonId);
      } else {
        return [...prev, lessonId];
      }
    });
  };

  // Sync Quiz History & Bookmarks with LocalStorage
  React.useEffect(() => {
    try {
      localStorage.setItem('sci_m5_quiz_history', JSON.stringify(quizHistory));
    } catch (e) {}
  }, [quizHistory]);

  React.useEffect(() => {
    try {
      localStorage.setItem('sci_m5_bookmarks', JSON.stringify(bookmarks));
    } catch (e) {}
  }, [bookmarks]);

  // Body scroll lock when any modal is open
  React.useEffect(() => {
    const anyModalOpen = Boolean(modalLesson || flashcardsLesson || activeQuizLessonId || showShareGuide);
    if (anyModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [modalLesson, flashcardsLesson, activeQuizLessonId, showShareGuide]);

  // Close ShareGuide on Escape
  React.useEffect(() => {
    if (!showShareGuide) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShowShareGuide(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showShareGuide]);

  const handleSaveQuizResult = (lessonId, result, passedQuizzes) => {
    if (lessonId === '__mistakes__') {
      const resolvedIds = new Set(
        (passedQuizzes || [])
          .filter(q => !(result.wrongQuestionIds || []).includes(q.id))
          .map(q => q.id)
      );
      if (resolvedIds.size > 0) {
        setQuizScores(prev => {
          const next = {};
          Object.keys(prev).forEach(k => {
            const entry = prev[k];
            if (entry && Array.isArray(entry.wrongQuestionIds)) {
              next[k] = Object.assign({}, entry, {
                wrongQuestionIds: entry.wrongQuestionIds.filter(id => !resolvedIds.has(id))
              });
            } else {
              next[k] = entry;
            }
          });
          return next;
        });
      }
      return;
    }
    if (lessonId === '__mock__') {
      setQuizHistory(prev => ({
        ...prev,
        __mock__: [...(prev.__mock__ || []), result]
      }));
      return;
    }
    setQuizScores(prev => ({
      ...prev,
      [lessonId]: result
    }));
    setQuizHistory(prev => ({
      ...prev,
      [lessonId]: [...(prev[lessonId] || []), result]
    }));
  };

  const toggleBookmark = (lessonId) => {
    setBookmarks(prev =>
      prev.includes(lessonId) ? prev.filter(id => id !== lessonId) : [...prev, lessonId]
    );
  };

  const handleExportProgress = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: 'Sci-HighSchool-Hub',
      readLessons,
      quizScores,
      quizHistory,
      bookmarks,
      theme,
      weatherMode
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sci-hub-progress-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setShareToast('ส่งออกข้อมูลความก้าวหน้า (JSON) แล้ว!');
    setTimeout(() => setShareToast(''), 3000);
  };

  const handleImportProgress = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (Array.isArray(data.readLessons)) setReadLessons(data.readLessons);
        if (data.quizScores && typeof data.quizScores === 'object') setQuizScores(data.quizScores);
        if (data.quizHistory && typeof data.quizHistory === 'object') setQuizHistory(data.quizHistory);
        if (Array.isArray(data.bookmarks)) setBookmarks(data.bookmarks);
        if (data.theme === 'dark' || data.theme === 'light') setTheme(data.theme);
        if (typeof data.weatherMode === 'string') setWeatherMode(data.weatherMode);
        setShareToast('นำเข้าข้อมูลความก้าวหน้าสำเร็จ!');
        setTimeout(() => setShareToast(''), 3000);
      } catch (err) {
        window.alert('ไฟล์ JSON ไม่ถูกต้อง ไม่สามารถนำเข้าข้อมูลได้');
      }
    };
    reader.readAsText(file);
  };

  const handleResetProgress = () => {
    setReadLessons([]);
    setQuizScores({});
    setQuizHistory({});
    setBookmarks([]);
    try {
      localStorage.removeItem('sci_m5_read_lessons');
      localStorage.removeItem('sci_m5_quiz_scores');
      localStorage.removeItem('sci_m5_quiz_history');
      localStorage.removeItem('sci_m5_bookmarks');
    } catch (e) {}
  };

  const handleStartQuiz = (lessonId) => {
    setCustomQuizSession(null);
    setActiveQuizLessonId(lessonId);
    updateUrlHash(`quiz=${lessonId}`);
  };

  const handleStartCustomQuiz = (session) => {
    setActiveQuizLessonId(null);
    setCustomQuizSession(session);
  };

  const handleCloseQuiz = () => {
    setActiveQuizLessonId(null);
    setCustomQuizSession(null);
    updateUrlHash(activeTab !== 'lessons' ? `tab=${activeTab}` : '');
  };

  const handleOpenLessonModal = (lesson) => {
    setModalLesson(lesson);
    updateUrlHash(`lesson=${lesson.id}`);
  };

  const handleCloseLessonModal = () => {
    setModalLesson(null);
    updateUrlHash(activeTab !== 'lessons' ? `tab=${activeTab}` : '');
  };

  // Filter lessons based on current state
  const matchingLessons = React.useMemo(() => {
    const base = typeof window.filterLessons === 'function'
      ? window.filterLessons(
          selectedSemester,
          selectedSubject,
          searchQuery,
          selectedGrade,
          selectedTrack,
          onlyBookmarked ? bookmarks : null
        )
      : allLessons;
    if (selectedStatus === 'all') return base;
    return base.filter(l => {
      if (selectedStatus === 'unread') return !readLessons.includes(l.id);
      if (selectedStatus === 'read') return readLessons.includes(l.id);
      if (selectedStatus === 'unquizzed') return !quizScores[l.id];
      if (selectedStatus === 'quizzed') return !!quizScores[l.id];
      return true;
    });
  }, [allLessons, selectedSemester, selectedSubject, searchQuery, selectedGrade, selectedTrack, selectedStatus, onlyBookmarked, bookmarks, readLessons, quizScores]);

  // Stats for navbar badge
  const progressStats = {
    completedCount: readLessons.length,
    totalCount: allLessons.length
  };

  // Active quiz session lesson and questions (normal or custom/mock/mistake review)
  const activeQuizLesson = customQuizSession
    ? customQuizSession.lesson
    : (activeQuizLessonId ? allLessons.find(l => l.id === activeQuizLessonId) : null);
  const activeQuizQuestions = React.useMemo(() => {
    if (customQuizSession) return customQuizSession.quizzes || [];
    if (activeQuizLessonId && typeof window.getQuizzesByLessonId === 'function') {
      return window.getQuizzesByLessonId(activeQuizLessonId);
    }
    return [];
  }, [customQuizSession, activeQuizLessonId]);
  const activeQuizTimeLimit = customQuizSession ? (customQuizSession.timeLimitSeconds || 0) : 0;

  return React.createElement('div', {
    className: 'relative min-h-screen text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200'
  }, [
    // 0. Interactive Rainbow Pixel Background & Atmospheric Weather Overlay (hidden during reading/quiz for focus)
    !(modalLesson || activeQuizLesson) && window.RainbowPixelBg && React.createElement(window.RainbowPixelBg, { key: 'rainbow-bg' }),
    !(modalLesson || activeQuizLesson) && window.WeatherEffect && React.createElement(window.WeatherEffect, { key: 'weather-effect', mode: weatherMode }),

    // 1. Navbar
    React.createElement(Navbar, {
      key: 'navbar',
      activeTab,
      setActiveTab,
      selectedSemester,
      setSelectedSemester,
      theme,
      toggleTheme,
      weatherMode,
      setWeatherMode,
      progressStats,
      onShare: handleShare
    }),

    // 2. Main View Content Router
    React.createElement('main', {
      key: 'main-content',
      className: 'relative z-10 flex-1 pb-20 md:pb-0'
    }, [
      // View: Lessons (Home)
      activeTab === 'lessons' && React.createElement(React.Fragment, { key: 'view-lessons' }, [
        React.createElement(Hero, {
          searchQuery,
          setSearchQuery,
          onExploreClick: () => {
            const el = document.getElementById('lessons-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          },
          onTakeQuizClick: () => {
            setActiveTab('quizzes');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          },
          stats: window.getHubStats ? window.getHubStats() : {}
        }),

        React.createElement(SubjectFilter, {
          selectedSubject,
          setSelectedSubject,
          selectedSemester,
          setSelectedSemester,
          selectedGrade,
          setSelectedGrade,
          selectedTrack,
          setSelectedTrack,
          selectedStatus,
          setSelectedStatus,
          onlyBookmarked,
          setOnlyBookmarked,
          bookmarkCount: bookmarks.length,
          totalMatchingLessons: matchingLessons.length,
          onResetFilters: () => {
            setSelectedSubject('all');
            setSelectedSemester('all');
            setSelectedGrade('all');
            setSelectedTrack('all');
            setSelectedStatus('all');
            setOnlyBookmarked(false);
            setSearchQuery('');
          }
        }),

        // Lessons Grid Section
        React.createElement('section', {
          key: 'lessons-grid-sec',
          className: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16'
        }, [
          matchingLessons.length > 0 ? (
            React.createElement('div', {
              className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
            }, matchingLessons.map(lesson => React.createElement(LessonCard, {
              key: lesson.id,
              lesson,
              isRead: readLessons.includes(lesson.id),
              quizResult: quizScores[lesson.id] || null,
              isBookmarked: bookmarks.includes(lesson.id),
              onToggleBookmark: toggleBookmark,
              onOpenModal: handleOpenLessonModal,
              onStartQuiz: handleStartQuiz
            })))
          ) : (
            // Empty State
            React.createElement('div', {
              className: 'text-center py-16 px-4 bg-white dark:bg-slate-800/80 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 max-w-xl mx-auto'
            }, [
              React.createElement(Icons.Search, { size: 48, className: 'mx-auto text-slate-400 mb-4' }),
              React.createElement('h3', {
                className: 'font-heading font-bold text-lg text-slate-800 dark:text-white mb-2'
              }, 'ไม่พบบทเรียนที่ตรงกับคำค้นหา'),
              React.createElement('p', {
                className: 'text-sm text-slate-500 dark:text-slate-400 mb-6'
              }, `ไม่พบบทเรียนที่ตรงกับ "${searchQuery}" ในตัวกรองปัจจุบัน ลองค้นหาด้วยคำสำคัญอื่น หรือรีเซ็ตตัวกรอง`),
              React.createElement('button', {
                onClick: () => {
                  setSearchQuery('');
                  setSelectedSubject('all');
                  setSelectedSemester('all');
                  setSelectedGrade('all');
                  setSelectedTrack('all');
                  setSelectedStatus('all');
                  setOnlyBookmarked(false);
                },
                className: 'px-5 py-2.5 rounded-xl bg-blue-600 text-white font-heading text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm'
              }, 'ล้างการค้นหาและตัวกรองทั้งหมด')
            ])
          )
        ])
      ]),

      // View: Formulas Hub
      activeTab === 'formulas' && window.FormulaHub && React.createElement(window.FormulaHub, {
        key: 'view-formulas',
        allLessons,
        onSelectLesson: handleOpenLessonModal
      }),

      // View: Quizzes Center
      activeTab === 'quizzes' && React.createElement(QuizCenter, {
        key: 'view-quizzes',
        allLessons,
        allQuizzes,
        quizScores,
        onStartQuiz: handleStartQuiz,
        onStartCustomQuiz: handleStartCustomQuiz
      }),

      // View: Progress Dashboard
      activeTab === 'progress' && React.createElement(ProgressDashboard, {
        key: 'view-progress',
        allLessons,
        readLessons,
        quizScores,
        quizHistory,
        bookmarks,
        onExportProgress: handleExportProgress,
        onImportProgress: handleImportProgress,
        onResetProgress: handleResetProgress,
        onSelectLesson: handleOpenLessonModal,
        onStartQuiz: handleStartQuiz
      }),

      // View: About Section
      activeTab === 'about' && React.createElement(AboutSection, {
        key: 'view-about'
      })
    ]),

    // 3. Footer
    React.createElement(Footer, {
      key: 'footer',
      setActiveTab,
      setSelectedSemester,
      setSelectedSubject
    }),

    // Mobile Bottom Navigation Bar (Thumb-friendly)
    React.createElement('nav', {
      key: 'mobile-bottom-nav',
      'aria-label': 'เมนูหลักมือถือ',
      className: 'md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-1.5 py-1.5 shadow-lg'
    }, React.createElement('div', {
      className: 'grid grid-cols-5 gap-1 max-w-md mx-auto'
    }, [
      { id: 'lessons', label: 'บทเรียน', icon: Icons.BookOpen },
      { id: 'formulas', label: 'สูตร', icon: Icons.Zap },
      { id: 'quizzes', label: 'ควิซ', icon: Icons.HelpCircle },
      { id: 'progress', label: 'สถิติ', icon: Icons.Activity },
      { id: 'about', label: 'ผู้จัดทำ', icon: Icons.Users }
    ].map(tab => {
      const isActive = activeTab === tab.id;
      return React.createElement('button', {
        key: tab.id,
        onClick: () => {
          setActiveTab(tab.id);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
        className: `flex flex-col items-center justify-center py-1.5 rounded-xl font-heading text-[11px] font-medium transition-colors ${
          isActive
            ? 'text-pink-600 dark:text-sky-400 bg-pink-50/80 dark:bg-sky-950/50 font-semibold'
            : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
        }`
      }, [
        React.createElement(tab.icon, { size: 18 }),
        React.createElement('span', { className: 'mt-0.5' }, tab.label)
      ]);
    }))),

    // 4. Modals (Overlays)
    modalLesson && React.createElement(LessonModal, {
      key: 'modal-lesson-view',
      lesson: modalLesson,
      isOpen: !!modalLesson,
      onClose: handleCloseLessonModal,
      isRead: readLessons.includes(modalLesson.id),
      onToggleRead: toggleReadLesson,
      isBookmarked: bookmarks.includes(modalLesson.id),
      onToggleBookmark: toggleBookmark,
      onStartQuiz: handleStartQuiz,
      onOpenFlashcards: (l) => setFlashcardsLesson(l),
      onSelectLesson: handleOpenLessonModal,
      allLessons,
      onShare: handleShare
    }),

    flashcardsLesson && window.FlashcardsModal && React.createElement(window.FlashcardsModal, {
      key: 'modal-flashcards',
      isOpen: !!flashcardsLesson,
      onClose: () => setFlashcardsLesson(null),
      lesson: flashcardsLesson
    }),

    activeQuizLesson && React.createElement(QuizActiveModal, {
      key: 'modal-quiz-active',
      isOpen: !!activeQuizLesson,
      onClose: handleCloseQuiz,
      lesson: activeQuizLesson,
      quizzes: activeQuizQuestions,
      onSaveQuizResult: handleSaveQuizResult,
      timeLimitSeconds: activeQuizTimeLimit
    }),

    // Share Toast Notification
    shareToast && React.createElement('div', {
      key: 'share-toast',
      className: 'fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-sky-500 text-white font-heading text-sm font-semibold shadow-xl flex items-center gap-2 animate-fade-in'
    }, [
      React.createElement(Icons.CheckCircle, { key: 'st-icon', size: 18 }),
      React.createElement('span', { key: 'st-txt' }, shareToast)
    ]),

    // Local File Share Guide Modal
    showShareGuide && React.createElement('div', {
      key: 'share-guide-modal',
      className: 'fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in'
    }, React.createElement('div', {
      className: 'bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-pink-200 dark:border-slate-700 space-y-4'
    }, [
      React.createElement('div', { key: 'sg-head', className: 'flex items-center justify-between' }, [
        React.createElement('h3', { className: 'font-heading font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2' }, [
          React.createElement(Icons.Share2, { size: 20, className: 'text-pink-500' }),
          React.createElement('span', null, 'วิธีแชร์เป็นลิงก์ออนไลน์ (ฟรี)')
        ]),
        React.createElement('button', {
          onClick: () => setShowShareGuide(false),
          className: 'p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
        }, React.createElement(Icons.X, { size: 18 }))
      ]),
      React.createElement('p', { key: 'sg-desc', className: 'text-sm text-slate-600 dark:text-slate-300 leading-relaxed' },
        'ตอนนี้เว็บเปิดจากไฟล์ในเครื่อง (file://) จึงยังไม่มีลิงก์ https:// สำหรับส่งให้คนอื่น หากต้องการลิงก์แชร์ใน 10 วินาที ทำตามนี้ได้เลยครับ:'
      ),
      React.createElement('ol', { key: 'sg-steps', className: 'text-sm text-slate-700 dark:text-slate-200 space-y-2 bg-gradient-to-br from-pink-50/70 to-sky-50/70 dark:from-slate-800 dark:to-slate-800/80 p-4 rounded-2xl border border-pink-100 dark:border-slate-700' }, [
        React.createElement('li', { key: 's1' }, '1. กดปุ่มเปิดเว็บ Netlify Drop ด้านล่าง'),
        React.createElement('li', { key: 's2' }, '2. ลากโฟลเดอร์โปรเจกต์นี้ (หรือไฟล์ index.html) ไปวางในหน้าเว็บ'),
        React.createElement('li', { key: 's3' }, '3. จะได้ลิงก์ https://... ทันที กดปุ่ม "แชร์ลิงก์" บนเว็บใหม่เพื่อส่งให้เพื่อนและครูได้เลย!')
      ]),
      React.createElement('div', { key: 'sg-actions', className: 'flex items-center justify-end gap-2 pt-1' }, [
        React.createElement('button', {
          onClick: () => setShowShareGuide(false),
          className: 'px-4 py-2 rounded-xl text-sm font-heading font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
        }, 'ปิด'),
        React.createElement('a', {
          href: 'https://app.netlify.com/drop',
          target: '_blank',
          rel: 'noopener noreferrer',
          className: 'px-4 py-2 rounded-xl text-sm font-heading font-semibold bg-gradient-to-r from-pink-500 to-sky-500 text-white shadow-md hover:opacity-95 flex items-center gap-1.5'
        }, [
          React.createElement('span', null, 'เปิด Netlify Drop'),
          React.createElement(Icons.ExternalLink, { size: 15 })
        ])
      ])
    ]))
  ]);
}

// Mount React Root with ErrorBoundary
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('root');
  if (container && typeof ReactDOM !== 'undefined') {
    const root = ReactDOM.createRoot(container);
    root.render(React.createElement(ErrorBoundary, null, React.createElement(App)));
  }
});

if (typeof window !== 'undefined') {
  window.App = App;
}
