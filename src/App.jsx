import { useState } from 'react';
import {
  Building2,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Users,
  Bell,
  Wrench,
  CalendarDays,
  Home
} from 'lucide-react';
import './App.css';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    alert(`Logging in as ${email}`);
  };

  return (
    <div className="page-wrapper">
      {/* Left: Glassmorphism Login Card */}
      <div className="glass-card">
        <div className="brand-logo">
          <Building2 size={46} strokeWidth={2.2} />
        </div>

        <h1 className="brand-title">
          Smart Society <span>Connect</span>
        </h1>
        <p className="brand-subtitle">Welcome to your smarter society</p>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <Mail className="input-icon" size={18} />
            <input
              type="email"
              className="glass-input"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <Lock className="input-icon" size={18} />
            <input
              type={showPassword ? 'text' : 'password'}
              className="glass-input"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <button type="submit" className="btn-login">
            Login
            <ArrowRight className="btn-login-arrow" size={18} />
          </button>

          <button
            type="button"
            className="btn-signup"
            onClick={() => alert('Navigate to Sign Up')}
          >
            Sign Up
          </button>

          <div className="divider">or</div>

          <button
            type="button"
            className="btn-google"
            onClick={() => alert('Continue with Google')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
              />
              <path
                fill="#34A853"
                d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 0 0 0 10.76l3.98-3.09z"
              />
              <path
                fill="#EA4335"
                d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
              />
            </svg>
            Continue with Google
          </button>
        </form>
      </div>

      {/* Right: Floating Glass Feature Tiles */}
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
