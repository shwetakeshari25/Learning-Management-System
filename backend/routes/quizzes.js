const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Quiz = require('../models/Quiz');
const User = require('../models/User');

// @route    POST api/quizzes/submit
// @desc     Submit quiz score and reward coins
// @access   Private
router.post('/submit', auth, async (req, res) => {
  const { title, totalQuestions, correctAnswers, score } = req.body;

  try {
    // Coins logic: e.g. 10 coins per correct answer
    const coinsEarned = correctAnswers * 10;

    const quizAttempt = new Quiz({
      title,
      student: req.user.id,
      totalQuestions,
      correctAnswers,
      score,
      coinsEarned
    });

    await quizAttempt.save();

    // Reward the user
    const user = await User.findById(req.user.id);
    user.coinBalance += coinsEarned;
    await user.save();

    res.json({
      msg: `Quiz logged successfully! You scored ${score}% and earned ${coinsEarned} coins!`,
      quizAttempt,
      coinBalance: user.coinBalance
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route    GET api/quizzes/history
// @desc     Get student's quiz history
// @access   Private
router.get('/history', auth, async (req, res) => {
  try {
    const history = await Quiz.find({ student: req.user.id }).sort({ attemptedAt: -1 });
    res.json(history);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
