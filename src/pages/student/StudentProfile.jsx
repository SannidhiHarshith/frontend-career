import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { apiService } from '../../services/api';

const StudentProfile = () => {
  const { user } = useAuth();
  
  // The user can edit Name, Age, Location
  const [formData, setFormData] = useState({
    name: user.name || '',
    age: user.personalInfo?.age || '',
    location: user.personalInfo?.location || ''
  });
  
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRequestEdit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    
    // Construct the requested changes payload
    const changes = {
      name: formData.name,
      personalInfo: {
        ...user.personalInfo,
        age: formData.age,
        location: formData.location
      }
    };

    try {
      await apiService.requestProfileEdit(user.id, changes);
      setMessage('Your edit request has been sent to the admin for approval.');
      setIsEditing(false);
    } catch (err) {
      setMessage('Failed to send request.');
    } finally {
      setLoading(false);
    }
  };

  const toggleEdit = () => {
    if (isEditing) {
      // cancel edit
      setFormData({
        name: user.name || '',
        age: user.personalInfo?.age || '',
        location: user.personalInfo?.location || ''
      });
    }
    setIsEditing(!isEditing);
    setMessage('');
  };

  return (
    <div className="container mt-4 mb-8 animate-fade-in">
      <div className="card w-full max-w-2xl mx-auto" style={{ maxWidth: '700px', margin: '0 auto' }}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="mb-0">My Profile</h2>
          <button className="btn btn-outline" onClick={toggleEdit}>
            {isEditing ? 'Cancel Edit' : 'Edit Profile'}
          </button>
        </div>

        {message && (
          <div className={`alert ${message.includes('sent') ? 'alert-success' : 'alert-danger'} mb-6`}>
            {message}
          </div>
        )}

        <form onSubmit={handleRequestEdit}>
          <div className="bg-gray-50 p-6 rounded border mb-6" style={{ backgroundColor: '#F9FAFB', padding: '1.5rem', borderRadius: '8px', border: '1px solid #E5E7EB' }}>
            <h3 className="mb-4 text-primary">Account Details</h3>
            
            <div className="form-group">
              <label className="form-label">Email Address (Cannot change)</label>
              <input type="email" className="form-control" value={user.email} disabled style={{ backgroundColor: '#E5E7EB', cursor: 'not-allowed' }} />
            </div>

            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input 
                type="text" 
                name="name" 
                className="form-control" 
                value={formData.name} 
                onChange={handleChange} 
                disabled={!isEditing} 
                required
              />
            </div>
            
            <div className="flex gap-4">
              <div className="form-group w-full">
                <label className="form-label">Age</label>
                <input 
                  type="number" 
                  name="age" 
                  className="form-control" 
                  value={formData.age} 
                  onChange={handleChange} 
                  disabled={!isEditing}
                  min="16"
                  required
                />
              </div>
              
              <div className="form-group w-full">
                <label className="form-label">Location</label>
                <input 
                  type="text" 
                  name="location" 
                  className="form-control" 
                  value={formData.location} 
                  onChange={handleChange} 
                  disabled={!isEditing}
                  required
                />
              </div>
            </div>
          </div>

          {!user.personalInfo && !isEditing && (
             <div className="alert alert-warning mb-6">
                Your detailed personal information is incomplete.
             </div>
          )}

          {user.personalInfo && (
            <div className="bg-gray-50 p-6 rounded border mb-6" style={{ backgroundColor: '#F9FAFB', padding: '1.5rem', borderRadius: '8px', border: '1px solid #E5E7EB' }}>
              <h3 className="mb-4 text-secondary">Other Information <span style={{fontSize: '0.8rem', fontWeight: 'normal', color: 'var(--text-muted)'}}>(Read-only)</span></h3>
              
              <p className="mb-2"><strong>Current Status:</strong> <span className="capitalize" style={{ textTransform: 'capitalize' }}>{user.personalInfo.currentStatus}</span></p>
              <p className="mb-2"><strong>Education:</strong> <span className="capitalize" style={{ textTransform: 'capitalize' }}>{user.personalInfo.education}</span></p>
              <p className="mb-2"><strong>Target Domain:</strong> <span className="capitalize" style={{ textTransform: 'capitalize' }}>{user.personalInfo.targetDomain}</span></p>
              <p className="mb-2"><strong>Desired Role:</strong> {user.personalInfo.desiredRole}</p>
              <p className="mb-0"><strong>Skills:</strong> {user.personalInfo.skills}</p>
            </div>
          )}

          {isEditing && (
            <div className="flex justify-end gap-4 mt-6">
              <div className="alert alert-warning w-full flex items-center" style={{ margin: 0, padding: '0.625rem 1rem' }}>
                Note: Changes must be approved by an Admin.
              </div>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading}
                style={{ flexShrink: 0 }}
              >
                {loading ? 'Sending Request...' : 'Send Edit Request'}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default StudentProfile;
