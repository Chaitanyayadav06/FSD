import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

interface Appointment {
  _id: string;
  patientId: {
    name: string;
    email: string;
    phone: string;
  };
  appointmentDate: string;
  timeSlot: string;
  status: string;
  reason: string;
}

const DoctorDashboard: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user, token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.userType !== 'doctor') {
      navigate('/doctor-login');
      return;
    }
    fetchAppointments();
  }, [user, token]);

  const fetchAppointments = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/doctors/${user?.id}/appointments`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setAppointments(response.data.appointments);
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (appointmentId: string, newStatus: string) => {
    try {
      await axios.put(
        `${process.env.REACT_APP_API_URL}/appointments/${appointmentId}`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      fetchAppointments();
    } catch (err) {
      console.error('Failed to update appointment');
    }
  };

  if (loading) return <div className="text-center py-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome, Dr. {user?.name}</h1>
          <p className="text-gray-600">Speciality: {user?.speciality}</p>
          <p className="text-gray-600 text-sm">Manage your appointment schedule below</p>
        </div>

        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="px-8 py-6 bg-blue-600 text-white">
            <h2 className="text-2xl font-bold">Your Appointments</h2>
            <p className="text-sm mt-1">Total: {appointments.length}</p>
          </div>

          {appointments.length === 0 ? (
            <div className="p-8 text-center text-gray-600">
              <p className="text-lg">No appointments yet. Patients will book appointments with you soon!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-200 border-b-2 border-gray-300">
                  <tr>
                    <th className="px-6 py-3 text-left">Patient Name</th>
                    <th className="px-6 py-3 text-left">Email</th>
                    <th className="px-6 py-3 text-left">Phone</th>
                    <th className="px-6 py-3 text-left">Date & Time</th>
                    <th className="px-6 py-3 text-left">Reason</th>
                    <th className="px-6 py-3 text-left">Status</th>
                    <th className="px-6 py-3 text-left">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((apt) => (
                    <tr key={apt._id} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-4">{apt.patientId.name}</td>
                      <td className="px-6 py-4">{apt.patientId.email}</td>
                      <td className="px-6 py-4">{apt.patientId.phone}</td>
                      <td className="px-6 py-4">
                        {new Date(apt.appointmentDate).toLocaleDateString()} {apt.timeSlot}
                      </td>
                      <td className="px-6 py-4">{apt.reason}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded text-white text-sm ${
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
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={apt.status}
                          onChange={(e) => handleStatusChange(apt._id, e.target.value)}
                          className="px-2 py-1 border border-gray-300 rounded"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirm</option>
                          <option value="Completed">Complete</option>
                          <option value="Cancelled">Cancel</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
