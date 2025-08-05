import React, { useState } from 'react';
import { X, Play, CheckSquare, Clock, ChevronRight, ChevronLeft, Star } from 'lucide-react';
import { useUser } from '../context/UserContext';

function TutorialModal({ tutorial, onClose }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const { markTutorialCompleted, user } = useUser();
  const isCompleted = user.completedTutorials.includes(tutorial.id);

  const handleStepComplete = (stepIndex) => {
    if (!completedSteps.includes(stepIndex)) {
      setCompletedSteps([...completedSteps, stepIndex]);
    }
  };

  const handleTutorialComplete = () => {
    markTutorialCompleted(tutorial.id);
  };

  const nextStep = () => {
    if (currentStep < tutorial.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const allStepsCompleted = completedSteps.length === tutorial.steps.length;
  const progress = (completedSteps.length / tutorial.steps.length) * 100;

  return (
    <div className="modal">
      <div className="modal-content">
        <div className="modal-header">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Play size={24} />
            {tutorial.title}
            {isCompleted && <Star size={20} color="#10b981" />}
          </h2>
          <button onClick={onClose} className="close-btn">
            <X size={24} />
          </button>
        </div>

        <div style={{ marginBottom: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', opacity: 0.8 }}>
            <Clock size={16} /> {tutorial.estimatedTime}
          </span>
          <span style={{ 
            background: tutorial.difficulty === 'Beginner' ? '#10b981' : 
                       tutorial.difficulty === 'Intermediate' ? '#f59e0b' : '#ef4444',
            padding: '0.25rem 0.5rem',
            borderRadius: '4px',
            fontSize: '0.8rem'
          }}>
            {tutorial.difficulty}
          </span>
        </div>

        <div className="progress-indicator">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
        </div>
        <div style={{ marginBottom: '2rem', fontSize: '0.9rem', opacity: 0.8 }}>
          Progress: {completedSteps.length}/{tutorial.steps.length} steps completed ({Math.round(progress)}%)
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <p style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>
            {tutorial.description}
          </p>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckSquare size={20} />
            Step {currentStep + 1} of {tutorial.steps.length}
          </h3>
          
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '8px',
            padding: '1.5rem'
          }}>
            <h4 style={{ marginBottom: '1rem', color: '#4f46e5' }}>
              {tutorial.steps[currentStep]}
            </h4>
            
            <div style={{ marginBottom: '1rem', fontSize: '0.9rem', opacity: 0.8 }}>
              Follow this step carefully and check it off when completed.
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <button 
                onClick={() => handleStepComplete(currentStep)}
                className={`btn ${completedSteps.includes(currentStep) ? '' : 'btn-secondary'}`}
                style={{ fontSize: '0.9rem' }}
              >
                {completedSteps.includes(currentStep) ? (
                  <>
                    <CheckSquare size={16} style={{ marginRight: '0.5rem' }} />
                    Completed
                  </>
                ) : (
                  'Mark as Complete'
                )}
              </button>
              
              {completedSteps.includes(currentStep) && (
                <span style={{ color: '#10b981', fontSize: '0.9rem' }}>
                  ✓ Step completed!
                </span>
              )}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <button 
            onClick={prevStep}
            disabled={currentStep === 0}
            className="btn btn-secondary"
            style={{ 
              opacity: currentStep === 0 ? 0.5 : 1,
              cursor: currentStep === 0 ? 'not-allowed' : 'pointer'
            }}
          >
            <ChevronLeft size={16} style={{ marginRight: '0.5rem' }} />
            Previous
          </button>
          
          <span style={{ fontSize: '0.9rem', opacity: 0.8 }}>
            {currentStep + 1} / {tutorial.steps.length}
          </span>
          
          <button 
            onClick={nextStep}
            disabled={currentStep === tutorial.steps.length - 1}
            className="btn btn-secondary"
            style={{ 
              opacity: currentStep === tutorial.steps.length - 1 ? 0.5 : 1,
              cursor: currentStep === tutorial.steps.length - 1 ? 'not-allowed' : 'pointer'
            }}
          >
            Next
            <ChevronRight size={16} style={{ marginLeft: '0.5rem' }} />
          </button>
        </div>

        {allStepsCompleted && !isCompleted && (
          <div style={{ 
            borderTop: '1px solid rgba(255,255,255,0.2)', 
            paddingTop: '1rem',
            textAlign: 'center'
          }}>
            <h3 style={{ color: '#10b981', marginBottom: '1rem' }}>
              🎉 All steps completed!
            </h3>
            <button onClick={handleTutorialComplete} className="btn" style={{ width: '100%' }}>
              <Star size={16} style={{ marginRight: '0.5rem' }} />
              Complete Tutorial
            </button>
          </div>
        )}

        {isCompleted && (
          <div style={{ 
            borderTop: '1px solid rgba(255,255,255,0.2)', 
            paddingTop: '1rem',
            textAlign: 'center'
          }}>
            <div style={{ color: '#10b981', fontWeight: 'bold' }}>
              <Star size={20} style={{ marginRight: '0.5rem' }} />
              Tutorial Completed!
            </div>
          </div>
        )}

        <div style={{ marginTop: '1rem' }}>
          <h4 style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>All Tutorial Steps:</h4>
          <ul style={{ fontSize: '0.9rem', opacity: 0.8 }}>
            {tutorial.steps.map((step, index) => (
              <li 
                key={index} 
                style={{ 
                  marginBottom: '0.25rem',
                  color: completedSteps.includes(index) ? '#10b981' : 'inherit',
                  textDecoration: completedSteps.includes(index) ? 'line-through' : 'none'
                }}
              >
                {completedSteps.includes(index) && '✓ '}{step}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default TutorialModal;