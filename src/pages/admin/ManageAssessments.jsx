import React, { useEffect, useState } from 'react';
import { apiService } from '../../services/api';

const ManageAssessments = () => {
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedAssessment, setExpandedAssessment] = useState(null);
  
  const [isCreating, setIsCreating] = useState(false);
  const [newAssessment, setNewAssessment] = useState({ title: '', description: '', requiredSkill: '' });
  const [questions, setQuestions] = useState([{ 
    id: Date.now(), 
    type: 'mcq', 
    text: '', 
    options: ['', '', '', ''], 
    answer: '' 
  }]);

  const fetchAssessments = async () => {
    setLoading(true);
    try {
      const response = await apiService.getAssessments();
      setAssessments(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssessments();
  }, []);

  const toggleView = (id) => {
    setExpandedAssessment(expandedAssessment === id ? null : id);
  };

  const autoResize = (e) => {
    e.target.style.height = 'auto';
    e.target.style.height = e.target.scrollHeight + 'px';
  };

  const handleAddQuestion = () => {
    setQuestions([...questions, { 
      id: Date.now(), 
      type: 'mcq', 
      text: '', 
      options: ['', '', '', ''], 
      answer: '' 
    }]);
  };

  const handleQuestionChange = (id, field, value) => {
    setQuestions(questions.map(q => q.id === id ? { ...q, [field]: value } : q));
  };

  const handleOptionChange = (qId, optIndex, value) => {
    setQuestions(questions.map(q => {
      if (q.id === qId) {
        const newOptions = [...q.options];
        newOptions[optIndex] = value;
        // If the old answer matched the old option, updating it could break logic, but we'll leave it to admin to manually pick correct answer after typing
        return { ...q, options: newOptions };
      }
      return q;
    }));
  };

  const handleRemoveQuestion = (id) => {
    if (questions.length > 1) {
      setQuestions(questions.filter(q => q.id !== id));
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newAssessment.title || !newAssessment.description || !newAssessment.requiredSkill) {
      alert("Please fill all assessment details fields.");
      return;
    }
    
    for (let q of questions) {
      if (!q.text || !q.answer) {
        alert("Each question must have text and a correct answer selected/entered.");
        return;
      }
      if (q.type === 'mcq' && q.options.some(opt => !opt)) {
        alert("For MCQ questions, all 4 options must be filled.");
        return;
      }
    }

    try {
      await apiService.createAssessment({
        ...newAssessment,
        questions: questions.map(q => ({
          id: q.id,
          type: q.type,
          text: q.text,
          options: q.type === 'mcq' ? q.options : [],
          answer: q.answer
        }))
      });
      alert('Assessment Created Successfully!');
      setIsCreating(false);
      setNewAssessment({ title: '', description: '', requiredSkill: '' });
      setQuestions([{ id: Date.now(), type: 'mcq', text: '', options: ['', '', '', ''], answer: '' }]);
      fetchAssessments();
    } catch (err) {
      alert('Failed to create assessment.');
    }
  };

  return (
    <div className="container mt-4 mb-8 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h1>Manage Assessments</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setIsCreating(!isCreating)}
        >
          {isCreating ? 'Cancel' : 'Create New'}
        </button>
      </div>

      {isCreating && (
        <div className="card mb-8">
          <h3 className="mb-4 text-primary">Create New Assessment</h3>
          <form onSubmit={handleCreate}>
            <div className="flex gap-4 mb-4">
              <div className="form-group w-full">
                <label className="form-label">Title</label>
                <input type="text" className="form-control" required value={newAssessment.title} onChange={e => setNewAssessment({...newAssessment, title: e.target.value})} />
              </div>
              <div className="form-group w-full">
                <label className="form-label">Required Skill / Domain / Role</label>
                <select className="form-control" required value={newAssessment.requiredSkill} onChange={e => setNewAssessment({...newAssessment, requiredSkill: e.target.value})}>
                  <option value="">Select Requirement</option>
                  <optgroup label="Skills">
                    <option value="Java">Java</option>
                    <option value="Python">Python</option>
                    <option value="SQL">SQL</option>
                    <option value="C++">C++</option>
                  </optgroup>
                  <optgroup label="Domains">
                    <option value="Software Development">Software Development</option>
                    <option value="Data Science">Data Science</option>
                    <option value="UI/UX">UI/UX</option>
                  </optgroup>
                  <optgroup label="Roles">
                    <option value="Frontend Developer">Frontend Developer</option>
                    <option value="Backend Developer">Backend Developer</option>
                    <option value="Designer">Designer</option>
                  </optgroup>
                </select>
              </div>
            </div>
            
            <div className="form-group mb-6">
              <label className="form-label">Description</label>
              <textarea className="form-control" required rows="2" value={newAssessment.description} onChange={e => setNewAssessment({...newAssessment, description: e.target.value})}></textarea>
            </div>
            
            <h4 className="mb-4 pt-4 border-t">Questions</h4>
            <div className="flex flex-col gap-6">
              {questions.map((q, index) => (
                <div key={q.id} className="bg-gray-50 p-4 rounded border" style={{ backgroundColor: '#F9FAFB', padding: '1.5rem', borderRadius: '8px', border: '1px solid #E5E7EB' }}>
                  <div className="flex justify-between items-start mb-4">
                    <h5 className="mb-0">Question {index + 1}</h5>
                    <button type="button" className="btn btn-outline" style={{ padding: '0.2rem 0.5rem', fontSize: '0.8rem', color: 'var(--danger)', borderColor: 'var(--danger)' }} onClick={() => handleRemoveQuestion(q.id)} disabled={questions.length === 1}>
                      Remove
                    </button>
                  </div>
                  
                  <div className="flex gap-4 mb-4">
                    <div className="form-group w-full">
                      <label className="form-label">Question Text</label>
                      <textarea 
                        className="form-control" 
                        placeholder="Enter question text..." 
                        required 
                        rows="1"
                        style={{ overflow: 'hidden', resize: 'none', minHeight: '40px' }}
                        onInput={autoResize}
                        value={q.text} 
                        onChange={(e) => handleQuestionChange(q.id, 'text', e.target.value)} 
                      />
                    </div>
                    <div className="form-group" style={{ width: '200px' }}>
                      <label className="form-label">Type</label>
                      <select className="form-control" value={q.type} onChange={(e) => handleQuestionChange(q.id, 'type', e.target.value)}>
                        <option value="mcq">MCQ</option>
                        <option value="fill">Fill in the Blank</option>
                      </select>
                    </div>
                  </div>

                  {q.type === 'mcq' && (
                    <div className="mb-4">
                      <label className="form-label">Options</label>
                      <div className="grid md-grid-2 gap-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem' }}>
                        {q.options.map((opt, oIdx) => (
                          <input 
                            key={oIdx}
                            type="text" 
                            className="form-control" 
                            placeholder={`Option ${oIdx + 1}`} 
                            required 
                            value={opt} 
                            onChange={(e) => handleOptionChange(q.id, oIdx, e.target.value)} 
                          />
                        ))}
                      </div>
                      
                      <div className="form-group mt-4 mb-0">
                        <label className="form-label text-secondary">Correct Answer</label>
                        <select className="form-control" required value={q.answer} onChange={e => handleQuestionChange(q.id, 'answer', e.target.value)}>
                          <option value="">Select Correct Option</option>
                          {q.options.map((opt, oIdx) => (
                            <option key={oIdx} value={opt} disabled={!opt}>{opt || `Option ${oIdx + 1}`}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}

                  {q.type === 'fill' && (
                    <div className="form-group mb-0">
                      <label className="form-label text-secondary">Correct Answer (Exact Text)</label>
                      <textarea 
                        className="form-control" 
                        placeholder="Enter correct answer..." 
                        required 
                        rows="1"
                        style={{ overflow: 'hidden', resize: 'none', minHeight: '40px' }}
                        onInput={autoResize}
                        value={q.answer} 
                        onChange={(e) => handleQuestionChange(q.id, 'answer', e.target.value)} 
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            <div className="flex gap-4 mt-6">
              <button type="button" className="btn btn-outline" onClick={handleAddQuestion}>+ Add Another Question</button>
              <button type="submit" className="btn btn-primary ml-auto">Save Assessment</button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid md-grid-2 gap-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {assessments.map(assessment => (
            <div key={assessment.id} className="card">
              <div className="flex justify-between items-start">
                <h3>{assessment.title}</h3>
                {assessment.requiredSkill && (
                  <span className="bg-primary text-white text-xs px-2 py-1 rounded" style={{ fontSize: '0.75rem', backgroundColor: 'var(--primary)', color: 'white', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                    {assessment.requiredSkill}
                  </span>
                )}
              </div>
              <p className="text-muted mb-4 mt-2">{assessment.description}</p>
              <div className="flex justify-between items-center mb-4">
                <div className="bg-gray-50 p-2 rounded text-sm mb-0" style={{ backgroundColor: '#F9FAFB', padding: '0.4rem 0.8rem', borderRadius: '4px' }}>
                  <strong>{assessment.questions?.length || 0} Questions</strong>
                </div>
                <button className="btn btn-outline btn-sm" onClick={() => toggleView(assessment.id)} style={{ padding: '0.3rem 0.6rem', fontSize: '0.8rem' }}>
                  {expandedAssessment === assessment.id ? 'Hide Details' : 'View Details'}
                </button>
              </div>

              {expandedAssessment === assessment.id && assessment.questions && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <h4 className="mb-3 text-sm font-bold text-gray-700">Questions:</h4>
                  <div className="flex flex-col gap-3">
                    {assessment.questions.map((q, idx) => (
                      <div key={q.id || idx} className="bg-gray-50 p-3 rounded" style={{ border: '1px solid #E5E7EB', backgroundColor: '#F9FAFB' }}>
                        <p className="font-medium mb-1 text-sm">Q{idx + 1}: {q.text}</p>
                        <p className="mb-0 text-sm text-muted"><strong>Answer:</strong> {q.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageAssessments;
