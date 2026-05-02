import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { BLOOD_TYPES } from '../../utils/constants';

const ROLE_OPTIONS = [
  { value: 'donor', label: 'Donor', icon: '🩸' },
  { value: 'hospital', label: 'Hospital', icon: '🏥' },
  { value: 'bloodbank', label: 'Blood Bank', icon: '🏦' },
];

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', verificationKey: '', role: 'donor', bloodType: 'O+' });
  const [error, setError] = useState('');

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const user = await register(form);
      navigate(`/dashboard/${user.role}`, { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: 'var(--color-bg-root)' }}>
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2" style={{ background: 'radial-gradient(circle, rgba(220,38,38,0.08), transparent 70%)' }} />
        <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-3/5" style={{ background: 'radial-gradient(circle, rgba(67,97,238,0.07), transparent 70%)' }} />
      </div>

      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(220,38,38,0.09)', border: '1px solid rgba(220,38,38,0.27)' }}>
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" fill="#DC2626" />
              </svg>
            </div>
            <div className="text-xl font-extrabold tracking-tight" style={{ color: 'var(--color-text-primary)' }}>LifeFlow</div>
          </div>
          <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>Create your account</p>
        </div>

        <form onSubmit={handleSubmit} className="card" style={{ padding: '28px' }}>
          {error && (
            <div className="mb-4 p-3 rounded-lg text-sm font-medium" style={{ background: 'rgba(220,38,38,0.1)', border: '1px solid rgba(220,38,38,0.2)', color: 'var(--color-primary)' }}>
              {error}
            </div>
          )}

          <div className="form-group mb-4">
            <label className="label">Full Name</label>
            <input type="text" value={form.name} onChange={update('name')} placeholder="Your name" className="input" required />
          </div>

          <div className="form-group mb-4">
            <label className="label">Email</label>
            <input type="email" value={form.email} onChange={update('email')} placeholder="you@example.com" className="input" required />
          </div>

          <div className="form-group mb-4">
            <label className="label">Password</label>
            <input type="password" value={form.password} onChange={update('password')} placeholder="••••••••" className="input" required />
          </div>

          <div className="form-group mb-4">
            <label className="label">Verification Key</label>
            <input type="text" value={form.verificationKey} onChange={update('verificationKey')} placeholder="Provided by admin/system" className="input" required />
          </div>

          {/* Role */}
          <div className="form-group mb-4">
            <label className="label">I am a</label>
            <div className="flex gap-2">
              {ROLE_OPTIONS.map((r) => (
                <button
                  key={r.value}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, role: r.value }))}
                  className="flex-1 p-2.5 rounded-xl text-center transition-all duration-200 cursor-pointer"
                  style={{
                    background: form.role === r.value ? 'rgba(220,38,38,0.1)' : 'var(--color-bg-surface)',
                    border: `1px solid ${form.role === r.value ? 'rgba(220,38,38,0.4)' : 'var(--color-border-subtle)'}`,
                  }}
                >
                  <div className="text-sm">{r.icon}</div>
                  <div className="text-[10px] font-bold" style={{ color: form.role === r.value ? 'var(--color-primary)' : 'var(--color-text-muted)' }}>{r.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Blood type — only for donors */}
          {form.role === 'donor' && (
            <div className="form-group mb-4">
              <label className="label">Blood Type</label>
              <select value={form.bloodType} onChange={update('bloodType')} className="input">
                {BLOOD_TYPES.map((b) => <option key={b}>{b}</option>)}
              </select>
            </div>
          )}

          <button type="submit" className="btn btn-red w-full py-3 text-sm">
            Create Account →
          </button>

          <p className="text-center mt-4 text-sm" style={{ color: 'var(--color-text-muted)' }}>
            Already have an account?{' '}
            <Link to="/login" className="font-semibold" style={{ color: 'var(--color-primary)' }}>Sign In</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
