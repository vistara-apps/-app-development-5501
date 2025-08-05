import React, { useState } from 'react';
import { Play, Clock, Users, CheckSquare, Lock, Star } from 'lucide-react';
import { tutorialSteps, getDifficultyColor } from '../data/content';
import { useUser } from '../context/UserContext';
import TutorialModal from './TutorialModal';

function Tutorials() {
  const [selectedTutorial, setSelectedTutorial] = useState(null);
  const [filter, setFilter] = useState('all');
  const { user, isPremium } = useUser();

  const handleTutorialClick = (tutorial) => {
    if (tutorial.isPremium && !isPremium()) {
      alert('This tutorial is only available for premium subscribers');
      return;
    }
    setSelectedTutorial(tutorial);
  };

  const filteredTutorials = tutorialSteps.filter(tutorial => {
    if (filter === 'all') return true;
    if (filter === 'free') return !tutorial.isPremium;
    if (filter === 'premium') return tutorial.isPremium;
    if (filter === 'completed') return user.completedTutorials.includes(tutorial.id);
    return tutorial.difficulty.toLowerCase() === filter;
  });

  return (
    <div className="container">
      <div style={{ marginBottom: '2rem', color: 'white' }}>
        <h1 style={{ marginBottom: '1rem' }}>Interactive Tutorials</h1>
        <p style={{ opacity: 0.9, marginBottom: '2rem' }}>
          Step-by-step instructions for participating in DeFi and other degen activities
        </p>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <button 
            onClick={() => setFilter('all')}
            className={`btn ${filter === 'all' ? '' : 'btn-secondary'}`}
          >
            All Tutorials
          </button>
          <button 
            onClick={() => setFilter('free')}
            className={`btn ${filter === 'free' ? '' : 'btn-secondary'}`}
          >
            Free
          </button>
          <button 
            onClick={() => setFilter('premium')}
            className={`btn ${filter === 'premium' ? '' : 'btn-secondary'}`}
          >
            Premium
          </button>
          <button 
            onClick={() => setFilter('completed')}
            className={`btn ${filter === 'completed' ? '' : 'btn-secondary'}`}
          >
            Completed
          </button>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          {['beginner', 'intermediate', 'advanced'].map(difficulty => (
            <button 
              key={difficulty}
              onClick={() => setFilter(difficulty)}
              className={`btn ${filter === difficulty ? '' : 'btn-secondary'}`}
              style={{ textTransform: 'capitalize' }}
            >
              {difficulty}
            </button>
          ))}
        </div>
      </div>

      <div className="content-grid">
        {filteredTutorials.map(tutorial => (
          <div 
            key={tutorial.id} 
            className="content-card"
            style={{ cursor: 'pointer' }}
            onClick={() => handleTutorialClick(tutorial)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <h3>{tutorial.title}</h3>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                {tutorial.isPremium && <Lock size={16} color="#f59e0b" />}
                {user.completedTutorials.includes(tutorial.id) && <Star size={16} color="#10b981" />}
                <Play size={16} color="#4f46e5" />
              </div>
            </div>
            
            <div className="meta" style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Clock size={14} /> {tutorial.estimatedTime}
              </span>
              <span 
                style={{ 
                  color: getDifficultyColor(tutorial.difficulty),
                  fontWeight: 'bold'
                }}
              >
                {tutorial.difficulty}
              </span>
              {tutorial.isPremium && (
                <span className="premium-badge">Premium</span>
              )}
            </div>
            
            <p style={{ marginBottom: '1rem' }}>{tutorial.description}</p>
            
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <CheckSquare size={16} />
                <span style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>Tutorial Steps:</span>
              </div>
              <ul style={{ fontSize: '0.9rem', opacity: 0.8, paddingLeft: '1rem' }}>
                {tutorial.steps.slice(0, 3).map((step, index) => (
                  <li key={index} style={{ marginBottom: '0.25rem' }}>{step}</li>
                ))}
                {tutorial.steps.length > 3 && (
                  <li style={{ fontStyle: 'italic' }}>...and {tutorial.steps.length - 3} more steps</li>
                )}
              </ul>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4f46e5' }}>
              <Play size={16} />
              <span>Start Tutorial</span>
            </div>
          </div>
        ))}
      </div>

      {filteredTutorials.length === 0 && (
        <div style={{ textAlign: 'center', color: 'white', padding: '3rem 0' }}>
          <Users size={64} style={{ opacity: 0.5, marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>No tutorials found</h3>
          <p style={{ opacity: 0.7 }}>Try adjusting your filters to see more content</p>
        </div>
      )}

      {selectedTutorial && (
        <TutorialModal 
          tutorial={selectedTutorial}
          onClose={() => setSelectedTutorial(null)}
        />
      )}
    </div>
  );
}

export default Tutorials;