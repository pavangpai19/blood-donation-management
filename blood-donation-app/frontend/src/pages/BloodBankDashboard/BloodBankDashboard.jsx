import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLocation } from '../../context/LocationContext';
import { BLOOD_TYPES } from '../../utils/constants';
import { toDisplayBloodGroup } from '../../utils/bloodGroups';
import { bloodBankService, executionService } from '../../services/api';

export default function BloodBankDashboard() {
  const { user } = useAuth();
  const { bloodBanks, location } = useLocation();

  const myBank = bloodBanks[0] || { inventory: {}, name: 'My Blood Bank' };
  const [inventory, setInventory] = useState(() => ({ ...myBank.inventory }));
  const [pendingVerifications, setPendingVerifications] = useState([]);
  const [activeAttempts, setActiveAttempts] = useState([]);
  const [stockRequests, setStockRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchOperations = useCallback(async () => {
    if (!user?.bloodBankId) return;
    setLoading(true);
    setError('');

    try {
      const [pendingResponse, attemptsResponse, stockResponse] = await Promise.all([
        bloodBankService.getPendingVerifications({ bloodBankId: user.bloodBankId }),
        executionService.getBloodBankActiveAttempts(),
        executionService.getBloodBankStockRequests(),
      ]);
      setPendingVerifications(Array.isArray(pendingResponse.data) ? pendingResponse.data : []);
      setActiveAttempts(Array.isArray(attemptsResponse.data) ? attemptsResponse.data : []);
      setStockRequests(Array.isArray(stockResponse.data) ? stockResponse.data : []);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to load blood bank work queue');
    } finally {
      setLoading(false);
    }
  }, [user?.bloodBankId]);

  useEffect(() => {
    fetchOperations();
  }, [fetchOperations]);

  const verifyDonor = async (pending) => {
    setError('');
    setMessage('');

    try {
      await bloodBankService.verifyDonor({
        donorId: pending.donorId,
        bloodBankId: user.bloodBankId,
      });
      setMessage('Donor verified successfully.');
      await fetchOperations();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Verification failed');
    }
  };

  const completeAttempt = async (attemptId) => {
    setError('');
    setMessage('');

    try {
      await executionService.updateAttemptStatus(attemptId, 'COMPLETED');
      setMessage('Request completed successfully.');
      await fetchOperations();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Completion failed');
    }
  };

  const markNotInStock = async (requestId) => {
    setError('');
    setMessage('');

    try {
      await executionService.markNotInStock(requestId);
      setMessage('Marked not in stock. Donor matching has started.');
      await fetchOperations();
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Could not trigger donor matching');
    }
  };

  const updateStock = (blood, delta) => {
    setInventory((inv) => ({ ...inv, [blood]: Math.max(0, (inv[blood] || 0) + delta) }));
  };

  const totalUnits = Object.values(inventory).reduce((a, b) => a + b, 0);

  return (
    <div className="flex flex-col gap-5">
      <div className="card flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl" style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.25)' }}>🏦</div>
        <div className="flex-1">
          <h2 className="text-lg font-extrabold">{user?.name || 'Blood Bank Manager'}</h2>
          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>{myBank.name} · {location.district}</p>
        </div>
        <div className="text-right">
          <div className="text-xl font-extrabold" style={{ color: 'var(--color-accent-amber)' }}>{totalUnits}</div>
          <div className="text-[10px]" style={{ color: 'var(--color-text-dim)' }}>Total Units</div>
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

      <div className="card">
        <div className="flex justify-between items-center mb-3">
          <div className="font-bold text-sm">Assigned Requests</div>
          <button type="button" onClick={fetchOperations} className="text-xs text-blue-500 cursor-pointer">Refresh</button>
        </div>

        {loading ? (
          <div className="text-xs text-center py-4" style={{ color: 'var(--color-text-muted)' }}>Loading work queue...</div>
        ) : activeAttempts.length === 0 && stockRequests.length === 0 ? (
          <div className="text-xs text-center py-4" style={{ color: 'var(--color-text-muted)' }}>No assigned requests awaiting action.</div>
        ) : (
          <div className="flex flex-col gap-2 max-h-[340px] overflow-y-auto pr-1">
            {stockRequests.map((request) => (
              <div key={request.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl gap-3" style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border-subtle)' }}>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-bold text-sm">{request.hospital?.name || 'Hospital request'}</span>
                    <span className="badge" style={{ color: 'var(--color-primary)' }}>{toDisplayBloodGroup(request.bloodGroup)}</span>
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--color-text-dim)' }}>
                    {request.unitsRequired} units · Stock check
                  </div>
                </div>
                <button type="button" onClick={() => markNotInStock(request.id)} className="btn btn-outline text-xs py-2 px-4">Not In Stock</button>
              </div>
            ))}
            {activeAttempts.map((attempt) => (
              <div key={attempt.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl gap-3" style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border-subtle)' }}>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-bold text-sm">{attempt.request?.hospital?.name || 'Hospital request'}</span>
                    <span className="badge" style={{ color: 'var(--color-primary)' }}>{toDisplayBloodGroup(attempt.request?.bloodGroup)}</span>
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--color-text-dim)' }}>
                    {attempt.request?.unitsRequired} units · {attempt.donorId ? `Donor: ${attempt.donor?.user?.name || attempt.donorId}` : 'Blood bank stock check'}
                  </div>
                </div>
                {attempt.status === 'ACCEPTED' ? (
                  <button type="button" onClick={() => completeAttempt(attempt.id)} className="btn btn-green text-xs py-2 px-4">Complete</button>
                ) : (
                  <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>Waiting for donor</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <div className="flex justify-between items-center mb-3">
          <div className="font-bold text-sm">Pending Donor Verifications</div>
          <button type="button" onClick={fetchOperations} className="text-xs text-blue-500 cursor-pointer">Refresh</button>
        </div>

        {loading ? (
          <div className="text-xs text-center py-4" style={{ color: 'var(--color-text-muted)' }}>Loading pending verifications...</div>
        ) : pendingVerifications.length === 0 ? (
          <div className="text-xs text-center py-4" style={{ color: 'var(--color-text-muted)' }}>No pending donors awaiting verification.</div>
        ) : (
          <div className="flex flex-col gap-2 max-h-[320px] overflow-y-auto pr-1">
            {pendingVerifications.map((pending) => (
              <div key={pending.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl gap-3" style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border-subtle)' }}>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-bold text-sm">{pending.donor.user?.name || 'Unknown Donor'}</span>
                    <span className="badge" style={{ color: 'var(--color-primary)' }}>{toDisplayBloodGroup(pending.donor.bloodGroup)}</span>
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--color-text-dim)' }}>{pending.donor.user?.email}</div>
                </div>
                <button type="button" onClick={() => verifyDonor(pending)} className="py-1.5 px-3 rounded-lg text-xs font-bold transition-all" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', color: 'var(--color-accent-green)' }}>Approve</button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <div className="font-bold text-sm mb-4">Blood Inventory Management</div>
        <div className="grid grid-cols-4 gap-3">
          {BLOOD_TYPES.map((bloodType) => {
            const count = inventory[bloodType] || 0;
            const color = count === 0 ? 'var(--color-accent-critical)' : count < 10 ? 'var(--color-accent-amber)' : 'var(--color-accent-green)';
            return (
              <div key={bloodType} className="p-3 rounded-xl text-center" style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border-subtle)' }}>
                <div className="text-sm font-extrabold mb-1" style={{ color: 'var(--color-primary)' }}>{bloodType}</div>
                <div className="text-xl font-extrabold mb-2" style={{ color }}>{count}</div>
                <div className="text-[10px] mb-2" style={{ color: 'var(--color-text-dim)' }}>units</div>
                <div className="flex gap-1">
                  <button type="button" onClick={() => updateStock(bloodType, -1)} className="flex-1 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all" style={{ background: 'rgba(255,45,85,0.1)', border: '1px solid rgba(255,45,85,0.2)', color: 'var(--color-accent-critical)' }}>-</button>
                  <button type="button" onClick={() => updateStock(bloodType, 1)} className="flex-1 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', color: 'var(--color-accent-green)' }}>+</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
