const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticate } = require('../middleware/auth');

// Get current user's enrollments, progress, certificates, and wishlist
router.get('/', authenticate, (req, res) => {
  const userId = req.user.id;
  const user = db.getUserById(userId);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  const allCourses = db.getCourses();
  const allProgress = db.getAllUserProgress(userId);

  const enrolled = (user.enrolledCourses || []).map((courseId) => {
    const course = allCourses.find((c) => c.id === courseId);
    const prog = allProgress[courseId] || {
      progressPercent: 0,
      completedLessonIds: [],
      quizPassed: false,
      certificateIssued: false,
    };
    return {
      course,
      progress: prog,
    };
  }).filter((item) => item.course != null);

  const wishlist = (user.wishlist || []).map((courseId) => {
    return allCourses.find((c) => c.id === courseId);
  }).filter(Boolean);

  res.json({
    enrolled,
    wishlist,
    learningStreak: user.learningStreak || 5,
  });
});

// Update progress for a course
router.post('/progress/:courseId', authenticate, (req, res) => {
  const userId = req.user.id;
  const { courseId } = req.params;
  const { completedLessonId, removeLessonId } = req.body;

  const course = db.getCourseById(courseId);
  if (!course) {
    return res.status(404).json({ error: 'Course not found' });
  }

  // Count total lessons in course
  let totalLessons = 0;
  (course.modules || []).forEach((m) => {
    totalLessons += (m.lessons || []).length;
  });
  if (totalLessons === 0) totalLessons = 1;

  const currentProg = db.getProgress(userId, courseId);
  let completedSet = new Set(currentProg.completedLessonIds || []);

  if (completedLessonId) {
    completedSet.add(completedLessonId);
  }
  if (removeLessonId) {
    completedSet.delete(removeLessonId);
  }

  const completedLessonIds = Array.from(completedSet);
  const progressPercent = Math.min(100, Math.round((completedLessonIds.length / totalLessons) * 100));

  const updatedProg = db.saveProgress(userId, courseId, {
    completedLessonIds,
    progressPercent,
  });

  res.json({
    message: 'Progress updated',
    progress: updatedProg,
  });
});

// Submit quiz and unlock certificate
router.post('/quiz/:courseId', authenticate, (req, res) => {
  const userId = req.user.id;
  const { courseId } = req.params;
  const { score, passed } = req.body;

  const course = db.getCourseById(courseId);
  if (!course) {
    return res.status(404).json({ error: 'Course not found' });
  }

  const currentProg = db.getProgress(userId, courseId);
  const isPassed = Boolean(passed);

  let certificateId = currentProg.certificateId;
  let certificateIssued = currentProg.certificateIssued;
  let issuedDate = currentProg.issuedDate;

  if (isPassed && !certificateId) {
    certificateId = `SKL-${course.category.substring(0, 3).toUpperCase()}-${Date.now().toString().slice(-6)}`;
    certificateIssued = true;
    issuedDate = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }

  const updatedProg = db.saveProgress(userId, courseId, {
    quizScore: score,
    quizPassed: isPassed,
    certificateIssued,
    certificateId,
    issuedDate,
  });

  res.json({
    message: isPassed ? 'Congratulations! Quiz passed and certificate unlocked.' : 'Quiz completed. Keep learning to achieve certification.',
    progress: updatedProg,
    certificate: isPassed
      ? {
          certificateId,
          issuedTo: req.user.name,
          courseTitle: course.title,
          instructorName: course.instructor.name,
          issuedDate,
          verificationUrl: `https://verify.skillora.in/cert/${certificateId}`,
        }
      : null,
  });
});

// Toggle wishlist
router.post('/wishlist/toggle', authenticate, (req, res) => {
  const userId = req.user.id;
  const { courseId } = req.body;
  if (!courseId) {
    return res.status(400).json({ error: 'courseId is required' });
  }

  const user = db.getUserById(userId);
  let wishlist = user.wishlist || [];

  const exists = wishlist.includes(courseId);
  if (exists) {
    wishlist = wishlist.filter((id) => id !== courseId);
  } else {
    wishlist.push(courseId);
  }

  db.updateUser(userId, { wishlist });

  res.json({
    message: exists ? 'Removed from wishlist' : 'Added to wishlist',
    wishlist,
    isWishlisted: !exists,
  });
});

module.exports = router;
