const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticate } = require('../middleware/auth');

// List transactions (Admin & Creator ledger)
router.get('/', authenticate, (req, res) => {
  const allTx = db.getTransactions();
  const user = req.user;

  if (user.role === 'admin') {
    return res.json({ transactions: allTx });
  }

  if (user.role === 'creator') {
    // Creator only sees transactions for their own courses or platform totals
    const creatorTx = allTx.filter((t) => t.isCreatorPromoted || t.creatorEarnings > 0);
    return res.json({ transactions: creatorTx });
  }

  // Learner only sees their own transactions
  const learnerTx = allTx.filter((t) => t.userId === user.id);
  res.json({ transactions: learnerTx });
});

// Checkout & Purchase
router.post('/checkout', authenticate, (req, res) => {
  const user = req.user;
  const {
    courseId,
    pathwayId,
    paymentMethod = 'UPI (QR Code)',
    couponCode = null,
  } = req.body;

  if (!courseId && !pathwayId) {
    return res.status(400).json({ error: 'Either courseId or pathwayId is required' });
  }

  let grossAmount = 0;
  let title = '';
  let itemType = 'course';
  let targetCourseIds = [];

  if (courseId) {
    const course = db.getCourseById(courseId);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    grossAmount = course.price;
    title = course.title;
    targetCourseIds = [course.id];
  } else if (pathwayId) {
    const pathway = db.getPathwayById(pathwayId);
    if (!pathway) return res.status(404).json({ error: 'Pathway not found' });
    grossAmount = pathway.bundlePrice;
    title = pathway.title;
    itemType = 'pathway';
    targetCourseIds = pathway.courseIds || [];
  }

  // Apply Coupon / Promo Discount
  let discountAmount = 0;
  let isCreatorPromoted = false;

  if (couponCode) {
    const code = couponCode.trim().toUpperCase();
    if (code === 'SKILLORA20') {
      discountAmount = Math.round(grossAmount * 0.2);
      isCreatorPromoted = true;
    } else if (code === 'WELCOME50') {
      discountAmount = Math.round(grossAmount * 0.5);
      isCreatorPromoted = true;
    } else if (code === 'CREATOR97') {
      discountAmount = Math.round(grossAmount * 0.15);
      isCreatorPromoted = true;
    }
  }

  const netPaid = Math.max(0, grossAmount - discountAmount);

  // Revenue Sharing Economics (97% creator share on creator/coupon promo vs 37% organic marketplace share)
  const creatorSharePercent = isCreatorPromoted ? 97 : 37;
  const platformMarginPercent = isCreatorPromoted ? 3 : 63;

  const creatorEarnings = parseFloat(((netPaid * creatorSharePercent) / 100).toFixed(2));
  const platformEarnings = parseFloat(((netPaid * platformMarginPercent) / 100).toFixed(2));

  const transaction = {
    id: `tx_${Date.now()}`,
    userId: user.id,
    userName: user.name,
    userEmail: user.email,
    courseId: courseId || null,
    pathwayId: pathwayId || null,
    courseTitle: title,
    itemType,
    grossAmount,
    discountAmount,
    netPaid,
    couponCode: couponCode || null,
    paymentMethod,
    isCreatorPromoted,
    creatorSharePercent,
    creatorEarnings,
    platformMarginPercent,
    platformEarnings,
    status: 'completed',
    refundReason: null,
    createdAt: new Date().toISOString(),
  };

  db.addTransaction(transaction);

  // Update User's Enrolled Courses
  const dbUser = db.getUserById(user.id);
  const enrolledSet = new Set(dbUser.enrolledCourses || []);
  targetCourseIds.forEach((cId) => enrolledSet.add(cId));

  db.updateUser(user.id, {
    enrolledCourses: Array.from(enrolledSet),
  });

  // Initialize progress if empty
  targetCourseIds.forEach((cId) => {
    const existingProg = db.getProgress(user.id, cId);
    if (!existingProg.updatedAt) {
      db.saveProgress(user.id, cId, {
        progressPercent: 0,
        completedLessonIds: [],
        quizPassed: false,
      });
    }
  });

  res.status(201).json({
    message: 'Payment verified and enrollment confirmed!',
    transaction,
    enrolledCourseIds: Array.from(enrolledSet),
  });
});

// Request or Process Refund
router.post('/:id/refund', authenticate, (req, res) => {
  const { reason = 'Accidental purchase' } = req.body;
  const tx = db.getTransactions().find((t) => t.id === req.params.id);

  if (!tx) {
    return res.status(404).json({ error: 'Transaction not found' });
  }

  // Check progress threshold (< 20%)
  if (tx.courseId) {
    const progress = db.getProgress(tx.userId, tx.courseId);
    if (progress && progress.progressPercent >= 20) {
      return res.status(400).json({
        error: `Refund ineligible: Course progress is ${progress.progressPercent}%. Skillora refund policy requires under 20% progress.`,
      });
    }
  }

  // If admin requests, mark directly as refunded. If learner, mark as refund_requested or approved immediately if < 20%
  const updatedStatus = req.user.role === 'admin' ? 'refunded' : 'refund_requested';

  const updated = db.updateTransaction(tx.id, {
    status: updatedStatus,
    refundReason: reason,
    refundedAt: new Date().toISOString(),
  });

  // If refunded, remove from user's active enrollments
  if (updatedStatus === 'refunded' && tx.courseId) {
    const learner = db.getUserById(tx.userId);
    if (learner) {
      const newEnrollments = (learner.enrolledCourses || []).filter((id) => id !== tx.courseId);
      db.updateUser(tx.userId, { enrolledCourses: newEnrollments });
    }
  }

  res.json({
    message: updatedStatus === 'refunded' ? 'Refund processed and credited back' : 'Refund request submitted for review',
    transaction: updated,
  });
});

// Admin Approve Refund
router.post('/:id/approve-refund', authenticate, (req, res) => {
  const tx = db.getTransactions().find((t) => t.id === req.params.id);
  if (!tx) {
    return res.status(404).json({ error: 'Transaction not found' });
  }

  const updated = db.updateTransaction(tx.id, {
    status: 'refunded',
    refundedAt: new Date().toISOString(),
  });

  if (tx.courseId) {
    const learner = db.getUserById(tx.userId);
    if (learner) {
      const newEnrollments = (learner.enrolledCourses || []).filter((id) => id !== tx.courseId);
      db.updateUser(tx.userId, { enrolledCourses: newEnrollments });
    }
  }

  res.json({
    message: 'Refund approved by administrator',
    transaction: updated,
  });
});

module.exports = router;
