const express = require('express');
const jwt = require('jsonwebtoken');
const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');

const router = express.Router();

// Generate JWT Token
const generateToken = (id, userType) => {
  return jwt.sign({ id, userType }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// Doctor Signup
router.post('/doctor-signup', async (req, res) => {
  try {
    const { name, email, password, speciality, phone, experience } = req.body;

    // Validate input
    if (!name || !email || !password || !speciality || !phone) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Check if doctor already exists
    let doctor = await Doctor.findOne({ email });
    if (doctor) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Create new doctor
    doctor = new Doctor({
      name,
      email,
      password,
      speciality,
      phone,
      experience: experience || 0,
    });

    await doctor.save();

    const token = generateToken(doctor._id, 'doctor');

    res.status(201).json({
      success: true,
      token,
      doctor: {
        id: doctor._id,
        name: doctor.name,
        email: doctor.email,
        speciality: doctor.speciality,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Doctor Login
router.post('/doctor-login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Find doctor and select password
    const doctor = await Doctor.findOne({ email }).select('+password');

    if (!doctor) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await doctor.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(doctor._id, 'doctor');

    res.status(200).json({
      success: true,
      token,
      doctor: {
        id: doctor._id,
        name: doctor.name,
        email: doctor.email,
        speciality: doctor.speciality,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Patient Signup
router.post('/patient-signup', async (req, res) => {
  try {
    const { name, email, password, phone, age, gender } = req.body;

    // Validate input
    if (!name || !email || !password || !phone || !age || !gender) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Check if patient already exists
    let patient = await Patient.findOne({ email });
    if (patient) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Create new patient
    patient = new Patient({
      name,
      email,
      password,
      phone,
      age,
      gender,
    });

    await patient.save();

    const token = generateToken(patient._id, 'patient');

    res.status(201).json({
      success: true,
      token,
      patient: {
        id: patient._id,
        name: patient.name,
        email: patient.email,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Patient Login
router.post('/patient-login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Find patient and select password
    const patient = await Patient.findOne({ email }).select('+password');

    if (!patient) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await patient.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(patient._id, 'patient');

    res.status(200).json({
      success: true,
      token,
      patient: {
        id: patient._id,
        name: patient.name,
        email: patient.email,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
