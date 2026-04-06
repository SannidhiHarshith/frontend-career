import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Public Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';

// Student Pages
import PersonalInfo from './pages/PersonalInfo';
import StudentDashboard from './pages/student/StudentDashboard';
import AssessmentsList from './pages/student/AssessmentsList';
import Assessment from './pages/student/Assessment';
import Results from './pages/student/Results';
import StudentProfile from './pages/student/StudentProfile';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageAssessments from './pages/admin/ManageAssessments';
import ApproveRequests from './pages/admin/ApproveRequests';
import ManageCareers from './pages/admin/ManageCareers';

const AppContent = () => {
  const { user } = useAuth();
  return (
    <>
      <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
        <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />

        {/* Student Routes */}
        <Route path="/personal-info" element={
          <ProtectedRoute roleRequired="student">
            <PersonalInfo />
          </ProtectedRoute>
        } />
        
        <Route path="/student" element={
          <ProtectedRoute roleRequired="student">
            {user?.personalInfo ? <StudentDashboard /> : <Navigate to="/personal-info" />}
          </ProtectedRoute>
        } />
        <Route path="/student/assessments" element={
          <ProtectedRoute roleRequired="student"><AssessmentsList /></ProtectedRoute>
        } />
        <Route path="/student/assessment/:id" element={
          <ProtectedRoute roleRequired="student"><Assessment /></ProtectedRoute>
        } />
        <Route path="/student/results" element={
          <ProtectedRoute roleRequired="student"><Results /></ProtectedRoute>
        } />
        <Route path="/student/profile" element={
          <ProtectedRoute roleRequired="student"><StudentProfile /></ProtectedRoute>
        } />

        {/* Admin Routes */}
        <Route path="/admin" element={
          <ProtectedRoute roleRequired="admin"><AdminDashboard /></ProtectedRoute>
        } />
        <Route path="/admin/assessments" element={
          <ProtectedRoute roleRequired="admin"><ManageAssessments /></ProtectedRoute>
        } />
        <Route path="/admin/requests" element={
          <ProtectedRoute roleRequired="admin"><ApproveRequests /></ProtectedRoute>
        } />
        <Route path="/admin/careers" element={
          <ProtectedRoute roleRequired="admin"><ManageCareers /></ProtectedRoute>
        } />
        
        {/* 404 */}
        <Route path="*" element={
          <div className="container mt-4 text-center">
            <h1>404 - Page Not Found</h1>
            <p className="text-muted">The page you are looking for does not exist.</p>
          </div>
        } />
      </Routes>
    </>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
