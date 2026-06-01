import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Hospital Appointment System</h1>
          <p className="text-xl text-gray-600">Book appointments with doctors online, easily and quickly</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Doctor Section */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-4xl mb-4">👨‍⚕️</div>
            <h2 className="text-2xl font-bold mb-4 text-gray-900">For Doctors</h2>
            <p className="text-gray-600 mb-6">
              Create your profile, manage your schedule, and see all your appointments in one place.
            </p>
            <div className="flex gap-4">
              <Link
                to="/doctor-signup"
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 text-center"
              >
                Sign Up
              </Link>
              <Link
                to="/doctor-login"
                className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded hover:bg-gray-300 text-center"
              >
                Login
              </Link>
            </div>
          </div>

          {/* Patient Section */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-4xl mb-4">👨‍🔬</div>
            <h2 className="text-2xl font-bold mb-4 text-gray-900">For Patients</h2>
            <p className="text-gray-600 mb-6">
              Find doctors by specialty, check availability, and book appointments that work for you.
            </p>
            <div className="flex gap-4">
              <Link
                to="/patient-signup"
                className="flex-1 bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 text-center"
              >
                Sign Up
              </Link>
              <Link
                to="/patient-login"
                className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded hover:bg-gray-300 text-center"
              >
                Login
              </Link>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold mb-8 text-center text-gray-900">Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">📅</div>
              <h3 className="text-lg font-bold mb-2">Easy Booking</h3>
              <p className="text-gray-600">Book appointments in just a few clicks</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🔐</div>
              <h3 className="text-lg font-bold mb-2">Secure Access</h3>
              <p className="text-gray-600">Your data is safe and secure with us</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">⏰</div>
              <h3 className="text-lg font-bold mb-2">Flexible Scheduling</h3>
              <p className="text-gray-600">Choose from multiple time slots</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
