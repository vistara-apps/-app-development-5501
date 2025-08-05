import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { BookOpen, Shield, TrendingUp, Users, Star, Lock } from 'lucide-react';
import Home from './components/Home';
import Lessons from './components/Lessons';
import Guides from './components/Guides';
import Tutorials from './components/Tutorials';
import Subscription from './components/Subscription';
import { UserProvider } from './context/UserContext';

function Header() {
  const location = useLocation();
  
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            DeFi Maestro
          </Link>
          <nav className="nav">
            <Link 
              to="/" 
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              Home
            </Link>
            <Link 
              to="/lessons" 
              className={`nav-link ${location.pathname === '/lessons' ? 'active' : ''}`}
            >
              Lessons
            </Link>
            <Link 
              to="/guides" 
              className={`nav-link ${location.pathname === '/guides' ? 'active' : ''}`}
            >
              Guides
            </Link>
            <Link 
              to="/tutorials" 
              className={`nav-link ${location.pathname === '/tutorials' ? 'active' : ''}`}
            >
              Tutorials
            </Link>
            <Link 
              to="/subscription" 
              className={`nav-link ${location.pathname === '/subscription' ? 'active' : ''}`}
            >
              Subscription
            </Link>
            <ConnectButton />
          </nav>
        </div>
      </div>
    </header>
  );
}

function App() {
  return (
    <UserProvider>
      <Router>
        <div className="App">
          <Header />
          <main className="main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/lessons" element={<Lessons />} />
              <Route path="/guides" element={<Guides />} />
              <Route path="/tutorials" element={<Tutorials />} />
              <Route path="/subscription" element={<Subscription />} />
            </Routes>
          </main>
        </div>
      </Router>
    </UserProvider>
  );
}

export default App;