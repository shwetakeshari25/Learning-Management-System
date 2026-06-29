const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Assignment = require('../models/Assignment');

// @route    POST api/assignments/upload
// @desc     Upload an assignment
// @access   Private
router.post('/upload', auth, async (req, res) => {
  const { title, courseId, fileName, fileData } = req.body;

  try {
    const newAssignment = new Assignment({
      title,
      course: courseId,
      student: req.user.id,
      fileName,
      fileData: fileData || '',
      status: 'Submitted'
    });

    const assignment = await newAssignment.save();
    res.json(assignment);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route    GET api/assignments
// @desc     Get assignments
// @access   Private
router.get('/', auth, async (req, res) => {
  try {
    if (req.user.role === 'student') {
      const submissions = await Assignment.find({ student: req.user.id })
        .populate('course', 'title')
        .sort({ submittedAt: -1 });
      res.json(submissions);
    } else {
      // Teachers and admins get everything
      const submissions = await Assignment.find()
        .populate('student', 'name email')
        .populate('course', 'title')
        .sort({ submittedAt: -1 });
      res.json(submissions);
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route    PUT api/assignments/:id/grade
// @desc     Grade an assignment
// @access   Private (Teachers/Admins only)
router.put('/:id/grade', auth, async (req, res) => {
  if (req.user.role === 'student') {
    return res.status(403).json({ msg: 'Not authorized to grade assignments' });
  }

  const { grade, feedback } = req.body;

  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) return res.status(404).json({ msg: 'Assignment not found' });

    assignment.grade = grade;
    assignment.feedback = feedback || '';
    assignment.status = 'Graded';

    await assignment.save();
    res.json(assignment);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
