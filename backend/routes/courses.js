const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Course = require('../models/Course');

// @route    GET api/courses
// @desc     Get all courses
// @access   Public/Private
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route    POST api/courses
// @desc     Create a course
// @access   Private (Admin/Teacher only)
router.post('/', auth, async (req, res) => {
  if (req.user.role === 'student') {
    return res.status(403).json({ msg: 'Not authorized to create courses' });
  }

  const { title, description, instructor, category, difficulty, duration } = req.body;

  try {
    const newCourse = new Course({
      title,
      description,
      instructor,
      category,
      difficulty,
      duration,
      lectures: []
    });

    const course = await newCourse.save();
    res.json(course);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route    POST api/courses/:id/lectures
// @desc     Add a lecture to a course
// @access   Private (Admin/Teacher only)
router.post('/:id/lectures', auth, async (req, res) => {
  if (req.user.role === 'student') {
    return res.status(403).json({ msg: 'Not authorized to modify courses' });
  }

  const { title, videoUrl, duration, notes, assignmentFile } = req.body;

  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ msg: 'Course not found' });

    course.lectures.push({
      title,
      videoUrl: videoUrl || '',
      duration: duration || '30 mins',
      notes: notes || '',
      assignmentFile: assignmentFile || ''
    });

    await course.save();
    res.json(course);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route    POST api/courses/:id/enroll
// @desc     Enroll in a course
// @access   Private
router.post('/:id/enroll', auth, async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ msg: 'Course not found' });

    // Check if user is already enrolled
    if (course.enrolledStudents.includes(req.user.id)) {
      return res.status(400).json({ msg: 'User already enrolled in this course' });
    }

    course.enrolledStudents.push(req.user.id);
    await course.save();
    res.json(course);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
