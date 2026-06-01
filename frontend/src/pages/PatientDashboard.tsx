import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

interface Doctor {
  _id: string;
  name: string;
  speciality: string;
  phone: string;
  experience: number;
  availability: string;
}

interface Appointment {
  _id: string;
  doctorId: {
    name: string;
    speciality: string;
    phone: string;
  };
  appointmentDate: string;
  timeSlot: string;
  status: string;
  reason: string;
}

const PatientDashboard: React.FC = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [selectedSpeciality, setSelectedSpeciality] = useState('');
  const [showBookForm, setShowBookForm] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<string>('');
  const [bookingData, setBookingData] = useState({
    appointmentDate: '',
    timeSlot: '',
    reason: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user, token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.userType !== 'patient') {
      navigate('/patient-login');
      return;
    }
    fetchDoctors();
    fetchAppointments();
  }, [user, token]);

  const fetchDoctors = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/doctors`);
      setDoctors(response.data.doctors);
      setError('');
    } catch (err: any) {
      setError('Failed to fetch doctors');
    }
  };

  const fetchAppointments = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/patients/${user?.id}/appointments`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setAppointments(response.data.appointments);
      setLoading(false);
    } catch (err: any) {
      setLoading(false);
    }
  };

  const handleBookAppointment = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post(
        `${process.env.REACT_APP_API_URL}/appointments`,
        {
          doctorId: selectedDoctor,
          appointmentDate: bookingData.appointmentDate,
          timeSlot: bookingData.timeSlot,
          reason: bookingData.reason,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setShowBookForm(false);
      setBookingData({ appointmentDate: '', timeSlot: '', reason: '' });
      fetchAppointments();
      alert('Appointment booked successfully!');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to book appointment');
    }
  };

  const filteredDoctors = selectedSpeciality
    ? doctors.filter((doc) => doc.speciality === selectedSpeciality)
    : doctors;

  const specialities = [...new Set(doctors.map((doc) => doc.speciality))];

  if (loading) return <div className="text-center py-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome, {user?.name}</h1>
          <p className="text-gray-600">Browse doctors and book your appointments</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Doctors List */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold mb-4">Available Doctors</h2>

              {/* Filter */}
              <div className="mb-6">
                <label className="block text-gray-700 font-bold mb-2">Filter by Specialty</label>
                <select
                  value={selectedSpeciality}
                  onChange={(e) => setSelectedSpeciality(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-green-500"
                >
                  <option value="">All Specialties</option>
                  {specialities.map((spec) => (
                    <option key={spec} value={spec}>
                      {spec}
                    </option>
                  ))}
                </select>
              </div>

              {/* Doctors Grid */}
              <div className="grid gap-4">
                {filteredDoctors.map((doctor) => (
                  <div
                    key={doctor._id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-lg font-bold">Dr. {doctor.name}</h3>
                        <p className="text-sm text-gray-600">{doctor.speciality}</p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded text-sm text-white ${
                          doctor.availability === 'Available'
                            ? 'bg-green-500'
                            : 'bg-red-500'
                        }`}
                      >
                        {doctor.availability}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      Experience: {doctor.experience} years
                    </p>
                    <p className="text-sm text-gray-600 mb-4">Phone: {doctor.phone}</p>
                    <button
                      onClick={() => {
                        setSelectedDoctor(doctor._id);
                        setShowBookForm(true);
                      }}
                      className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
                    >
                      Book Appointment
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Form / Appointments */}
          <div className="md:col-span-1">
            {showBookForm && (
              <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                <h3 className="text-xl font-bold mb-4">Book Appointment</h3>
                <form onSubmit={handleBookAppointment}>
                  <div className="mb-4">
                    <label className="block text-gray-700 font-bold mb-2">
                      Appointment Date
                    </label>
                    <input
                      type="date"
                      value={bookingData.appointmentDate}
                      onChange={(e) =>
                        setBookingData({
                          ...bookingData,
                          appointmentDate: e.target.value,
                        })
                      }
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none"
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-bold mb-2">
                      Time Slot
                    </label>
                    <select
                      value={bookingData.timeSlot}
                      onChange={(e) =>
                        setBookingData({
                          ...bookingData,
                          timeSlot: e.target.value,
                        })
                      }
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none"
                    >
                      <option value="">Select Time Slot</option>
                      <option value="09:00-09:30">9:00 AM - 9:30 AM</option>
                      <option value="09:30-10:00">9:30 AM - 10:00 AM</option>
                      <option value="10:00-10:30">10:00 AM - 10:30 AM</option>
                      <option value="10:30-11:00">10:30 AM - 11:00 AM</option>
                      <option value="11:00-11:30">11:00 AM - 11:30 AM</option>
                      <option value="11:30-12:00">11:30 AM - 12:00 PM</option>
                      <option value="14:00-14:30">2:00 PM - 2:30 PM</option>
                      <option value="14:30-15:00">2:30 PM - 3:00 PM</option>
                      <option value="15:00-15:30">3:00 PM - 3:30 PM</option>
                      <option value="15:30-16:00">3:30 PM - 4:00 PM</option>
                      <option value="16:00-16:30">4:00 PM - 4:30 PM</option>
                      <option value="16:30-17:00">4:30 PM - 5:00 PM</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="block text-gray-700 font-bold mb-2">
                      Reason for Visit
                    </label>
                    <input
                      type="text"
                      value={bookingData.reason}
                      onChange={(e) =>
                        setBookingData({
                          ...bookingData,
                          reason: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none"
                      placeholder="e.g., Checkup, Consultation"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 mb-2"
                  >
                    Confirm Booking
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowBookForm(false)}
                    className="w-full bg-gray-300 text-gray-800 py-2 rounded hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </form>
              </div>
            )}

            {/* My Appointments */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4">My Appointments</h3>
              {appointments.length === 0 ? (
                <p className="text-gray-600 text-sm">No appointments yet</p>
              ) : (
                <div className="space-y-3">
                  {appointments.map((apt) => (
                    <div key={apt._id} className="border border-gray-200 rounded p-3">
                      <p className="font-bold text-sm">Dr. {apt.doctorId.name}</p>
                      <p className="text-xs text-gray-600">{apt.doctorId.speciality}</p>
                      <p className="text-xs text-gray-600 mt-1">
                        {new Date(apt.appointmentDate).toLocaleDateString()} {apt.timeSlot}
                      </p>
                      <span
                        className={`inline-block mt-2 px-2 py-1 rounded text-xs text-white ${
                          apt.status === 'Confirmed'
                            ? 'bg-green-500'
                            : apt.status === 'Pending'
                            ? 'bg-yellow-500'
                            : apt.status === 'Cancelled'
                            ? 'bg-red-500'
                            : 'bg-blue-500'
                        }`}
                      >
                        {apt.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
