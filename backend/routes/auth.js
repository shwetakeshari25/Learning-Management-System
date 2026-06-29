const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth');
const User = require('../models/User');

// @route    POST api/auth/register
// @desc     Register user (Student/Teacher/Admin)
// @access   Public
router.post('/register', async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    let user = await User.findOne({ email });

    if (user) {
      return res.status(400).json({ msg: 'User already exists' });
    }

    user = new User({
      name,
      email,
      password,
      role: role || 'student'
    });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    await user.save();

    const payload = {
      user: {
        id: user.id,
        role: user.role
      }
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET || 'lms_secret_key',
      { expiresIn: 360000 },
      (err, token) => {
        if (err) throw err;
        res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route    POST api/auth/login
// @desc     Authenticate user & get token
// @access   Public
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    let user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ msg: 'Invalid Credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid Credentials' });
    }

    const payload = {
      user: {
        id: user.id,
        role: user.role
      }
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET || 'lms_secret_key',
      { expiresIn: 360000 },
      (err, token) => {
        if (err) throw err;
        res.json({
          token,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            coinBalance: user.coinBalance,
            streakCount: user.streakCount,
            badges: user.badges,
            learningTimeline: user.learningTimeline
          }
        });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route    GET api/auth/user
// @desc     Get user data
// @access   Private
router.get('/user', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route    PUT api/auth/coins
// @desc     Update user coins & streak
// @access   Private
router.put('/coins', auth, async (req, res) => {
  const { coinsToAdd, incrementStreak } = req.body;

  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });

    if (coinsToAdd) {
      user.coinBalance += coinsToAdd;
    }

    if (incrementStreak) {
      user.streakCount += 1;
      user.lastActiveDate = Date.now();
    }

    await user.save();
    res.json({ coinBalance: user.coinBalance, streakCount: user.streakCount });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route    PUT api/auth/timeline
// @desc     Update learning timeline (kitna topic padha/difficult/revision)
// @access   Private
router.put('/timeline', auth, async (req, res) => {
  const { topicId, title, readCount, flaggedAsDifficult, revisionCount } = req.body;

  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });

    let timeline = [...user.learningTimeline];
    let topicIndex = timeline.findIndex(t => t.topicId === topicId);

    if (topicIndex >= 0) {
      if (readCount) timeline[topicIndex].readCount += 1;
      if (flaggedAsDifficult !== undefined) timeline[topicIndex].flaggedAsDifficult = flaggedAsDifficult;
      if (revisionCount) timeline[topicIndex].revisionCount += 1;
    } else {
      timeline.push({
        topicId,
        title,
        readCount: readCount || 1,
        flaggedAsDifficult: flaggedAsDifficult || false,
        revisionCount: revisionCount || 0
      });
    }

    user.learningTimeline = timeline;
    await user.save();
    res.json(user.learningTimeline);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
