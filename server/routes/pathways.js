const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
  const pathways = db.getPathways();
  const courses = db.getCourses();

  // Populate course details in pathway
  const enriched = pathways.map((p) => {
    const includedCourses = (p.courseIds || []).map((cId) => courses.find((c) => c.id === cId)).filter(Boolean);
    return {
      ...p,
      courses: includedCourses,
    };
  });

  res.json({ pathways: enriched });
});

router.get('/:id', (req, res) => {
  const pathway = db.getPathwayById(req.params.id);
  if (!pathway) {
    return res.status(404).json({ error: 'Pathway not found' });
  }

  const courses = db.getCourses();
  const includedCourses = (pathway.courseIds || []).map((cId) => courses.find((c) => c.id === cId)).filter(Boolean);

  res.json({
    pathway: {
      ...pathway,
      courses: includedCourses,
    },
  });
});

module.exports = router;
