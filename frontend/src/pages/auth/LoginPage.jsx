import { Eye, EyeOff, ArrowRight, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { USE_MOCK_API } from '../../config/api.js';

import logo from './society-logo.svg';
import './Login.css';

export default function LoginPage() {
  const { login, loading } = useAuth();
  const { push } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  // 1. User ne form madhe bharleli mahiti ithe thevto.
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(true);
  const [error, setError] = useState('');

  // 2. Sign in var click kelyavar AuthContext madhla login call hoto.
  async function handleLogin(event) {
    event.preventDefault();
    setError('');

    try {
      await login({ username, password });
      push('Welcome back. Login successful.');

      // Adhichya page var ja. Te nasel tar dashboard ughad.
      const previousPage = location.state?.from?.pathname;
      navigate(previousPage || '/app/dashboard', { replace: true });
    } catch (error) {
      const message = error.response?.data?.message || error.message;
      setError(message || 'Unable to sign in.');
    }
  }

  function fillDemoAccount(email, demoPassword) {
    setUsername(email);
    setPassword(demoPassword);
  }

  // 3. Screen var disnara login form.
  return (
    <main className="society-login">
      <section className="glass-login">
        <img className="society-mark" src={logo} alt="" />
        <h1>Smart Society<span>Connect</span></h1>
        <p>Welcome to your smarter society</p>

        <form onSubmit={handleLogin}>
          <div className="glass-field">
            <Mail aria-hidden="true" />
            <input
              id="username"
              autoComplete="username"
              aria-label="Email or mobile number"
              placeholder="Email or mobile number"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
            />
          </div>

          <div className="glass-field">
            <LockKeyhole aria-hidden="true" />
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              aria-label="Password"
              placeholder="Password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={8}
              required
            />
            <button
              type="button"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          </div>

          <div className="login-options">
            {/* Ha checkbox fakt UI badalto. Session AuthContext sambhalto. */}
            <label>
              <input
                type="checkbox"
                checked={rememberDevice}
                onChange={(event) => setRememberDevice(event.target.checked)}
              />
              Remember this device
            </label>
            <Link to="/forgot-password">Forgot password?</Link>
          </div>

          {error && <p role="alert">{error}</p>}

          <button type="submit" className="glass-action primary-login" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
            <ArrowRight />
          </button>
          <Link className="glass-action" to="/register">
            Create an account
          </Link>
        </form>

        {USE_MOCK_API && <DemoAccounts selectDemo={fillDemoAccount} />}
      </section>
    </main>
  );
}

// 4. He accounts fakt mock mode madhe distat.
const demos = [
  ['Admin', 'admin@society.com', 'Admin@123'],
  ['Resident', 'resident@society.com', 'Resident@123'],
  ['Security', 'security@society.com', 'Security@123'],
  ['Accountant', 'accountant@society.com', 'Accountant@123'],
  ['Committee', 'committee@society.com', 'Committee@123'],
];

function DemoAccounts({ selectDemo }) {
  return (
    <div className="mt-7 rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
      <div className="flex items-center gap-2 text-blue-800">
        <ShieldCheck className="h-4 w-4" />
        <p className="text-xs font-extrabold uppercase tracking-wider">Demo accounts</p>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {demos.map(([label, email, password]) => (
          <button
            key={email}
            type="button"
            onClick={() => selectDemo(email, password)}
            className="rounded-xl border border-blue-100 bg-white px-3 py-2 text-left transition hover:border-blue-300 hover:shadow-sm"
          >
            <span className="block text-xs font-bold text-slate-800">{label}</span>
            <span className="block truncate text-[10px] text-slate-400">Use account</span>
          </button>
        ))}
      </div>
    </div>
  );
}
