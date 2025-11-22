// lms-react-app/src/components/common/RoleBasedDashboard.jsx

import React from 'react';
import { useAuth } from '../../context/AuthContext';
import DashboardScreen from '../../pages/DashboardScreen'; // Student Dashboard
import InstructorDashboardScreen from '../../pages/InstructorDashboardScreen'; // Instructor Dashboard

const RoleBasedDashboard = () => {
  const { user } = useAuth();
  
  if (!user) {
    // This should ideally be caught by PrivateRoute, but good for defense
    return <div>Redirecting...</div>; 
  }

  // Render the appropriate dashboard based on the user's role
  if (user.role === 'instructor') {
    return <InstructorDashboardScreen />;
  }

  // Default to student dashboard for 'student' or any other role
  return <DashboardScreen />;
};

export default RoleBasedDashboard;