import React, { useState } from 'react';
import { Check, Star, Lock, Unlock, CreditCard } from 'lucide-react';
import { useUser } from '../context/UserContext';
import { usePaymentContext } from '../hooks/usePaymentContext';

function Subscription() {
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);
  const { user, updateUser, isPremium } = useUser();
  const { createSession } = usePaymentContext();

  const handleSubscribe = async () => {
    try {
      setLoading(true);
      await createSession("$9.99");
      setPaid(true);
      updateUser({ subscriptionTier: 'premium' });
      alert('Successfully upgraded to Premium!');
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again or ensure your wallet is connected.');
    } finally {
      setLoading(false);
    }
  };

  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: [
        'Basic crypto lessons',
        'Wallet setup guide',
        'Community access',
        'Limited project guides',
        '3 tutorials per month'
      ],
      limitations: [
        'No advanced DeFi guides',
        'No premium tutorials',
        'Limited support'
      ],
      current: !isPremium()
    },
    {
      name: 'Premium',
      price: '$9.99',
      period: 'month',
      features: [
        'All crypto lessons',
        'Advanced DeFi protocols',
        'Unlimited project guides',
        'Risk assessment tools',
        'All interactive tutorials',
        'Priority support',
        'Exclusive content',
        'Real-time market data'
      ],
      limitations: [],
      featured: true,
      current: isPremium()
    }
  ];

  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '3rem', color: 'white' }}>
        <h1 style={{ marginBottom: '1rem' }}>Choose Your Plan</h1>
        <p style={{ opacity: 0.9, fontSize: '1.1rem' }}>
          Unlock the full potential of DeFi learning
        </p>
      </div>

      <div className="subscription-plans">
        {plans.map((plan, index) => (
          <div key={index} className={`plan-card ${plan.featured ? 'featured' : ''}`}>
            {plan.featured && (
              <div style={{
                position: 'absolute',
                top: '-10px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: '#4f46e5',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                fontSize: '0.8rem',
                fontWeight: 'bold'
              }}>
                Most Popular
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <h3>{plan.name}</h3>
              {plan.current && (
                <span style={{ 
                  background: '#10b981', 
                  color: 'white', 
                  padding: '0.25rem 0.5rem', 
                  borderRadius: '12px', 
                  fontSize: '0.7rem',
                  fontWeight: 'bold'
                }}>
                  Current
                </span>
              )}
            </div>

            <div className="price">{plan.price}</div>
            <div className="price-period">per {plan.period}</div>

            <ul className="features-list">
              {plan.features.map((feature, featureIndex) => (
                <li key={featureIndex} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Check size={16} color="#10b981" />
                  <span>{feature}</span>
                </li>
              ))}
              {plan.limitations.map((limitation, limitationIndex) => (
                <li key={`limitation-${limitationIndex}`} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  opacity: 0.6
                }}>
                  <Lock size={16} color="#ef4444" />
                  <span style={{ textDecoration: 'line-through' }}>{limitation}</span>
                </li>
              ))}
            </ul>

            {plan.current ? (
              <button 
                className="btn" 
                style={{ width: '100%', opacity: 0.7 }}
                disabled
              >
                Current Plan
              </button>
            ) : plan.name === 'Premium' ? (
              <button 
                onClick={handleSubscribe}
                disabled={loading}
                className="btn"
                style={{ 
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem'
                }}
              >
                {loading ? (
                  <>
                    <div style={{ 
                      width: '16px', 
                      height: '16px', 
                      border: '2px solid rgba(255,255,255,0.3)', 
                      borderTop: '2px solid white', 
                      borderRadius: '50%', 
                      animation: 'spin 1s linear infinite'
                    }}></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard size={16} />
                    Upgrade Now
                  </>
                )}
              </button>
            ) : (
              <div style={{ 
                textAlign: 'center', 
                padding: '1rem', 
                opacity: 0.7,
                fontSize: '0.9rem'
              }}>
                You're already on this plan
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={{ 
        marginTop: '3rem', 
        padding: '2rem',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '16px',
        color: 'white'
      }}>
        <h3 style={{ marginBottom: '1rem', textAlign: 'center' }}>
          Why Upgrade to Premium?
        </h3>
        <div style={{ display: 'grid', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Unlock size={20} color="#10b981" />
            <span>Access to advanced DeFi strategies and yield farming techniques</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Star size={20} color="#f59e0b" />
            <span>Premium-only content updated weekly with latest market trends</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Check size={20} color="#3b82f6" />
            <span>Risk assessment tools to help you make informed decisions</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CreditCard size={20} color="#8b5cf6" />
            <span>Secure payment processing with Web3 wallet integration</span>
          </div>
        </div>
      </div>

      <div style={{ 
        textAlign: 'center', 
        marginTop: '2rem', 
        color: 'white',
        opacity: 0.8,
        fontSize: '0.9rem'
      }}>
        <p>
          All payments are processed securely through your connected Web3 wallet. 
          Cancel anytime. No long-term commitments.
        </p>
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

export default Subscription;