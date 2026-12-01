const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticate } = require('../middleware/auth');

// Get all courses with multi-criteria filtering
router.get('/', (req, res) => {
  let courses = db.getCourses();
  const {
    category,
    priceTier,
    level,
    language,
    search,
    isOriginal,
    status,
    includeAll,
  } = req.query;

  // By default, non-admins see published courses only
  if (includeAll !== 'true') {
    courses = courses.filter((c) => c.status === 'published' || !c.status);
  } else if (status) {
    courses = courses.filter((c) => c.status === status);
  }

  // Category filter
  if (category && category !== 'All') {
    courses = courses.filter((c) => c.category === category);
  }

  // Price Tier filter
  if (priceTier && priceTier !== 'All') {
    if (priceTier === 'free') {
      courses = courses.filter((c) => c.price === 0);
    } else if (priceTier === 'under_500') {
      courses = courses.filter((c) => c.price > 0 && c.price <= 500);
    } else if (priceTier === 'under_1500') {
      courses = courses.filter((c) => c.price > 500 && c.price <= 1500);
    } else if (priceTier === 'above_1500') {
      courses = courses.filter((c) => c.price > 1500);
    }
  }

  // Skill Level filter
  if (level && level !== 'All') {
    courses = courses.filter((c) => c.level.toLowerCase().includes(level.toLowerCase()));
  }

  // Language filter
  if (language && language !== 'All') {
    courses = courses.filter((c) => c.language.toLowerCase().includes(language.toLowerCase()));
  }

  // Skillora Originals Only
  if (isOriginal === 'true') {
    courses = courses.filter((c) => c.isOriginal === true);
  }

  // Instant Search
  if (search && search.trim() !== '') {
    const q = search.toLowerCase().trim();
    courses = courses.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.instructor.name.toLowerCase().includes(q) ||
        (c.outcomes && c.outcomes.some((o) => o.toLowerCase().includes(q)))
    );
  }

  res.json({
    count: courses.length,
    courses,
  });
});

// Get course by ID or slug
router.get('/:id', (req, res) => {
  const course = db.getCourseById(req.params.id);
  if (!course) {
    return res.status(404).json({ error: 'Course not found' });
  }
  res.json({ course });
});

// Create new course (Creator Studio)
router.post('/', authenticate, (req, res) => {
  const {
    title,
    subtitle,
    category,
    level = 'Beginner',
    language = 'English',
    price = 499,
    originalPrice = 999,
    thumbnail,
    previewVideoUrl,
    outcomes = [],
    modules = [],
    isOriginal = false,
  } = req.body;

  if (!title || !subtitle || !category) {
    return res.status(400).json({ error: 'Title, subtitle, and category are required' });
  }

  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');

  const id = `crs_${Date.now()}`;
  const user = req.user;

  // Calculate total duration in minutes from modules
  let totalMinutes = 0;
  modules.forEach((mod) => {
    (mod.lessons || []).forEach((l) => {
      const match = (l.duration || '').match(/\d+/);
      if (match) totalMinutes += parseInt(match[0], 10);
      else totalMinutes += 15;
    });
  });
  if (totalMinutes === 0) totalMinutes = 180;

  const newCourse = {
    id,
    title,
    slug,
    subtitle,
    category,
    isOriginal: isOriginal || user.role === 'admin',
    priceTier: price === 0 ? 'free' : price <= 500 ? 'short_focused' : price <= 1500 ? 'comprehensive' : 'advanced',
    price: Number(price),
    originalPrice: Number(originalPrice) || Number(price) * 2,
    discountPercent: originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0,
    rating: 5.0,
    ratingCount: 1,
    enrolledCount: 0,
    level,
    language,
    durationMinutes: totalMinutes,
    lastUpdated: 'November 2026',
    thumbnail: thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80',
    previewVideoUrl: previewVideoUrl || 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    verifiedOutcomeBadge: 'Verified Project Ready',
    status: user.role === 'admin' ? 'published' : 'under_moderation', // Sent to moderation queue
    instructor: {
      id: user.id,
      name: user.name,
      title: user.title || 'Educator & Subject Specialist',
      avatar: user.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
      bio: user.bio || 'Passionate creator sharing deep domain expertise on Skillora.',
    },
    outcomes: outcomes.length > 0 ? outcomes : ['Master core practical frameworks', 'Build an industry-grade portfolio capstone project', 'Direct real-world applicable knowledge'],
    resource: {
      name: `${title.replace(/\s+/g, '_')}_Quickstart_Guide.txt`,
      content: `SKILLORA COURSE GUIDE: ${title}
=====================================================
Instructor: ${user.name}
Course ID: ${id}

Core Objectives:
${outcomes.map((o, idx) => `${idx + 1}. ${o}`).join('\n')}

Skillora Verified Learning Program (c) 2026`,
    },
    quiz: [
      {
        question: `What is the core prerequisite for excelling in "${title}"?`,
        options: ['Consistent deliberate practice and completing the project milestones', 'Memorizing slides without execution', 'Paying extra fees', 'No effort needed'],
        correctIndex: 0,
        explanation: 'Active hands-on application ensures knowledge retention and demonstrable workplace readiness.',
      },
      {
        question: 'How should you apply the frameworks taught in this course?',
        options: ['Directly to real-world projects and workplace workflows', 'Leave them unused in notes', 'Only read them once', 'Copy without understanding'],
        correctIndex: 0,
        explanation: 'The curriculum is built for immediate practical deployment.',
      },
      {
        question: 'What is the primary benefit of completing all lesson modules?',
        options: ['Earning an accredited Skillora Certificate of Completion and project portfolio', 'Nothing', 'Just video watch minutes', 'Automatic grade'],
        correctIndex: 0,
        explanation: 'Completing the full curriculum unlocks your verifiable certificate and project portfolio.',
      },
    ],
    modules: modules.length > 0 ? modules : [
      {
        id: `mod_${Date.now()}_1`,
        title: 'Module 1: Foundations & Core Concepts',
        lessons: [
          { id: `les_${Date.now()}_1_1`, title: '1. Course Orientation & Setup', duration: '15m', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4', completed: false },
          { id: `les_${Date.now()}_1_2`, title: '2. Deep Dive Architecture', duration: '20m', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', completed: false },
        ]
      }
    ],
    reviews: [
      { id: `rev_${Date.now()}`, author: 'Skillora Quality Team', rating: 5, date: 'Just now', comment: 'Initial syllabus reviewed for practical outcome standards.' }
    ]
  };

  db.addCourse(newCourse);
  res.status(201).json({
    message: user.role === 'admin' ? 'Course published immediately' : 'Course submitted successfully and sent to moderation',
    course: newCourse,
  });
});

// Update course status (Admin Moderation: approve / reject)
router.patch('/:id/status', authenticate, (req, res) => {
  const { status } = req.body;
  if (!['published', 'rejected', 'under_moderation'].includes(status)) {
    return res.status(400).json({ error: 'Status must be published, rejected, or under_moderation' });
  }

  const course = db.getCourseById(req.params.id);
  if (!course) {
    return res.status(404).json({ error: 'Course not found' });
  }

  const updated = db.updateCourse(course.id, { status });
  res.json({
    message: `Course status updated to ${status}`,
    course: updated,
  });
});

// Post review on course
router.post('/:id/reviews', authenticate, (req, res) => {
  const { rating, comment } = req.body;
  if (!rating || !comment) {
    return res.status(400).json({ error: 'Rating and comment are required' });
  }

  const course = db.getCourseById(req.params.id);
  if (!course) {
    return res.status(404).json({ error: 'Course not found' });
  }

  const review = {
    id: `rev_${Date.now()}`,
    author: req.user.name || 'Verified Learner',
    rating: Number(rating),
    date: 'Just now',
    comment,
  };

  db.addReview(course.id, review);
  res.status(201).json({
    message: 'Review submitted successfully',
    review,
    course: db.getCourseById(course.id),
  });
});

module.exports = router;
