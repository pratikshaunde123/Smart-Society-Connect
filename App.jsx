
import { useState } from 'react';
import {
  Building2,
  ShieldCheck,
  Users,
  Bell,
  Wrench,
  CalendarDays,
  Home
} from 'lucide-react';

import { AuthPanel } from './features/auth/AuthPanel';
import './App.css';  

function App() {
  const [user, setUser] = useState(null);

  const handleAuthSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="page-wrapper">

      {/* Left: Authentication */}
      <div className="glass-card">
        <div className="brand-logo">
          <Building2 size={46} strokeWidth={2.2} />
        </div>

        <h1 className="brand-title">
          Smart Society <span>Connect</span>
        </h1>

        <p className="brand-subtitle">
          Welcome to your smarter society
        </p>

        <AuthPanel
          user={user}
          onAuthSuccess={handleAuthSuccess}
          onLogout={handleLogout}
        />
      </div>

      {/* Right: Feature Tiles */}
      <div className="visual-panel">
        <div className="feature-orbit">

          <div className="glass-tile">
            <ShieldCheck size={32} />
            <span>Security</span>
          </div>

          <div className="glass-tile">
            <Users size={32} />
            <span>Residents</span>
          </div>

          <div className="glass-tile">
            <Bell size={32} />
            <span>Notices</span>
          </div>

          <div className="glass-tile">
            <Wrench size={32} />
            <span>Complaints</span>
          </div>

          <div className="glass-tile">
            <CalendarDays size={32} />
            <span>Meetings</span>
          </div>

          <div className="glass-tile">
            <Home size={32} />
            <span>Billing</span>
          </div>

        </div>
      </div>

    </div>
  );
}

export default App;
