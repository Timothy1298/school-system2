// Script to create a dummy teacher user in the database
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');
const connectDB = require('./src/config/db');

async function createTeacher() {
  await connectDB();
  const email = 'teacher1@example.com';
  const password = 'teacher123';
  const name = 'Jane Teacher';
  const role = 'teacher';
  const exists = await User.findOne({ email });
  if (exists) {
    console.log('Teacher already exists:', email);
    process.exit(0);
  }
  const user = new User({ name, email, password, role });
  await user.save();
  console.log('Dummy teacher created:', { email, password });
  process.exit(0);
}

createTeacher();
