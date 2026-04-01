import express from 'express';
import User from '../models/User.js';
import { Assignment, Grade } from '../models/Assignment.js';
import { auth, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/my-grades', auth, authorize(['student']), async (req, res) => {
  try {
    const grades = await Grade.find({ studentId: req.user.id }).populate('assignmentId');
    res.json(grades);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/my-assignments', auth, authorize(['student']), async (req, res) => {
  try {
    const assignments = await Assignment.find({ classId: req.user.classId });
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/parent/child-progress/:childId', auth, authorize(['parent']), async (req, res) => {
  try {
    const parent = await User.findById(req.user.id);
    if (!parent.childIds.includes(req.params.childId)) {
      return res.status(403).json({ message: 'Access denied to this child data' });
    }
    const grades = await Grade.find({ studentId: req.params.childId }).populate('assignmentId');
    res.json(grades);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
