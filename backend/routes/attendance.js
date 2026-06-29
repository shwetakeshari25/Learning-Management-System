const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Attendance = require('../models/Attendance');
const User = require('../models/User');

// @route    POST api/attendance/scan
// @desc     Submit facial biometric scan attendance
// @access   Private
router.post('/scan', auth, async (req, res) => {
  const { date, confidenceScore } = req.body;

  try {
    // Check if attendance already marked today
    let attendance = await Attendance.findOne({
      student: req.user.id,
      date
    });

    if (attendance) {
      return res.status(400).json({ msg: 'Attendance already marked for today' });
    }

    attendance = new Attendance({
      student: req.user.id,
      date,
      status: 'Present',
      method: 'Face Biometric',
      confidenceScore: confidenceScore || 100
    });

    await attendance.save();

    // Reward the user with coins for checking in! (e.g. 15 coins)
    const user = await User.findById(req.user.id);
    user.coinBalance += 15;
    user.streakCount += 1;
    user.lastActiveDate = Date.now();
    await user.save();

    res.json({
      msg: 'Face attendance marked successfully! +15 coins & streak updated!',
      attendance,
      coinBalance: user.coinBalance,
      streakCount: user.streakCount
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route    GET api/attendance
// @desc     Get attendance logs
// @access   Private
router.get('/', auth, async (req, res) => {
  try {
    if (req.user.role === 'student') {
      // Students only see their own attendance
      const logs = await Attendance.find({ student: req.user.id }).sort({ timestamp: -1 });
      return res.json(logs);
    } else {
      // Teachers and Admins see all logs
      const logs = await Attendance.find().populate('student', 'name email').sort({ timestamp: -1 });
      return res.json(logs);
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
