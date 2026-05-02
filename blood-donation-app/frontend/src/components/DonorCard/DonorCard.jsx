import { daysSince, isDonorEligible } from '../../utils/formatters';

export default function DonorCard({ donor, onView, onRequest }) {
  const days = daysSince(donor.lastDonated);
  const eligible = isDonorEligible(donor.lastDonated);
  const canRequest = donor.available && eligible;

  return (
    <div
      className="card transition-transform duration-150 hover:-translate-y-0.5"
      style={{ borderTop: `3px solid ${donor.available ? (eligible ? '#10B981' : '#F59E0B') : 'rgba(255,45,85,0.07)'}` }}
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <div className="w-[46px] h-[46px] rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: 'linear-gradient(135deg, rgba(220,38,38,0.13), rgba(67,97,238,0.13))', border: '1px solid rgba(255,255,255,0.08)' }}>
          {donor.gender === 'Male' ? '👨' : '👩'}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5 font-extrabold text-sm">
            <span>{donor.name}</span>
            {donor.verified && <span className="text-xs">✅</span>}
          </div>
          <div className="text-xs" style={{ color: 'var(--color-text-muted)' }}>📍 {donor.area} · {donor.age}y · {donor.gender}</div>
        </div>
        <div className="rounded-lg px-2 py-1" style={{ background: 'rgba(220,38,38,0.13)', border: '1px solid rgba(220,38,38,0.33)' }}>
          <div className="font-black text-[17px] leading-none" style={{ color: 'var(--color-primary)' }}>{donor.blood}</div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="flex rounded-lg overflow-hidden mb-2.5" style={{ background: 'var(--color-bg-surface)' }}>
        {[
          { label: 'Dist', value: donor.distance + ' km' },
          { label: 'ETA', value: donor.eta },
          { label: 'Donated', value: donor.donations + 'x' },
        ].map((m, idx) => (
          <div key={idx} className="flex-1 py-2 px-1 text-center" style={{ borderRight: idx < 2 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
            <div className="text-[10px] mb-px" style={{ color: 'var(--color-text-dim)' }}>{m.label}</div>
            <div className="font-bold text-[13px]">{m.value}</div>
          </div>
        ))}
      </div>

      {/* Eligibility Bar */}
      <div className="flex items-center gap-2 mb-2.5">
        <div className="flex-1 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <div className="h-full rounded-full" style={{ width: Math.min((days / 90) * 100, 100) + '%', background: eligible ? '#10B981' : '#F59E0B' }} />
        </div>
        <span className="text-[11px] whitespace-nowrap font-semibold" style={{ color: eligible ? '#10B981' : '#F59E0B' }}>
          {eligible ? '✓ Eligible' : `${90 - days}d left`}
        </span>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <div
          className="flex-1 py-1.5 px-2 rounded-[7px] text-[11px] font-bold text-center"
          style={{
            background: donor.available ? 'rgba(16,185,129,0.07)' : 'rgba(255,45,85,0.07)',
            border: `1px solid ${donor.available ? 'rgba(16,185,129,0.2)' : 'rgba(255,45,85,0.2)'}`,
            color: donor.available ? 'var(--color-accent-green)' : 'var(--color-accent-critical)',
          }}
        >
          ● {donor.available ? 'Available' : 'Unavailable'}
        </div>
        <button onClick={() => onView(donor)} className="btn btn-outline py-1.5 px-3 text-xs">View</button>
        <button onClick={() => onRequest(donor)} disabled={!canRequest} className="btn btn-red py-1.5 px-3 text-xs">Request</button>
      </div>
    </div>
  );
}
