import { useAuth } from '../../context/AuthContext';
import { useLocation } from '../../context/LocationContext';
import StatCard from '../../components/StatCard/StatCard';

export default function AdminDashboard() {
  const { user } = useAuth();
  const { donors, hospitals, bloodBanks } = useLocation();

  const roleDistribution = [
    { role: 'Donors', count: donors.length, color: 'var(--color-primary)', icon: '🩸' },
    { role: 'Hospitals', count: hospitals.length, color: 'var(--color-accent-blue)', icon: '🏥' },
    { role: 'Blood Banks', count: bloodBanks.length, color: 'var(--color-accent-amber)', icon: '🏦' },
    { role: 'Admins', count: 1, color: 'var(--color-accent-green)', icon: '⚙️' },
  ];

  const recentActivity = [
    { action: 'New donor registered', user: 'Rahul Sharma', time: '2 min ago', icon: '🩸' },
    { action: 'Blood request fulfilled', user: 'Apollo Hospital', time: '15 min ago', icon: '✅' },
    { action: 'Inventory updated', user: 'Central Blood Bank', time: '30 min ago', icon: '📦' },
    { action: 'Critical request created', user: 'Fortis Hospital', time: '1 hr ago', icon: '🚨' },
    { action: 'New hospital onboarded', user: 'KIMS Healthcare', time: '2 hrs ago', icon: '🏥' },
  ];

  const totalMax = Math.max(...roleDistribution.map((r) => r.count), 1);

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="card flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl" style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.25)' }}>⚙️</div>
        <div>
          <h2 className="text-lg font-extrabold">{user?.name || 'Admin'}</h2>
          <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>System Administrator</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3">
        <StatCard icon="🩸" label="Total Donors" value={donors.length} color="#DC2626" detail="In this district" />
        <StatCard icon="🏥" label="Hospitals" value={hospitals.length} color="#4361EE" detail="Partner facilities" />
        <StatCard icon="🏦" label="Blood Banks" value={bloodBanks.length} color="#F59E0B" detail="Active centers" />
        <StatCard icon="📋" label="Active Requests" value={17} color="#10B981" detail="Processing now" />
      </div>

      <div className="grid grid-cols-[1fr_340px] gap-5">
        {/* Recent Activity */}
        <div className="card">
          <div className="font-bold text-sm mb-4">Recent Activity</div>
          <div className="flex flex-col gap-2">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'var(--color-bg-surface)', border: '1px solid var(--color-border-subtle)' }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm" style={{ background: 'rgba(255,255,255,0.04)' }}>{a.icon}</div>
                <div className="flex-1">
                  <div className="font-semibold text-xs">{a.action}</div>
                  <div className="text-[11px]" style={{ color: 'var(--color-text-dim)' }}>{a.user}</div>
                </div>
                <div className="text-[11px]" style={{ color: 'var(--color-text-dim)' }}>{a.time}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Role Distribution */}
        <div className="card">
          <div className="font-bold text-sm mb-4">Role Distribution</div>
          <div className="flex flex-col gap-4">
            {roleDistribution.map((r) => (
              <div key={r.role}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">{r.icon}</span>
                    <span className="text-xs font-semibold">{r.role}</span>
                  </div>
                  <span className="text-sm font-extrabold" style={{ color: r.color }}>{r.count}</span>
                </div>
                <div className="h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: Math.max((r.count / totalMax) * 100, 5) + '%', background: r.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
