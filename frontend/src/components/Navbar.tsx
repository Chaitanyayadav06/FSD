import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold">
            🏥 MediCare
          </Link>
          <div className="flex gap-4">
            {user ? (
              <>
                <span className="text-sm">Welcome, {user.name}</span>
                {user.userType === 'doctor' ? (
                  <Link to="/doctor-dashboard" className="hover:bg-blue-700 px-3 py-2 rounded">
                    Dashboard
                  </Link>
                ) : (
                  <Link to="/patient-dashboard" className="hover:bg-blue-700 px-3 py-2 rounded">
                    Dashboard
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="bg-red-500 hover:bg-red-600 px-3 py-2 rounded"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/doctor-login" className="hover:bg-blue-700 px-3 py-2 rounded">
                  Doctor Login
                </Link>
                <Link to="/patient-login" className="hover:bg-blue-700 px-3 py-2 rounded">
                  Patient Login
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
