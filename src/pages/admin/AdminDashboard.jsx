import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { apiService } from '../../services/api';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ assessments: 0, pendingRequests: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [assessmentsRes, requestsRes] = await Promise.all([
          apiService.getAssessments(),
          apiService.getEditRequests()
        ]);
        
        setStats({
          assessments: assessmentsRes.data.length,
          pendingRequests: requestsRes.data.length
        });
      } catch (err) {
        console.error("Error fetching admin stats");
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="container mt-4 animate-fade-in mb-8">
      <h1 className="mb-2">Admin Dashboard</h1>
      <p className="text-muted mb-8">Welcome, {user.name}. Here's an overview of the platform.</p>
      
      <div className="feature-grid">
        <div className="card text-center text-primary border-primary">
          <h3>Total Assessments</h3>
          <p style={{ fontSize: '3rem', fontWeight: 'bold', margin: '1rem 0' }}>{stats.assessments}</p>
          <Link to="/admin/assessments" className="btn btn-outline" style={{width: '100%'}}>Manage Assessments</Link>
        </div>
        
        <div className="card text-center text-warning">
          <h3>Pending Profile Edits</h3>
          <p style={{ fontSize: '3rem', fontWeight: 'bold', margin: '1rem 0' }}>{stats.pendingRequests}</p>
          <Link to="/admin/requests" className="btn btn-outline" style={{width: '100%', borderColor: 'var(--warning)', color: 'var(--warning)'}}>Review Requests</Link>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
