import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, roleRequired }) => {
  const { user } = useAuth();

  if (!user) {
    // Not logged in
    return <Navigate to="/login" replace />;
  }

  if (roleRequired && user.role !== roleRequired) {
    // Role not authorized
    return <Navigate to="/" replace />;
  }

  // If student is logged in, but hasn't completed personal info, we could force them.
  // We'll manage that separately in the dashboard or via navigation logically.
  
  return children;
};

export default ProtectedRoute;
