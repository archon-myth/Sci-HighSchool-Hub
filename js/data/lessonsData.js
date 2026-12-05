// ==========================================
// ศูนย์รวมข้อมูลบทเรียนทั้งหมด (ม.4–ม.6 หลัก + เพิ่มเติม)
// อ้างอิงหลักสูตร สสวท. (Project 14 & SciMath)
// ==========================================

const allLessons = [
  ...(typeof coreScienceLessons !== 'undefined' ? coreScienceLessons : (typeof window !== 'undefined' && window.CORE_SCIENCE_LESSONS ? window.CORE_SCIENCE_LESSONS : [])),
  ...(typeof m4ElectiveLessons !== 'undefined' ? m4ElectiveLessons : (typeof window !== 'undefined' && window.M4_ELECTIVE_LESSONS ? window.M4_ELECTIVE_LESSONS : [])),
  ...(typeof biologyLessons !== 'undefined' ? biologyLessons : (typeof window !== 'undefined' && window.BIOLOGY_LESSONS ? window.BIOLOGY_LESSONS : [])),
  ...(typeof chemistryLessons !== 'undefined' ? chemistryLessons : (typeof window !== 'undefined' && window.CHEMISTRY_LESSONS ? window.CHEMISTRY_LESSONS : [])),
  ...(typeof physicsLessons !== 'undefined' ? physicsLessons : (typeof window !== 'undefined' && window.PHYSICS_LESSONS ? window.PHYSICS_LESSONS : [])),
  ...(typeof earthSpaceLessons !== 'undefined' ? earthSpaceLessons : (typeof window !== 'undefined' && window.EARTH_SPACE_LESSONS ? window.EARTH_SPACE_LESSONS : [])),
  ...(typeof m6ElectiveLessons !== 'undefined' ? m6ElectiveLessons : (typeof window !== 'undefined' && window.M6_ELECTIVE_LESSONS ? window.M6_ELECTIVE_LESSONS : []))
];

// Helper to get lesson by ID
function getLessonById(id) {
  return allLessons.find(lesson => lesson.id === id);
}

// Helper to filter lessons by semester, subject, searchQuery, grade, track, and bookmarks
function filterLessons(semester = 'all', subject = 'all', searchQuery = '', grade = 'all', track = 'all', bookmarkedIds = null) {
  return allLessons.filter(lesson => {
    const matchSemester = semester === 'all' || lesson.semester === parseInt(semester, 10);
    const matchSubject = subject === 'all' || lesson.subject === subject;
    const lessonGrade = lesson.grade || 'm5';
    const lessonTrack = lesson.track || 'elective';
    const matchGrade = grade === 'all' || lessonGrade === grade;
    const matchTrack = track === 'all' || lessonTrack === track;
    const matchBookmark = !bookmarkedIds || bookmarkedIds.includes(lesson.id);

    let matchQuery = true;
    if (searchQuery && searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      const titleMatch = lesson.title.toLowerCase().includes(q) || lesson.titleEn.toLowerCase().includes(q);
      const subjectMatch = lesson.subjectName.toLowerCase().includes(q);
      const tagMatch = lesson.tags && lesson.tags.some(tag => tag.toLowerCase().includes(q));
      const descMatch = lesson.shortDesc && lesson.shortDesc.toLowerCase().includes(q);
      matchQuery = titleMatch || subjectMatch || tagMatch || descMatch;
    }

    return matchSemester && matchSubject && matchGrade && matchTrack && matchBookmark && matchQuery;
  });
}

// Statistics helper
function getHubStats() {
  const term1Count = allLessons.filter(l => l.semester === 1).length;
  const term2Count = allLessons.filter(l => l.semester === 2).length;
  
  const subjectCounts = {
    biology: allLessons.filter(l => l.subject === 'biology').length,
    chemistry: allLessons.filter(l => l.subject === 'chemistry').length,
    physics: allLessons.filter(l => l.subject === 'physics').length,
    'earth-space': allLessons.filter(l => l.subject === 'earth-space').length
  };
  
  return {
    totalLessons: allLessons.length,
    totalSubjects: 4,
    totalSemesters: 2,
    term1Count,
    term2Count,
    subjectCounts
  };
}

// Attach to window
if (typeof window !== 'undefined') {
  window.LESSONS_DATA = allLessons;
  window.getLessonById = getLessonById;
  window.filterLessons = filterLessons;
  window.getHubStats = getHubStats;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    allLessons,
    getLessonById,
    filterLessons,
    getHubStats
  };
}
