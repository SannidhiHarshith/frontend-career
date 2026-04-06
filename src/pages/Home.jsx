import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Compass, Target, TrendingUp } from 'lucide-react';
import './Home.css';

const Home = () => {
  const { user } = useAuth();

  if (user) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/student'} replace />;
  }

  return (
    <div className="home-container">
      <header className="hero">
        <div className="container hero-content animate-fade-in">
          <h1 className="hero-title">Discover Your True <span className="highlight">Potential</span></h1>
          <p className="hero-subtitle">
            Take our scientifically-backed assessments to find the perfect career path tailored to your unique personality, skills, and goals.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary btn-lg">Get Started</Link>
            <Link to="/login" className="btn btn-outline btn-lg">Login</Link>
          </div>
        </div>
      </header>

      <section className="features bg-white">
        <div className="container">
          <h2 className="section-title text-center">Why Choose PathFinder?</h2>
          <div className="feature-grid">
            <div className="card feature-card">
              <div className="feature-icon-wrapper text-primary">
                <Compass size={32} />
              </div>
              <h3 className="feature-title">Accurate Assessments</h3>
              <p className="feature-desc text-muted">
                Our dynamic tests evaluate your core strengths and areas for improvement.
              </p>
            </div>
            
            <div className="card feature-card">
              <div className="feature-icon-wrapper text-secondary">
                <Target size={32} />
              </div>
              <h3 className="feature-title">Personalized Guidance</h3>
              <p className="feature-desc text-muted">
                Receive tailored career suggestions and actionable skill improvement paths.
              </p>
            </div>

            <div className="card feature-card">
              <div className="feature-icon-wrapper text-warning">
                <TrendingUp size={32} />
              </div>
              <h3 className="feature-title">Track Your Growth</h3>
              <p className="feature-desc text-muted">
                Keep a history of your results and monitor your progression over time.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
