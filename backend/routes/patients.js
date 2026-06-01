const express = require('express');
const Patient = require('../models/Patient');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Get patient profile
router.get('/:id', protect, async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id).select('-password');

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    res.status(200).json({
      success: true,
      patient,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update patient profile
router.put('/:id', protect, async (req, res) => {
  try {
    const { name, phone, age, gender, medicalHistory, address } = req.body;

    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      { name, phone, age, gender, medicalHistory, address },
      { new: true, runValidators: true }
    ).select('-password');

    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    res.status(200).json({
      success: true,
      patient,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get patient's appointments
router.get('/:id/appointments', protect, async (req, res) => {
  try {
    const Appointment = require('../models/Appointment');
    const appointments = await Appointment.find({ patientId: req.params.id })
      .populate('doctorId', 'name speciality phone')
      .sort({ appointmentDate: -1 });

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
