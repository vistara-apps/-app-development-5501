import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Shield, TrendingUp, Users, Star, ArrowRight } from 'lucide-react';

function Home() {
  return (
    <div className="container">
      <section className="hero">
        <h1>DeFi Maestro</h1>
        <p>Your personal guide to the world of crypto and DeFi</p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/lessons" className="btn">
            Start Learning
          </Link>
          <Link to="/subscription" className="btn btn-secondary">
            View Plans
          </Link>
        </div>
      </section>

      <section className="features-grid">
        <div className="feature-card">
          <BookOpen size={48} style={{ marginBottom: '1rem' }} />
          <h3>Crypto 101 Lessons</h3>
          <p>
            Bite-sized educational content covering the fundamentals of cryptocurrency, 
            blockchain, wallets, and trading. Perfect for beginners looking to understand 
            the crypto space.
          </p>
        </div>

        <div className="feature-card">
          <Shield size={48} style={{ marginBottom: '1rem' }} />
          <h3>Wallet Setup Guide</h3>
          <p>
            Step-by-step guide to setting up a secure crypto wallet, including 
            recommended wallets and security best practices to keep your assets safe.
          </p>
        </div>

        <div className="feature-card">
          <TrendingUp size={48} style={{ marginBottom: '1rem' }} />
          <h3>Degen Project Guides</h3>
          <p>
            Curated recommendations and how-to guides for top DeFi and NFT projects, 
            including risk assessments and participation instructions.
          </p>
        </div>

        <div className="feature-card">
          <Users size={48} style={{ marginBottom: '1rem' }} />
          <h3>Interactive Tutorials</h3>
          <p>
            Step-by-step instructions for participating in DeFi, NFT minting, 
            and other degen activities, with interactive walkthroughs.
          </p>
        </div>
      </section>

      <section style={{ textAlign: 'center', padding: '3rem 0', color: 'white' }}>
        <h2 style={{ marginBottom: '1rem', fontSize: '2rem' }}>
          Why Choose DeFi Maestro?
        </h2>
        <div className="features-grid" style={{ marginTop: '2rem' }}>
          <div className="feature-card">
            <Star size={32} style={{ marginBottom: '0.5rem', color: '#f59e0b' }} />
            <h4>Expert Curated Content</h4>
            <p>All content is carefully curated by crypto experts and updated regularly</p>
          </div>
          <div className="feature-card">
            <Shield size={32} style={{ marginBottom: '0.5rem', color: '#10b981' }} />
            <h4>Safety First</h4>
            <p>We prioritize security and teach you how to protect your investments</p>
          </div>
          <div className="feature-card">
            <BookOpen size={32} style={{ marginBottom: '0.5rem', color: '#3b82f6' }} />
            <h4>Learn by Doing</h4>
            <p>Interactive tutorials let you practice with real protocols safely</p>
          </div>
        </div>
      </section>

      <section style={{ textAlign: 'center', padding: '2rem 0', color: 'white' }}>
        <h2 style={{ marginBottom: '1rem' }}>Ready to Start Your DeFi Journey?</h2>
        <p style={{ marginBottom: '2rem', opacity: 0.9 }}>
          Join thousands of users who have mastered crypto with DeFi Maestro
        </p>
        <Link to="/lessons" className="btn" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
          Start Learning Now <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
        </Link>
      </section>
    </div>
  );
}

export default Home;