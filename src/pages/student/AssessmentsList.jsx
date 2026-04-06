import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const AssessmentsList = () => {
  const { user } = useAuth();
  const [assessments, setAssessments] = useState([]);
  const [attemptedIds, setAttemptedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAssessmentsAndResults = async () => {
      try {
        const [assessmentsRes, resultsRes] = await Promise.all([
          apiService.getAssessments(),
          apiService.getUserResults(user.id)
        ]);

        const results = resultsRes.data;
        const attempted = new Set(results.map(r => r.assessmentId));
        setAttemptedIds(attempted);

        const userSkills = user.personalInfo?.skills || [];
        const userOtherSkills = (user.personalInfo?.otherSkills || '').split(',').map(s => s.trim().toLowerCase()).filter(s => s);
        const allUserSkills = [...userSkills.map(s => s.toLowerCase()), ...userOtherSkills];
        const userDomain = (user.personalInfo?.targetDomain || '').toLowerCase().replace(/-/g, ' ');
        const userRole = (user.personalInfo?.desiredRole || '').toLowerCase().replace(/-/g, ' ');

        // Filter: Show only assessments where requiredSkill matches one of the user skills, domain, or role
        const filteredAssessments = assessmentsRes.data.filter(a => {
          if (!a.requiredSkill) return true;
          const reqSkill = a.requiredSkill.toLowerCase().trim();
          return allUserSkills.includes(reqSkill) || reqSkill === userDomain || reqSkill === userRole;
        });

        setAssessments(filteredAssessments);
      } catch (err) {
        console.error('Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };
    fetchAssessmentsAndResults();
  }, [user]);

  if (loading) return <div className="container mt-4 text-center">Loading assessments...</div>;

  return (
    <div className="container mt-4 mb-8 animate-fade-in">
      <h1 className="mb-2">Available Assessments</h1>
      <p className="text-muted mb-8">Select an assessment to begin. Matches are based on your personal skills profile.</p>
      
      <div className="feature-grid">
        {assessments.map(assessment => {
          const isAttempted = attemptedIds.has(assessment.id);
          return (
            <div key={assessment.id} className={`card assessment-card ${isAttempted ? 'opacity-75' : ''}`}>
              <div className="flex justify-between items-start">
                <h3>{assessment.title}</h3>
                {assessment.requiredSkill && (
                  <span className="bg-primary text-white text-xs px-2 py-1 rounded" style={{ fontSize: '0.75rem', backgroundColor: 'var(--primary)', color: 'white', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                    {assessment.requiredSkill}
                  </span>
                )}
              </div>
              <p className="text-muted mb-4 mt-2">{assessment.description}</p>
              <div className="flex justify-between items-center mt-4">
                <span className="text-sm font-medium bg-gray-100 px-2 py-1 rounded" style={{ fontSize: '0.8rem', backgroundColor: '#F3F4F6', padding: '4px 8px', borderRadius: '4px' }}>
                  {assessment.questions?.length || 0} Questions
                </span>
                
                {isAttempted ? (
                  <button className="btn btn-secondary" disabled style={{ backgroundColor: '#9CA3AF', cursor: 'not-allowed' }}>
                    Already Attempted
                  </button>
                ) : (
                  <Link to={`/student/assessment/${assessment.id}`} className="btn btn-primary">Start Test</Link>
                )}
              </div>
            </div>
          );
        })}
        {assessments.length === 0 && (
          <div className="w-full card bg-gray-50 border-0 text-center py-8">
            <h3 className="text-muted mb-2">No Match Found</h3>
            <p className="text-muted">No assessments available based on your profile.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AssessmentsList;
