import React, { useEffect, useState } from 'react';
import { apiService } from '../../services/api';

const ApproveRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const response = await apiService.getEditRequests();
      setRequests(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleApprove = async (id) => {
    try {
      await apiService.approveEditRequest(id);
      alert('Request Approved!');
      fetchRequests(); // Refresh the list
    } catch (err) {
      alert('Failed to approve request');
    }
  };

  if (loading) return <div className="container mt-4 text-center">Loading requests...</div>;

  return (
    <div className="container mt-4 mb-8 animate-fade-in">
      <h1 className="mb-2">Approve Profile Edits</h1>
      <p className="text-muted mb-8">Review and approve changes submitted by students.</p>

      {requests.length === 0 ? (
        <div className="card text-center p-8">
          <p className="text-muted mb-0">No pending requests.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {requests.map(req => (
            <div key={req.id} className="card">
              <div className="flex justify-between items-start mb-4" style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #E5E7EB', paddingBottom: '1rem' }}>
                <div>
                  <h3 className="mb-1">Request from: {req.user?.name}</h3>
                  <span className="text-muted text-sm">{req.user?.email} • Requested on {new Date(req.date).toLocaleDateString()}</span>
                </div>
                <span className="bg-warning text-white px-3 py-1 rounded-full text-sm font-bold" style={{ backgroundColor: 'var(--warning)', color: 'white', padding: '0.4rem 0.8rem', borderRadius: '9999px', fontSize: '0.8rem' }}>
                  {req.status}
                </span>
              </div>
              
              <div className="mt-4">
                <h4 className="mb-2">Requested Changes:</h4>
                <div className="bg-gray-50 p-4 rounded border" style={{ backgroundColor: '#F9FAFB', padding: '1rem', borderRadius: '6px', border: '1px solid #E5E7EB' }}>
                  <p><strong>Name:</strong> {req.requestedChanges.name}</p>
                  <p><strong>Age:</strong> {req.requestedChanges.personalInfo?.age}</p>
                  <p><strong>Location:</strong> {req.requestedChanges.personalInfo?.location}</p>
                </div>
              </div>
              
              <div className="flex justify-end gap-4 mt-6">
                {/* Normally we might have a reject button, but let's stick to core requirements */}
                <button className="btn btn-primary" onClick={() => handleApprove(req.id)}>Approve Changes</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ApproveRequests;
