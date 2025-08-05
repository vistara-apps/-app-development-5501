import React from 'react';
import { X, TrendingUp, Shield, DollarSign, AlertTriangle, ExternalLink } from 'lucide-react';
import { getRiskColor } from '../data/content';

function GuideModal({ guide, content, loading, onClose }) {
  return (
    <div className="modal">
      <div className="modal-content">
        <div className="modal-header">
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <TrendingUp size={24} />
            {guide.title}
          </h2>
          <button onClick={onClose} className="close-btn">
            <X size={24} />
          </button>
        </div>

        <div style={{ marginBottom: '1rem', display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <span 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.25rem',
              color: getRiskColor(guide.riskLevel),
              fontWeight: 'bold'
            }}
          >
            <Shield size={16} /> Risk: {guide.riskLevel}
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <DollarSign size={16} /> {guide.expectedReturn}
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

        {['high', 'very high'].includes(guide.riskLevel.toLowerCase()) && (
          <div style={{ 
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            borderRadius: '8px',
            padding: '1rem',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <AlertTriangle size={20} color="#ef4444" />
            <div>
              <strong style={{ color: '#ef4444' }}>High Risk Warning</strong>
              <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.9rem' }}>
                This investment carries significant risk. Only invest what you can afford to lose.
              </p>
            </div>
          </div>
        )}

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
            <p>Loading guide content...</p>
          </div>
        ) : (
          <>
            <div className="lesson-content">
              <p style={{ marginBottom: '1rem', fontSize: '1.1rem', fontWeight: 'bold' }}>
                {guide.description}
              </p>
              <div style={{ whiteSpace: 'pre-line', lineHeight: '1.7' }}>
                {content}
              </div>
            </div>

            <div style={{ 
              borderTop: '1px solid rgba(255,255,255,0.2)', 
              paddingTop: '1rem',
              textAlign: 'center'
            }}>
              <p style={{ fontSize: '0.9rem', opacity: 0.8, marginBottom: '1rem' }}>
                Always do your own research (DYOR) before investing in any project
              </p>
              <button className="btn" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 auto' }}>
                <ExternalLink size={16} />
                Visit Project Website
              </button>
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

export default GuideModal;