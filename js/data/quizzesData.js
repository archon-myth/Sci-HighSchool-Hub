// ==========================================
// ศูนย์รวมข้อมูลแบบทดสอบทั้งหมด (ม.4–ม.6 หลัก + เพิ่มเติม)
// ==========================================

const allQuizzes = [
  ...(typeof coreScienceQuizzes !== 'undefined' ? coreScienceQuizzes : (typeof window !== 'undefined' && window.CORE_SCIENCE_QUIZZES ? window.CORE_SCIENCE_QUIZZES : [])),
  ...(typeof m4ElectiveQuizzes !== 'undefined' ? m4ElectiveQuizzes : (typeof window !== 'undefined' && window.M4_ELECTIVE_QUIZZES ? window.M4_ELECTIVE_QUIZZES : [])),
  ...(typeof biologyQuizzes !== 'undefined' ? biologyQuizzes : (typeof window !== 'undefined' && window.BIOLOGY_QUIZZES ? window.BIOLOGY_QUIZZES : [])),
  ...(typeof chemistryQuizzes !== 'undefined' ? chemistryQuizzes : (typeof window !== 'undefined' && window.CHEMISTRY_QUIZZES ? window.CHEMISTRY_QUIZZES : [])),
  ...(typeof physicsQuizzes !== 'undefined' ? physicsQuizzes : (typeof window !== 'undefined' && window.PHYSICS_QUIZZES ? window.PHYSICS_QUIZZES : [])),
  ...(typeof earthSpaceQuizzes !== 'undefined' ? earthSpaceQuizzes : (typeof window !== 'undefined' && window.EARTH_SPACE_QUIZZES ? window.EARTH_SPACE_QUIZZES : [])),
  ...(typeof m6ElectiveQuizzes !== 'undefined' ? m6ElectiveQuizzes : (typeof window !== 'undefined' && window.M6_ELECTIVE_QUIZZES ? window.M6_ELECTIVE_QUIZZES : []))
];

// Helper to get quizzes for a specific lesson
function getQuizzesByLessonId(lessonId) {
  return allQuizzes.filter(q => q.lessonId === lessonId);
}

// Helper to get quizzes by subject and semester
function getQuizzesByFilter(subject = 'all', semester = 'all') {
  return allQuizzes.filter(q => {
    const matchSubject = subject === 'all' || q.subject === subject;
    const matchSemester = semester === 'all' || q.semester === parseInt(semester, 10);
    return matchSubject && matchSemester;
  });
}

// Attach to window
if (typeof window !== 'undefined') {
  window.QUIZZES_DATA = allQuizzes;
  window.getQuizzesByLessonId = getQuizzesByLessonId;
  window.getQuizzesByFilter = getQuizzesByFilter;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    allQuizzes,
    getQuizzesByLessonId,
    getQuizzesByFilter
  };
}
