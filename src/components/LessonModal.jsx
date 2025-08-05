import React, { useState } from 'react';
import { X, CheckCircle, Clock, BookOpen } from 'lucide-react';
import { useUser } from '../context/UserContext';

function LessonModal({ lesson, content, loading, onClose }) {
  const [progress, setProgress] = useState(0);
  const { markLessonCompleted, user } = useUser();
  const isCompleted = user.completedLessons.includes(lesson.id);

  const handleComplete = () => {
    markLessonCompleted(lesson.id);
    setProgress(100);
  };

  const simulateReading = () => {
    if (progress < 100) {
      setProgress(prev => Math.min(prev + 10, 100));
    }
  };

  React.useEffect(() => {
    const interval = setInterval(simulateReading, 2000);
    return () => clearInterval(interval);
  }, [progress]);

  return (
    <div className="modal">
      <div className="modal-content">
        <div className="modal-header">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BookOpen size={24} />
            {lesson.title}
            {isCompleted && <CheckCircle size={20} color="#10b981" />}
          </h2>
          <button onClick={onClose} className="close-btn">
            <X size={24} />
          </button>
        </div>

        <div style={{ marginBottom: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', opacity: 0.8 }}>
            <Clock size={16} /> {lesson.duration}
          </span>
          <span style={{ 
            background: lesson.difficulty === 'Beginner' ? '#10b981' : 
                       lesson.difficulty === 'Intermediate' ? '#f59e0b' : '#ef4444',
            padding: '0.25rem 0.5rem',
            borderRadius: '4px',
            fontSize: '0.8rem'
          }}>
            {lesson.difficulty}
          </span>
        </div>

        <div className="progress-indicator">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
        </div>
        <div style={{ marginBottom: '1rem', fontSize: '0.9rem', opacity: 0.8 }}>
          Progress: {progress}%
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ 
              width: '40px', 
              height: '40px', 
              border: '3px solid rgba(255,255,255,0.3)', 
              borderTop: '3px solid white', 
              borderRadius: '50%', 
              animation: 'spin 1s linear infinite',
              margin: '0 auto 1rem'
            }}></div>
            <p>Loading lesson content...</p>
          </div>
        ) : (
          <>
            <div className="lesson-content">
              <p style={{ marginBottom: '1rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                {lesson.description}
              </p>
              <div style={{ whiteSpace: 'pre-line', lineHeight: '1.7' }}>
                {content}
              </div>
            </div>

            <div style={{ borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '1rem' }}>
              {!isCompleted && progress >= 80 ? (
                <button onClick={handleComplete} className="btn" style={{ width: '100%' }}>
                  <CheckCircle size={16} style={{ marginRight: '0.5rem' }} />
                  Mark as Completed
                </button>
              ) : isCompleted ? (
                <div style={{ textAlign: 'center', color: '#10b981', fontWeight: 'bold' }}>
                  <CheckCircle size={20} style={{ marginRight: '0.5rem' }} />
                  Lesson Completed!
                </div>
              ) : (
                <div style={{ textAlign: 'center', opacity: 0.7 }}>
                  Keep reading to unlock completion ({Math.round(progress)}% complete)
                </div>
              )}
            </div>
          </>
        )}
      </div>
      
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}

export default LessonModal;