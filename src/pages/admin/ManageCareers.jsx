import React from 'react';

const ManageCareers = () => {
  return (
    <div className="container mt-4 mb-8 animate-fade-in">
      <h1 className="mb-2">Manage Careers</h1>
      <p className="text-muted mb-8">Maintain career domains and recommendations mappings.</p>

      <div className="alert alert-warning" style={{ backgroundColor: '#FEF3C7', color: '#92400E', border: '1px solid #F59E0B' }}>
        <strong>Future Feature:</strong> This module will be fully integrated with the Spring Boot backend to allow adding/editing dynamic career paths.
      </div>
      
      <div className="card">
        <h3 className="mb-4">Current Static Domains</h3>
        <ul>
          <li className="mb-2"><strong>Analytical & Technical:</strong> Software Developer, Data Scientist, Systems Architect</li>
          <li className="mb-2"><strong>Creative & Innovative:</strong> UI/UX Designer, Content Creator, Product Manager</li>
          <li className="mb-2"><strong>People-Oriented:</strong> Teacher, HR Manager, Customer Success</li>
        </ul>
      </div>
    </div>
  );
};

export default ManageCareers;
