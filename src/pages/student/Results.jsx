import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const Results = () => {
  const { user } = useAuth();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const response = await apiService.getUserResults(user.id);
        setResults(response.data);
      } catch (err) {
        console.error("Failed to fetch results", err);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [user.id]);

  if (loading) return <div className="container mt-4 text-center">Loading results...</div>;

  return (
    <div className="container mt-4 mb-8 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h1>Your Results</h1>
        <Link to="/student/assessments" className="btn btn-primary">Take Assessment</Link>
      </div>
      
      {results.length === 0 ? (
        <div className="card text-center p-8">
          <h3 className="text-muted mb-4">No results found</h3>
          <p className="mb-4">You haven't completed any assessments yet.</p>
          <Link to="/student/assessments" className="btn btn-primary">Browse Assessments</Link>
        </div>
      ) : (
        <div className="flex flex-col gap-6" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {results.map((result, index) => (
            <div key={result.id} className="card result-card" style={{ borderLeft: '4px solid var(--primary)' }}>
              <div className="flex justify-between items-start mb-4" style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #E5E7EB', paddingBottom: '1rem' }}>
                <div>
                  <h3 style={{ marginBottom: '0.2rem' }}>{result.assessmentTitle}</h3>
                  <span className="text-muted text-sm">{new Date(result.date).toLocaleString()}</span>
                </div>
                <div className="text-right">
                  <div className="font-bold text-xl" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                    {result.percentage}%
                  </div>
                  <div className="text-muted text-sm">Score: {result.score} / {result.maxScore}</div>
                </div>
              </div>
              
              <div className="grid md-grid-2 gap-4 mt-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                <div>
                  <h4 className="text-secondary mb-2" style={{ color: 'var(--secondary)', fontSize: '1rem' }}>Personality Type</h4>
                  <p className="mb-4 bg-gray-50 p-3 rounded" style={{ backgroundColor: '#F9FAFB', padding: '0.8rem', borderRadius: '4px' }}>
                    <strong>{result.personalityType}</strong>
                  </p>
                  
                  <h4 className="text-secondary mb-2" style={{ color: 'var(--secondary)', fontSize: '1rem' }}>Domain Guidance</h4>
                  <p className="bg-gray-50 p-3 rounded" style={{ backgroundColor: '#F9FAFB', padding: '0.8rem', borderRadius: '4px' }}>
                    {result.domainGuidance}
                  </p>
                </div>
                
                <div>
                  <h4 className="text-primary mb-2" style={{ color: 'var(--primary)', fontSize: '1rem' }}>Career Suggestions</h4>
                  <p className="mb-4 bg-gray-50 p-3 rounded" style={{ backgroundColor: '#F9FAFB', padding: '0.8rem', borderRadius: '4px' }}>
                    {result.careerSuggestions}
                  </p>
                  
                  <h4 className="text-warning mb-2" style={{ color: 'var(--warning)', fontSize: '1rem' }}>Skill Improvement</h4>
                  <p className="bg-gray-50 p-3 rounded" style={{ backgroundColor: '#F9FAFB', padding: '0.8rem', borderRadius: '4px' }}>
                    {result.skillSuggestions}
                  </p>
                </div>
              </div>
              
              {/* Reattempt button removed to enforce single-attempt policy */}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Results;
