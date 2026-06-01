const express = require('express');
const Doctor = require('../models/Doctor');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Get all doctors
router.get('/', async (req, res) => {
  try {
    const { speciality } = req.query;
    let query = {};

    if (speciality) {
      query.speciality = speciality;
    }

    const doctors = await Doctor.find(query).select('-password');
    res.status(200).json({
      success: true,
      count: doctors.length,
      doctors,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get doctor by ID
router.get('/:id', async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id).select('-password');

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    res.status(200).json({
      success: true,
      doctor,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update doctor profile (protected)
router.put('/:id', protect, async (req, res) => {
  try {
    const { name, phone, bio, experience, availability } = req.body;

    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      { name, phone, bio, experience, availability },
      { new: true, runValidators: true }
    ).select('-password');

    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    res.status(200).json({
      success: true,
      doctor,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get doctor's appointments
router.get('/:id/appointments', protect, async (req, res) => {
  try {
    const Appointment = require('../models/Appointment');
    const appointments = await Appointment.find({ doctorId: req.params.id })
      .populate('patientId', 'name email phone')
      .sort({ appointmentDate: 1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      appointments,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
