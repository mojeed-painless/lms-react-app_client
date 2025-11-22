// lms-react-app/src/components/common/LogoutButton.jsx

import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const LogoutButton = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    // 1. Call the logout function from AuthContext
    logout(); 
    
    // 2. Redirect the user to the login page
    navigate('/login');
  };

  return (
    <button 
      onClick={handleLogout} 
      className="logout-btn" // Use a class for vanilla CSS styling
    >
      Logout ({user.username})
    </button>
  );
};

export default LogoutButton;