import React, { useState } from 'react';
import { TrendingUp, Shield, Lock, DollarSign, Clock, AlertTriangle } from 'lucide-react';
import { projectGuides, getRiskColor } from '../data/content';
import { useUser } from '../context/UserContext';
import { generateGuideContent } from '../services/contentGenerator';
import GuideModal from './GuideModal';

function Guides() {
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [guideContent, setGuideContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all');
  const { isPremium } = useUser();

  const handleGuideClick = async (guide) => {
    if (guide.isPremium && !isPremium()) {
      alert('This guide is only available for premium subscribers');
      return;
    }

    setLoading(true);
    setSelectedGuide(guide);
    
    try {
      const content = await generateGuideContent(guide.title, guide.riskLevel);
      setGuideContent(content);
    } catch (error) {
      setGuideContent(`Comprehensive guide to ${guide.title} including risk assessment and participation instructions.`);
    }
    
    setLoading(false);
  };

  const filteredGuides = projectGuides.filter(guide => {
    if (filter === 'all') return true;
    if (filter === 'free') return !guide.isPremium;
    if (filter === 'premium') return guide.isPremium;
    if (filter === 'low-risk') return guide.riskLevel.toLowerCase() === 'low';
    if (filter === 'medium-risk') return guide.riskLevel.toLowerCase() === 'medium';
    if (filter === 'high-risk') return ['high', 'very high'].includes(guide.riskLevel.toLowerCase());
    return guide.category.toLowerCase() === filter;
  });

  const categories = [...new Set(projectGuides.map(guide => guide.category))];

  return (
    <div className="container">
      <div style={{ marginBottom: '2rem', color: 'white' }}>
        <h1 style={{ marginBottom: '1rem' }}>Degen Project Guides</h1>
        <p style={{ opacity: 0.9, marginBottom: '2rem' }}>
          Curated recommendations and how-to guides for top DeFi and NFT projects
        </p>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <button 
            onClick={() => setFilter('all')}
            className={`btn ${filter === 'all' ? '' : 'btn-secondary'}`}
          >
            All Guides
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
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <button 
            onClick={() => setFilter('low-risk')}
            className={`btn ${filter === 'low-risk' ? '' : 'btn-secondary'}`}
          >
            Low Risk
          </button>
          <button 
            onClick={() => setFilter('medium-risk')}
            className={`btn ${filter === 'medium-risk' ? '' : 'btn-secondary'}`}
          >
            Medium Risk
          </button>
          <button 
            onClick={() => setFilter('high-risk')}
            className={`btn ${filter === 'high-risk' ? '' : 'btn-secondary'}`}
          >
            High Risk
          </button>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          {categories.map(category => (
            <button 
              key={category}
              onClick={() => setFilter(category.toLowerCase())}
              className={`btn ${filter === category.toLowerCase() ? '' : 'btn-secondary'}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="content-grid">
        {filteredGuides.map(guide => (
          <div 
            key={guide.id} 
            className="content-card"
            style={{ cursor: 'pointer' }}
            onClick={() => handleGuideClick(guide)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <h3>{guide.title}</h3>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                {guide.isPremium && <Lock size={16} color="#f59e0b" />}
                <TrendingUp size={16} color="#4f46e5" />
              </div>
            </div>
            
            <div style={{ marginBottom: '1rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <span 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.25rem',
                  color: getRiskColor(guide.riskLevel),
                  fontWeight: 'bold',
                  fontSize: '0.9rem'
                }}
              >
                <Shield size={14} /> {guide.riskLevel} Risk
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.9rem' }}>
                <DollarSign size={14} /> {guide.expectedReturn}
              </span>
              <span style={{ 
                background: guide.category === 'DeFi' ? '#3b82f6' : 
                          guide.category === 'NFTs' ? '#8b5cf6' : 
                          guide.category === 'Staking' ? '#10b981' : '#f59e0b',
                padding: '0.25rem 0.5rem',
                borderRadius: '4px',
                fontSize: '0.8rem'
              }}>
                {guide.category}
              </span>
            </div>
            
            <p>{guide.description}</p>
            
            {guide.isPremium && (
              <div style={{ marginTop: '1rem' }}>
                <span className="premium-badge">Premium</span>
              </div>
            )}

            {['high', 'very high'].includes(guide.riskLevel.toLowerCase()) && (
              <div style={{ 
                marginTop: '1rem', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '0.5rem',
                color: '#ef4444',
                fontSize: '0.9rem'
              }}>
                <AlertTriangle size={14} />
                <span>High Risk Investment</span>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredGuides.length === 0 && (
        <div style={{ textAlign: 'center', color: 'white', padding: '3rem 0' }}>
          <TrendingUp size={64} style={{ opacity: 0.5, marginBottom: '1rem' }} />
          <h3 style={{ marginBottom: '0.5rem' }}>No guides found</h3>
          <p style={{ opacity: 0.7 }}>Try adjusting your filters to see more content</p>
        </div>
      )}

      {selectedGuide && (
        <GuideModal 
          guide={selectedGuide}
          content={guideContent}
          loading={loading}
          onClose={() => setSelectedGuide(null)}
        />
      )}
    </div>
  );
}

export default Guides;