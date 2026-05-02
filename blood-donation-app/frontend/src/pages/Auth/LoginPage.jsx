import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ROLE_OPTIONS = [
  { value: 'donor', label: 'Donor', icon: '🩸', desc: 'Donate blood & save lives' },
  { value: 'hospital', label: 'Hospital', icon: '🏥', desc: 'Request blood for patients' },
  { value: 'bloodbank', label: 'Blood Bank', icon: '🏦', desc: 'Manage blood inventory' },
  { value: 'admin', label: 'Admin', icon: '⚙️', desc: 'System administration' },
];

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('donor');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const user = await login({ email, password, role });
      navigate(`/dashboard/${user.role}`, { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: 'var(--color-bg-root)' }}>
      {/* Background gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2" style={{ background: 'radial-gradient(circle, rgba(220,38,38,0.08), transparent 70%)' }} />
        <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-3/5" style={{ background: 'radial-gradient(circle, rgba(67,97,238,0.07), transparent 70%)' }} />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(220,38,38,0.09)', border: '1px solid rgba(220,38,38,0.27)' }}>
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" fill="#DC2626" />
              </svg>
            </div>
            <div>
              <div className="text-xl font-extrabold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>LifeFlow</div>
            </div>
          </div>
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>Sign in to your account</p>
        </div>

        {/* Form Card */}
        <form onSubmit={handleSubmit} className="card" style={{ padding: '28px' }}>
          {error && (
            <div className="mb-4 p-3 rounded-lg text-sm font-medium" style={{ background: 'rgba(220,38,38,0.1)', border: '1px solid rgba(220,38,38,0.2)', color: 'var(--color-primary)' }}>
              {error}
            </div>
          )}

          <div className="form-group mb-4">
            <label className="label">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="input"
              required
            />
          </div>

          <div className="form-group mb-4">
            <label className="label">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="input"
              required
            />
          </div>

          {/* Role Selector */}
          <div className="form-group mb-6">
            <label className="label">Sign in as</label>
            <div className="grid grid-cols-2 gap-2">
              {ROLE_OPTIONS.map((r) => (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => setRole(r.value)}
                  className="p-3 rounded-xl text-left transition-all duration-200 cursor-pointer"
                  style={{
                    background: role === r.value ? 'rgba(220,38,38,0.1)' : 'var(--color-bg-surface)',
                    border: `1px solid ${role === r.value ? 'rgba(220,38,38,0.4)' : 'var(--color-border-subtle)'}`,
                  }}
                >
                  <div className="text-lg mb-0.5">{r.icon}</div>
                  <div className="text-xs font-bold" style={{ color: role === r.value ? 'var(--color-primary)' : 'var(--color-text-primary)' }}>{r.label}</div>
                  <div className="text-[10px]" style={{ color: 'var(--color-text-dim)' }}>{r.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn btn-red w-full py-3 text-sm">
            Sign In →
          </button>

          <p className="text-center mt-4 text-sm" style={{ color: 'var(--color-text-muted)' }}>
            Don't have an account?{' '}
            <Link to="/register" className="font-semibold" style={{ color: 'var(--color-primary)' }}>Register</Link>
          </p>
        </form>

      </div>
    </div>
  );
}
