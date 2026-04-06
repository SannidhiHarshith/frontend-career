import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { apiService } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './Assessment.css';

const Assessment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [assessment, setAssessment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchAssessment = async () => {
      try {
        const response = await apiService.getAssessmentById(id);
        setAssessment(response.data);
      } catch (err) {
        console.error("Failed to fetch assessment");
      } finally {
        setLoading(false);
      }
    };
    fetchAssessment();
  }, [id]);

  const handleOptionChange = (questionId, value) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const calculateResults = (correctCount, totalQuestions) => {
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    
    // Personality Type
    let personalityType = "";
    let careerSuggestions = "";
    let skillSuggestions = "";
    let domainGuidance = "";

    // Scale to out of 25 for logic as requested
    const normalizedScore = (correctCount / totalQuestions) * 25; 

    if (normalizedScore >= 20) {
      personalityType = "Analytical & Technical";
      careerSuggestions = "Software Developer, Data Scientist, Systems Architect";
      skillSuggestions = "Advanced problem solving, System design, Data structures & algorithms, Real-world project building";
      domainGuidance = "You should focus on technical and analytical domains where complex problem solving is valued.";
    } else if (normalizedScore >= 15) {
      personalityType = "Creative & Innovative";
      careerSuggestions = "UI/UX Designer, Content Creator, Product Manager";
      skillSuggestions = "Improve technical fundamentals, Learn new tools & technologies, Practice small projects, Improve consistency";
      domainGuidance = "You may explore creative fields that blend technology with human interaction.";
    } else {
      personalityType = "People-Oriented";
      careerSuggestions = "Teacher, HR Manager, Customer Success";
      skillSuggestions = "Improve communication skills, Explore different domains, Build basic technical knowledge, Participate in group activities";
      domainGuidance = "You are better suited for people-oriented roles that require empathy and collaboration.";
    }

    return {
      score: correctCount,
      maxScore: totalQuestions,
      percentage,
      personalityType,
      careerSuggestions,
      skillSuggestions,
      domainGuidance
    };
  };

  const handleSubmit = async () => {
    if (Object.keys(answers).length !== assessment.questions.length) {
      alert("Please answer all questions before submitting.");
      return;
    }

    setSubmitting(true);
    let correctCount = 0;
    
    assessment.questions.forEach(q => {
      const userAnswer = answers[q.id]?.toString().trim().toLowerCase();
      const correctAnswer = q.answer?.toString().trim().toLowerCase();
      if (userAnswer === correctAnswer) {
        correctCount++;
      }
    });

    const resultData = {
      assessmentId: assessment.id,
      assessmentTitle: assessment.title,
      ...calculateResults(correctCount, assessment.questions.length)
    };

    try {
      await apiService.submitAssessmentResult(user.id, resultData);
      navigate('/student/results');
    } catch (err) {
      alert("Failed to submit results. Please try again.");
      setSubmitting(false);
    }
  };

  if (loading) return <div className="container mt-4 text-center">Loading...</div>;
  if (!assessment) return <div className="container mt-4 text-center">Assessment not found!</div>;

  const progress = Math.round((Object.keys(answers).length / assessment.questions.length) * 100);

  return (
    <div className="container mt-4 mb-8">
      <div className="card w-full max-w-3xl mx-auto" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 className="mb-2">{assessment.title}</h2>
        <p className="text-muted mb-4">{assessment.description}</p>
        
        <div className="progress-container mb-8">
          <div className="flex justify-between text-sm mb-1">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="progress-bar-bg" style={{ width: '100%', height: '8px', backgroundColor: '#E5E7EB', borderRadius: '4px', overflow: 'hidden' }}>
            <div className="progress-bar-fill" style={{ width: `${progress}%`, height: '100%', backgroundColor: 'var(--primary)', transition: 'width 0.3s ease' }}></div>
          </div>
        </div>

        <div className="questions-container">
          {assessment.questions.map((q, index) => (
            <div key={q.id} className="question-card mb-8 p-4 bg-gray-50 rounded border" style={{ backgroundColor: '#F9FAFB', borderRadius: '8px', padding: '1.5rem', border: '1px solid #E5E7EB' }}>
              <h4 className="mb-4">Q{index + 1}: {q.text}</h4>
              
              {q.type === 'mcq' && (
                <div className="options-group flex flex-col gap-2">
                  {q.options.map((opt, optIdx) => {
                    if(!opt) return null; // skip empty options if any
                    const isSelected = answers[q.id] === opt;
                    
                    return (
                      <label 
                        key={optIdx} 
                        className={`option-label p-3 rounded cursor-pointer border flex items-center gap-3 transition-colors ${isSelected ? 'selected' : ''}`}
                        style={{ 
                          display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.8rem 1rem', 
                          borderRadius: '6px', border: `1px solid ${isSelected ? 'var(--primary)' : '#E5E7EB'}`,
                          backgroundColor: isSelected ? 'rgba(79, 70, 229, 0.05)' : 'white',
                          cursor: 'pointer'
                        }}
                      >
                        <input 
                          type="radio" 
                          name={`question-${q.id}`} 
                          value={opt}
                          checked={isSelected}
                          onChange={() => handleOptionChange(q.id, opt)}
                          style={{ accentColor: 'var(--primary)', width: '18px', height: '18px' }}
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
              )}

              {q.type === 'fill' && (
                <div className="form-group mb-0">
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Type your answer here..."
                    value={answers[q.id] || ''}
                    onChange={(e) => handleOptionChange(q.id, e.target.value)}
                    style={{ 
                      padding: '0.8rem 1rem', 
                      borderColor: answers[q.id] ? 'var(--primary)' : '#E5E7EB',
                      backgroundColor: answers[q.id] ? 'rgba(79, 70, 229, 0.02)' : 'white',
                    }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-end mt-4">
          <button 
            className="btn btn-primary btn-lg" 
            onClick={handleSubmit}
            disabled={submitting || Object.keys(answers).length !== assessment.questions.length}
          >
            {submitting ? 'Submitting...' : 'Submit Assessment'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Assessment;
