import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { executionService } from '../../services/api';
import { toDisplayBloodGroup } from '../../utils/bloodGroups';

export default function DonorDashboard() {
  const { user } = useAuth();
  const [available, setAvailable] = useState(true);
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchAttempts = useCallback(async () => {
    setLoading(true);
    try {
      const response = await executionService.getDonorActiveAttempts();
      setAttempts(Array.isArray(response.data) ? response.data : []);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to load donor requests');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAttempts();
    const interval = setInterval(fetchAttempts, 7000);
    return () => clearInterval(interval);
  }, [fetchAttempts]);

  const respond = async (attemptId, status) => {
    setError('');
    setMessage('');

    try {
      await executionService.updateAttemptStatus(attemptId, status);
      setMessage(status === 'ACCEPTED' ? 'Request accepted.' : 'Request rejected.');
      await fetchAttempts();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Could not update request');
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="card flex items-center gap-5">
        <div className="w-16 h-16 rounded-full flex items-center justify-center text-3xl" style={{ background: 'linear-gradient(135deg, rgba(220,38,38,0.15), rgba(67,97,238,0.15))', border: '2px solid var(--color-border-light)' }}>
          🩸
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-extrabold mb-0.5">{user?.name || 'Donor'}</h2>
          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{user?.email} · {user?.district || 'Karnataka'}</p>
        </div>
        <button
          type="button"
          onClick={() => setAvailable(!available)}
          className="px-4 py-2.5 rounded-xl font-bold text-xs transition-all duration-200 cursor-pointer"
          style={{
            background: available ? 'rgba(16,185,129,0.1)' : 'rgba(255,45,85,0.1)',
            border: `1px solid ${available ? 'rgba(16,185,129,0.3)' : 'rgba(255,45,85,0.3)'}`,
            color: available ? 'var(--color-accent-green)' : 'var(--color-accent-critical)',
          }}
        >
          {available ? 'Available' : 'Unavailable'}
        </button>
      </div>

      {(error || message || attempts.length > 0) && (
        <div
          className="p-3 rounded-xl text-sm font-semibold"
          style={{
            background: error ? 'rgba(220,38,38,0.1)' : 'rgba(16,185,129,0.1)',
            border: `1px solid ${error ? 'rgba(220,38,38,0.22)' : 'rgba(16,185,129,0.22)'}`,
            color: error ? 'var(--color-primary)' : 'var(--color-accent-green)',
          }}
        >
          {error || message || 'You have a new blood request'}
        </div>
      )}

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Active Requests', value: attempts.length, color: 'var(--color-primary)' },
          { label: 'District', value: user?.district || 'Karnataka', color: 'var(--color-accent-blue)' },
          { label: 'Status', value: available ? 'Ready' : 'Paused', color: available ? 'var(--color-accent-green)' : 'var(--color-accent-critical)' },
        ].map((item) => (
          <div key={item.label} className="card">
            <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{item.label}</div>
            <div className="text-lg font-extrabold" style={{ color: item.color }}>{item.value}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <div className="font-bold text-sm">Incoming Blood Requests</div>
          <button type="button" onClick={fetchAttempts} className="text-xs text-blue-500 cursor-pointer">Refresh</button>
        </div>

        {loading ? (
          <div className="text-center py-8 text-sm" style={{ color: 'var(--color-text-dim)' }}>Checking for requests...</div>
        ) : attempts.length === 0 ? (
          <div className="text-center py-8 text-sm" style={{ color: 'var(--color-text-dim)' }}>No requests at this time</div>
        ) : (
          <div className="flex flex-col gap-2 max-h-[420px] overflow-y-auto pr-1">
            {attempts.map((attempt) => (
              <div key={attempt.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl gap-3" style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border-subtle)' }}>
                <div>
                  <div className="font-bold text-sm">{attempt.request?.hospital?.name || 'Hospital request'}</div>
                  <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    {toDisplayBloodGroup(attempt.request?.bloodGroup)} · {attempt.request?.unitsRequired} units · Attempt #{attempt.attemptNumber}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => respond(attempt.id, 'REJECTED')} className="btn btn-outline text-xs py-1.5 px-3">Reject</button>
                  <button type="button" onClick={() => respond(attempt.id, 'ACCEPTED')} className="btn btn-red text-xs py-1.5 px-3">Accept</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
