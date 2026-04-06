import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/api';

const PersonalInfo = () => {
  const { user, updateSessionUser } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    age: '',
    location: '',
    currentStatus: '',
    education: '',
    currentRole: '',
    skills: [],
    otherSkills: '',
    targetDomain: '',
    desiredRole: '',
    interests: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSkillChange = (skill) => {
    if (formData.skills.includes(skill)) {
      setFormData({ ...formData, skills: formData.skills.filter(s => s !== skill) });
    } else {
      setFormData({ ...formData, skills: [...formData.skills, skill] });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (parseInt(formData.age) <= 15) {
      setError('Age must be greater than 15');
      return;
    }
    
    try {
      await apiService.savePersonalInfo(user.id, formData);
      updateSessionUser({ personalInfo: formData });
      navigate('/student'); // Redirect to student dashboard
    } catch (err) {
      setError('Failed to save personal info');
    }
  };

  return (
    <div className="container mt-4 mb-8">
      <div className="card w-full max-w-2xl mx-auto" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 className="text-center mb-4">Complete Your Profile</h2>
        <p className="text-center text-muted mb-8">Tell us about yourself to get better career recommendations.</p>
        
        {error && <div className="alert alert-danger">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          {/* Section 1: Essentials */}
          <h3 className="text-primary mb-4 border-bottom pb-2">1. Essentials</h3>
          <div className="flex gap-4 mb-4">
            <div className="form-group w-full">
              <label className="form-label">Age</label>
              <input type="number" name="age" className="form-control" required min="16" onChange={handleChange} value={formData.age} />
            </div>
            <div className="form-group w-full">
              <label className="form-label">Location</label>
              <input type="text" name="location" className="form-control" required onChange={handleChange} value={formData.location} />
            </div>
          </div>

          {/* Section 2: Professional Identity */}
          <h3 className="text-primary mb-4 border-bottom pb-2">2. Professional Identity</h3>
          <div className="flex gap-4 mb-4">
            <div className="form-group w-full">
              <label className="form-label">Current Status</label>
              <select name="currentStatus" className="form-control" required onChange={handleChange} value={formData.currentStatus}>
                <option value="">Select Status</option>
                <option value="student">Student</option>
                <option value="employed">Employed</option>
                <option value="unemployed">Unemployed</option>
              </select>
            </div>
            <div className="form-group w-full">
              <label className="form-label">Education</label>
              <select name="education" className="form-control" required onChange={handleChange} value={formData.education}>
                <option value="">Select Education</option>
                <option value="highschool">High School</option>
                <option value="bachelors">Bachelor's Degree</option>
                <option value="masters">Master's Degree</option>
              </select>
            </div>
          </div>
          <div className="flex gap-4 mb-4">
            <div className="form-group w-full">
              <label className="form-label">Current Role (if any)</label>
              <input type="text" name="currentRole" className="form-control" onChange={handleChange} value={formData.currentRole} />
            </div>
          </div>
          <div className="form-group mb-4">
            <label className="form-label">Skills (Select multiple)</label>
            <div className="grid md-grid-4 gap-2 mb-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '0.5rem' }}>
              {['Java', 'Python', 'SQL', 'C++', 'HTML', 'CSS', 'JavaScript'].map((skill) => (
                <label key={skill} className={`flex items-center gap-2 p-2 border rounded cursor-pointer ${formData.skills.includes(skill) ? 'bg-primary text-white border-primary' : 'bg-gray-50'}`} style={{ backgroundColor: formData.skills.includes(skill) ? 'var(--primary)' : '#F9FAFB', color: formData.skills.includes(skill) ? 'white' : 'inherit', border: '1px solid', borderColor: formData.skills.includes(skill) ? 'var(--primary)' : '#E5E7EB', padding: '0.5rem', borderRadius: '4px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input type="checkbox" checked={formData.skills.includes(skill)} onChange={() => handleSkillChange(skill)} style={{ width: '16px', height: '16px' }} />
                  {skill}
                </label>
              ))}
            </div>
            <div className="form-group mt-2">
              <label className="form-label">Other Skills (if not listed, comma separated)</label>
              <input type="text" name="otherSkills" className="form-control" placeholder="e.g. React, Node" onChange={handleChange} value={formData.otherSkills} />
            </div>
          </div>

          {/* Section 3: Career Aspirations */}
          <h3 className="text-primary mb-4 border-bottom pb-2">3. Career Aspirations</h3>
          <div className="flex gap-4 mb-4">
            <div className="form-group w-full">
              <label className="form-label">Target Domain</label>
              <select name="targetDomain" className="form-control" required onChange={handleChange} value={formData.targetDomain}>
                <option value="">Select Domain</option>
                <option value="software-development">Software Development</option>
                <option value="data-science">Data Science</option>
                <option value="ui-ux">UI/UX</option>
                <option value="it">Information Technology</option>
                <option value="design">Design & Creative</option>
                <option value="management">Management</option>
                <option value="healthcare">Healthcare</option>
              </select>
            </div>
            <div className="form-group w-full">
              <label className="form-label">Interests</label>
              <select name="interests" className="form-control" required onChange={handleChange} value={formData.interests}>
                <option value="">Select Interest</option>
                <option value="coding">Coding & Tech</option>
                <option value="art">Art & Media</option>
                <option value="people">Working with People</option>
                <option value="science">Research & Science</option>
              </select>
            </div>
          </div>
          <div className="form-group mb-8">
            <label className="form-label">Desired Role</label>
            <select name="desiredRole" className="form-control" required onChange={handleChange} value={formData.desiredRole}>
              <option value="">Select Role</option>
              <option value="frontend-developer">Frontend Developer</option>
              <option value="backend-developer">Backend Developer</option>
              <option value="designer">Designer</option>
              <option value="full-stack-developer">Full Stack Developer</option>
              <option value="data-scientist">Data Scientist</option>
              <option value="other">Other</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={formData.skills.length === 0 && !formData.otherSkills}>Save Profile</button>
        </form>
      </div>
    </div>
  );
};

export default PersonalInfo;
