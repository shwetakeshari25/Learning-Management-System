const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/lms');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.log('Backend will run in Mock database mode or wait for MongoDB to start.');
    // Do not exit process, let Express run even if DB is offline for smooth demo experience
  }
};

module.exports = connectDB;
