import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { apiService } from '../../services/api';

const StudentDashboard = () => {
  const { user } = useAuth();
  const [recentResult, setRecentResult] = useState(null);
  const [assessmentsCount, setAssessmentsCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resAssessments = await apiService.getAssessments();
        const allAssessments = resAssessments.data;
        
        let matchingCount = allAssessments.length;
        if (user.personalInfo) {
          const userSkills = user.personalInfo.skills || [];
          const userOtherSkills = (user.personalInfo.otherSkills || '').split(',').map(s => s.trim().toLowerCase()).filter(s => s);
          const allUserSkills = [...userSkills.map(s => s.toLowerCase()), ...userOtherSkills];
          const userDomain = (user.personalInfo.targetDomain || '').toLowerCase().replace(/-/g, ' ');
          const userRole = (user.personalInfo.desiredRole || '').toLowerCase().replace(/-/g, ' ');

          matchingCount = allAssessments.filter(a => {
            if (!a.requiredSkill) return true;
            const reqSkill = a.requiredSkill.toLowerCase().trim();
            return allUserSkills.includes(reqSkill) || reqSkill === userDomain || reqSkill === userRole;
          }).length;
        }

        setAssessmentsCount(matchingCount);
        
        const resResults = await apiService.getUserResults(user.id);
        if (resResults.data.length > 0) {
          setRecentResult(resResults.data[0]);
        }
      } catch (err) {
        console.error("Error fetching dashboard data", err);
      }
    };
    fetchData();
  }, [user.id]);

  return (
    <div className="container mt-4 animate-fade-in mb-8">
      <h1 className="mb-2">Hello, {user.name}!</h1>
      <p className="text-muted mb-8">Welcome to your student dashboard. Here is your overview.</p>
      
      {!user.personalInfo && (
        <div className="alert alert-warning" style={{ backgroundColor: '#FEF3C7', color: '#92400E', border: '1px solid #F59E0B' }}>
          <strong>Notice:</strong> Your profile is incomplete. <Link to="/personal-info" className="text-primary" style={{ textDecoration: 'underline' }}>Complete it now</Link> for personalized recommendations.
        </div>
      )}

      <div className="feature-grid">
        <div className="card">
          <h3 className="text-primary">Available Assessments for You</h3>
          <p className="font-weight-bold" style={{ fontSize: '2rem', margin: '1rem 0' }}>{assessmentsCount}</p>
          <Link to="/student/assessments" className="btn btn-outline">View Assessments</Link>
        </div>
        
        <div className="card">
          <h3 className="text-secondary">Recent Result</h3>
          {recentResult ? (
            <div>
              <p className="mb-2"><strong>Score:</strong> {recentResult.score} ({recentResult.percentage}%)</p>
              <p className="mb-4"><strong>Type:</strong> {recentResult.personalityType}</p>
              <Link to="/student/results" className="btn btn-secondary">See Full Results</Link>
            </div>
          ) : (
            <div>
              <p className="text-muted mb-4 mt-4">You haven't taken any assessments yet.</p>
              <Link to="/student/assessments" className="btn btn-secondary">Take one now</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
