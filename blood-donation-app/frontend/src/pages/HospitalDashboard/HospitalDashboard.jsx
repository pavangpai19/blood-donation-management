import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLocation } from '../../context/LocationContext';
import { BLOOD_TYPES } from '../../utils/constants';
import { toApiBloodGroup, toDisplayBloodGroup } from '../../utils/bloodGroups';
import { executionService, matchingService, requestService } from '../../services/api';

const ACTIVE_STATUSES = ['PENDING', 'CONTACTED', 'ACCEPTED'];
const STATUS_LABELS = {
  CREATED: 'Created',
  CONTACTING: 'Contacting',
  CONTACTED: 'Contacted',
  PENDING: 'Pending',
  ACCEPTED: 'Accepted',
  REJECTED: 'Rejected',
  NO_RESPONSE: 'No response',
  IN_PROGRESS: 'In progress',
  COMPLETED: 'Completed',
  FAILED: 'Failed',
};

function statusColor(status) {
  if (status === 'COMPLETED' || status === 'ACCEPTED' || status === 'IN_PROGRESS') return 'var(--color-accent-green)';
  if (status === 'REJECTED' || status === 'NO_RESPONSE' || status === 'FAILED') return 'var(--color-accent-critical)';
  if (status === 'CONTACTED' || status === 'CONTACTING') return 'var(--color-accent-blue)';
  return 'var(--color-accent-amber)';
}

export default function HospitalDashboard() {
  const { user } = useAuth();
  const { donors, bloodBanks, location } = useLocation();
  const [form, setForm] = useState({ blood: 'A+', units: 1, urgency: 'high', reason: '' });
  const [requests, setRequests] = useState([]);
  const [activeAttempt, setActiveAttempt] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: typeof e === 'string' ? e : e.target.value }));

  const loadRequests = async () => {
    const response = await requestService.getAll();
    setRequests(Array.isArray(response.data) ? response.data : []);
  };

  useEffect(() => {
    loadRequests().catch((err) => {
      setError(err.response?.data?.message || err.message || 'Failed to load requests');
    });
  }, []);

  const refreshAttempt = async (requestId) => {
    const response = await executionService.getAttemptsByRequest(requestId);
    const attempts = Array.isArray(response.data) ? response.data : [];
    const nextActive = attempts.find((attempt) => ACTIVE_STATUSES.includes(attempt.status));
    setActiveAttempt(nextActive || attempts[attempts.length - 1] || null);
    await loadRequests();
  };

  const submitRequest = async () => {
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const bloodGroup = toApiBloodGroup(form.blood);
      const unitsRequired = Number(form.units);
      const requestResponse = await requestService.create({
        bloodGroup,
        unitsRequired,
        district: location.district,
        state: location.state,
      });
      const request = requestResponse.data;

      const matchResponse = await matchingService.findBlood({
        requestId: request.id,
        bloodGroup,
        unitsRequired,
        latitude: location.latitude,
        longitude: location.longitude,
      });
      const match = matchResponse.data;

      if (match.attempt) {
        setActiveAttempt(match.attempt);
        setMessage(match.source === 'bloodbank'
          ? 'Request created and assigned to the nearest blood bank.'
          : 'Request created and first donor contact attempt started.');
      } else {
        setActiveAttempt(null);
        setMessage('Request created and matched with available blood bank inventory.');
      }

      await loadRequests();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to create request');
    } finally {
      setLoading(false);
    }
  };

  const updateAttempt = async (status) => {
    if (!activeAttempt) return;
    setError('');
    setMessage('');
    setActionLoading(true);

    try {
      await executionService.updateAttemptStatus(activeAttempt.id, status);
      await refreshAttempt(activeAttempt.requestId);
      setMessage(`Attempt marked ${STATUS_LABELS[status] || status}.`);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to update attempt');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="card flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl" style={{ background: 'rgba(67,97,238,0.12)', border: '1px solid rgba(67,97,238,0.25)' }}>🏥</div>
        <div>
          <h2 className="text-lg font-extrabold">{user?.name || 'Hospital'}</h2>
          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{location.district}, {location.state}</p>
        </div>
      </div>

      {(error || message) && (
        <div
          className="p-3 rounded-xl text-sm font-semibold"
          style={{
            background: error ? 'rgba(220,38,38,0.1)' : 'rgba(16,185,129,0.1)',
            border: `1px solid ${error ? 'rgba(220,38,38,0.22)' : 'rgba(16,185,129,0.22)'}`,
            color: error ? 'var(--color-primary)' : 'var(--color-accent-green)',
          }}
        >
          {error || message}
        </div>
      )}

      <div className="grid grid-cols-[1fr_320px] gap-5 items-start">
        <div className="flex flex-col gap-5">
          <div className="card">
            <div className="font-bold text-sm mb-4">Create Blood Request</div>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div className="form-group">
                <label className="label">Blood Type</label>
                <select value={form.blood} onChange={update('blood')} className="input">
                  {BLOOD_TYPES.map((bloodType) => <option key={bloodType}>{bloodType}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="label">Units</label>
                <input type="number" value={form.units} onChange={update('units')} className="input" min="1" />
              </div>
            </div>
            <div className="form-group mb-3">
              <label className="label">Urgency</label>
              <div className="flex gap-2">
                {['critical', 'high', 'medium', 'low'].map((urgency) => (
                  <button
                    key={urgency}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, urgency }))}
                    className="flex-1 py-2 rounded-lg text-xs font-bold capitalize cursor-pointer transition-all duration-200"
                    style={{
                      background: form.urgency === urgency ? 'rgba(220,38,38,0.1)' : 'var(--color-bg-surface)',
                      border: `1px solid ${form.urgency === urgency ? 'rgba(220,38,38,0.35)' : 'var(--color-border-subtle)'}`,
                      color: form.urgency === urgency ? 'var(--color-primary)' : 'var(--color-text-dim)',
                    }}
                  >{urgency}</button>
                ))}
              </div>
            </div>
            <div className="form-group mb-4">
              <label className="label">Reason</label>
              <textarea value={form.reason} onChange={update('reason')} placeholder="E.g., emergency surgery" className="input" style={{ minHeight: 60, resize: 'vertical' }} />
            </div>
            <button type="button" onClick={submitRequest} disabled={loading} className="btn btn-red w-full">
              {loading ? 'Creating request...' : 'Submit Request ->'}
            </button>
          </div>

          {activeAttempt && (
            <div className="card">
              <div className="flex items-center justify-between mb-3">
                <div className="font-bold text-sm">Active Contact Attempt</div>
                <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold" style={{ background: 'var(--color-bg-surface)', color: statusColor(activeAttempt.status) }}>
                  {STATUS_LABELS[activeAttempt.status] || activeAttempt.status}
                </span>
              </div>
              <div className="text-xs mb-3" style={{ color: 'var(--color-text-muted)' }}>
                Attempt #{activeAttempt.attemptNumber} for request {activeAttempt.requestId.slice(0, 8)}
              </div>
              {!activeAttempt.donorId ? (
                <div className="text-xs py-2" style={{ color: 'var(--color-text-muted)' }}>Waiting for blood bank stock confirmation.</div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" disabled={actionLoading || activeAttempt.status !== 'PENDING'} onClick={() => updateAttempt('CONTACTED')} className="btn btn-outline text-xs py-2">Mark Contacted</button>
                  <button type="button" disabled={actionLoading || activeAttempt.status === 'ACCEPTED'} onClick={() => updateAttempt('ACCEPTED')} className="btn btn-green text-xs py-2">Accept Donor</button>
                  <button type="button" disabled={actionLoading || activeAttempt.status === 'ACCEPTED'} onClick={() => updateAttempt('REJECTED')} className="btn btn-outline text-xs py-2">Reject</button>
                  <button type="button" disabled={actionLoading || activeAttempt.status === 'ACCEPTED'} onClick={() => updateAttempt('NO_RESPONSE')} className="btn btn-outline text-xs py-2">No Response</button>
                </div>
              )}
            </div>
          )}

          <div className="card">
            <div className="font-bold text-sm mb-3">Request History</div>
            <div className="flex flex-col gap-2 max-h-[360px] overflow-y-auto pr-1">
              {requests.length === 0 ? (
                <div className="text-xs py-4 text-center" style={{ color: 'var(--color-text-muted)' }}>No requests yet.</div>
              ) : requests.map((request) => (
                <div key={request.id} className="flex items-center justify-between p-3 rounded-xl" style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border-subtle)' }}>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-bold text-sm">{request.id.slice(0, 8)}</span>
                      <span className="badge" style={{ color: 'var(--color-primary)' }}>{toDisplayBloodGroup(request.bloodGroup)}</span>
                      <span className="text-xs" style={{ color: 'var(--color-text-dim)' }}>{request.unitsRequired} units</span>
                    </div>
                    <div className="text-[11px]" style={{ color: 'var(--color-text-dim)' }}>{new Date(request.createdAt).toLocaleString()}</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg text-[11px] font-bold" style={{ background: 'var(--color-bg-surface)', color: statusColor(request.status) }}>
                    {STATUS_LABELS[request.status] || request.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="font-bold text-sm mb-3">Nearby Blood Banks</div>
            {bloodBanks.slice(0, 3).map((bb) => (
              <div key={bb.id} className="mb-3 p-3 rounded-xl" style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border-subtle)' }}>
                <div className="font-bold text-xs mb-1">{bb.name}</div>
                <div className="text-[11px] mb-1" style={{ color: 'var(--color-text-dim)' }}>{bb.distance} km</div>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="font-bold text-sm mb-3">Available Donors</div>
            {donors.filter((donor) => donor.available).slice(0, 4).map((donor) => (
              <div key={donor.id} className="flex items-center gap-2 mb-2.5 text-xs">
                <span className="font-bold" style={{ color: 'var(--color-primary)' }}>{donor.blood}</span>
                <span className="font-semibold">{donor.name}</span>
                <span className="ml-auto" style={{ color: 'var(--color-text-dim)' }}>{donor.distance} km</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
