const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: 6,
    select: false,
  },
  speciality: {
    type: String,
    required: [true, 'Please provide a speciality'],
    enum: ['Cardiology', 'Neurology', 'Dermatology', 'Pediatrics', 'Orthopedics', 'General Practice', 'Psychiatry', 'ENT'],
  },
  phone: {
    type: String,
    required: [true, 'Please provide a phone number'],
  },
  experience: {
    type: Number,
    default: 0,
  },
  bio: {
    type: String,
    default: '',
  },
  availability: {
    type: String,
    enum: ['Available', 'Unavailable'],
    default: 'Available',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Hash password before saving
doctorSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare passwords
doctorSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('Doctor', doctorSchema);
