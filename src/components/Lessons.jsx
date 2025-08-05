import React, { useState } from 'react';
import { Clock, BookOpen, Lock, Star, Play } from 'lucide-react';
import { lessonTopics, getDifficultyColor } from '../data/content';
import { useUser } from '../context/UserContext';
import { generateLessonContent } from '../services/contentGenerator';
import LessonModal from './LessonModal';

function Lessons() {
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [lessonContent, setLessonContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all');
  const { user, isPremium } = useUser();

  const handleLessonClick = async (lesson) => {
    if (lesson.isPremium && !isPremium()) {
      alert('This lesson is only available for premium subscribers');
      return;
    }

    setLoading(true);
    setSelectedLesson(lesson);
    
    try {
      const content = await generateLessonContent(lesson.title, lesson.difficulty);
      setLessonContent(content);
    } catch (error) {
      setLessonContent(`Learn about ${lesson.title} in this comprehensive lesson covering the fundamentals and practical applications.`);
    }
    
    setLoading(false);
  };

  const filteredLessons = lessonTopics.filter(lesson => {
    if (filter === 'all') return true;
    if (filter === 'free') return !lesson.isPremium;
    if (filter === 'premium') return lesson.isPremium;
    if (filter === 'completed') return user.completedLessons.includes(lesson.id);
    return lesson.difficulty.toLowerCase() === filter;
  });

  const categories = [...new Set(lessonTopics.map(lesson => lesson.category))];

  return (
    <div className="container">
      <div style={{ marginBottom: '2rem', color: 'white' }}>
        <h1 style={{ marginBottom: '1rem' }}>Crypto 101 Lessons</h1>
        <p style={{ opacity: 0.9, marginBottom: '2rem' }}>
          Master the fundamentals of cryptocurrency and blockchain technology
        </p>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <button 
            onClick={() => setFilter('all')}
            className={`btn ${filter === 'all' ? '' : 'btn-secondary'}`}
          >
            All Lessons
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

      {categories.map(category => {
        const categoryLessons = filteredLessons.filter(lesson => lesson.category === category);
        if (categoryLessons.length === 0) return null;

        return (
          <div key={category} style={{ marginBottom: '3rem' }}>
            <h2 style={{ color: 'white', marginBottom: '1rem', fontSize: '1.5rem' }}>
              {category}
            </h2>
            <div className="content-grid">
              {categoryLessons.map(lesson => (
                <div 
                  key={lesson.id} 
                  className="content-card"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleLessonClick(lesson)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <h3>{lesson.title}</h3>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      {lesson.isPremium && <Lock size={16} color="#f59e0b" />}
                      {user.completedLessons.includes(lesson.id) && <Star size={16} color="#10b981" />}
                    </div>
                  </div>
                  
                  <div className="meta" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Clock size={14} /> {lesson.duration}
                    </span>
                    <span 
                      style={{ 
                        color: getDifficultyColor(lesson.difficulty),
                        fontWeight: 'bold'
                      }}
                    >
                      {lesson.difficulty}
                    </span>
                    {lesson.isPremium && (
                      <span className="premium-badge">Premium</span>
                    )}
                  </div>
                  
                  <p>{lesson.description}</p>
                  
                  <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4f46e5' }}>
                    <Play size={16} />
                    <span>Start Lesson</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {filteredLessons.length === 0 && (
        <div style={{ textAlign: 'center', color: 'white', padding: '3rem 0' }}>
          <BookOpen size={64} style={{ opacity: 0.5, marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>No lessons found</h3>
          <p style={{ opacity: 0.7 }}>Try adjusting your filters to see more content</p>
        </div>
      )}

      {selectedLesson && (
        <LessonModal 
          lesson={selectedLesson}
          content={lessonContent}
          loading={loading}
          onClose={() => setSelectedLesson(null)}
        />
      )}
    </div>
  );
}

export default Lessons;