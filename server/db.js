const fs = require('fs');
const path = require('path');
const {
  initialUsers,
  initialCourses,
  initialPathways,
  initialTransactions,
  initialProgress,
} = require('./seedData');

const DB_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DB_DIR, 'store.json');

// Ensure db directory exists
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

function initDB() {
  if (!fs.existsSync(DB_FILE)) {
    const defaultData = {
      users: initialUsers,
      courses: initialCourses,
      pathways: initialPathways,
      transactions: initialTransactions,
      progress: initialProgress,
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2), 'utf-8');
    console.log('Database initialized and seeded successfully at', DB_FILE);
    return defaultData;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading DB_FILE, re-seeding:', err);
    const defaultData = {
      users: initialUsers,
      courses: initialCourses,
      pathways: initialPathways,
      transactions: initialTransactions,
      progress: initialProgress,
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2), 'utf-8');
    return defaultData;
  }
}

let memoryDb = initDB();

function saveDB() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(memoryDb, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to write to DB_FILE:', err);
  }
}

const db = {
  // Users
  getUsers: () => memoryDb.users,
  getUserById: (id) => memoryDb.users.find((u) => u.id === id),
  getUserByEmail: (email) => memoryDb.users.find((u) => u.email.toLowerCase() === email.toLowerCase()),
  addUser: (user) => {
    memoryDb.users.push(user);
    saveDB();
    return user;
  },
  updateUser: (id, updates) => {
    const index = memoryDb.users.findIndex((u) => u.id === id);
    if (index !== -1) {
      memoryDb.users[index] = { ...memoryDb.users[index], ...updates };
      saveDB();
      return memoryDb.users[index];
    }
    return null;
  },

  // Courses
  getCourses: () => memoryDb.courses,
  getCourseById: (id) => memoryDb.courses.find((c) => c.id === id || c.slug === id),
  addCourse: (course) => {
    memoryDb.courses.unshift(course);
    saveDB();
    return course;
  },
  updateCourse: (id, updates) => {
    const index = memoryDb.courses.findIndex((c) => c.id === id);
    if (index !== -1) {
      memoryDb.courses[index] = { ...memoryDb.courses[index], ...updates };
      saveDB();
      return memoryDb.courses[index];
    }
    return null;
  },
  deleteCourse: (id) => {
    memoryDb.courses = memoryDb.courses.filter((c) => c.id !== id);
    saveDB();
    return true;
  },

  // Reviews
  addReview: (courseId, review) => {
    const course = memoryDb.courses.find((c) => c.id === courseId);
    if (course) {
      if (!course.reviews) course.reviews = [];
      course.reviews.unshift(review);
      course.ratingCount = (course.ratingCount || 0) + 1;
      // Recalculate average
      const sum = course.reviews.reduce((acc, r) => acc + r.rating, 0);
      course.rating = parseFloat((sum / course.reviews.length).toFixed(2));
      saveDB();
      return review;
    }
    return null;
  },

  // Pathways
  getPathways: () => memoryDb.pathways,
  getPathwayById: (id) => memoryDb.pathways.find((p) => p.id === id || p.slug === id),

  // Transactions
  getTransactions: () => memoryDb.transactions,
  addTransaction: (tx) => {
    memoryDb.transactions.unshift(tx);
    saveDB();
    return tx;
  },
  updateTransaction: (id, updates) => {
    const index = memoryDb.transactions.findIndex((t) => t.id === id);
    if (index !== -1) {
      memoryDb.transactions[index] = { ...memoryDb.transactions[index], ...updates };
      saveDB();
      return memoryDb.transactions[index];
    }
    return null;
  },

  // Progress
  getProgress: (userId, courseId) => {
    const key = `${userId}_${courseId}`;
    return memoryDb.progress[key] || {
      userId,
      courseId,
      completedLessonIds: [],
      progressPercent: 0,
      quizPassed: false,
      quizScore: null,
      certificateIssued: false,
      certificateId: null,
      updatedAt: null,
    };
  },
  getAllUserProgress: (userId) => {
    const results = {};
    for (const [key, val] of Object.entries(memoryDb.progress)) {
      if (val.userId === userId) {
        results[val.courseId] = val;
      }
    }
    return results;
  },
  saveProgress: (userId, courseId, data) => {
    const key = `${userId}_${courseId}`;
    const existing = memoryDb.progress[key] || {
      userId,
      courseId,
      completedLessonIds: [],
      progressPercent: 0,
      quizPassed: false,
      quizScore: null,
      certificateIssued: false,
      certificateId: null,
    };
    memoryDb.progress[key] = {
      ...existing,
      ...data,
      userId,
      courseId,
      updatedAt: new Date().toISOString(),
    };
    saveDB();
    return memoryDb.progress[key];
  },
};

module.exports = db;
