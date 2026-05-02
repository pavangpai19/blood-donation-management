export default function DonorPanel({ donor, onClose, onRequest }) {
  if (!donor) return null;

  return (
    <div className="fixed inset-0 z-50" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="absolute right-0 top-0 bottom-0 w-[380px] overflow-y-auto" style={{ background: '#111827', borderLeft: '1px solid rgba(255,255,255,0.08)', boxShadow: '-24px 0 60px rgba(0,0,0,0.5)' }}>
        {/* Header */}
        <div className="flex justify-between items-center px-5 pt-5 pb-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="font-extrabold text-base">Donor Profile</div>
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center text-sm cursor-pointer" style={{ background: 'rgba(255,255,255,0.06)', border: 'none', color: 'rgba(255,255,255,0.5)' }}>✕</button>
        </div>

        <div className="p-5">
          {/* Avatar */}
          <div className="text-center mb-5">
            <div className="w-[72px] h-[72px] rounded-full mx-auto mb-2.5 flex items-center justify-center text-3xl" style={{ background: 'linear-gradient(135deg, rgba(220,38,38,0.19), rgba(67,97,238,0.19))', border: '2px solid rgba(255,255,255,0.1)' }}>
              {donor.gender === 'Male' ? '👨' : '👩'}
            </div>
            <div className="font-extrabold text-lg">{donor.name}</div>
            <div className="inline-block mt-1.5 px-3.5 py-0.5 rounded-lg font-black text-xl" style={{ background: 'rgba(220,38,38,0.13)', border: '1px solid rgba(220,38,38,0.33)', color: 'var(--color-primary)' }}>{donor.blood}</div>
          </div>

          {/* Details */}
          <div className="rounded-xl p-3.5 mb-3" style={{ background: 'rgba(255,255,255,0.03)' }}>
            {[
              ['Name', donor.name], ['Age', donor.age + ' years'], ['Gender', donor.gender],
              ['Area', donor.area], ['Weight', donor.weight + ' kg'], ['Contact', donor.phone],
              ['Last Donated', donor.lastDonated], ['Total Donations', donor.donations + 'x'],
              ['Verified', donor.verified ? 'Yes ✅' : 'No ⚠️'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between py-1.5 text-[13px]" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <span style={{ color: 'var(--color-text-muted)' }}>{k}</span>
                <span className="font-semibold">{v}</span>
              </div>
            ))}
          </div>

          {/* Status */}
          <div
            className="py-2.5 px-3 rounded-[9px] text-center font-bold mb-3"
            style={{
              background: donor.available ? 'rgba(16,185,129,0.07)' : 'rgba(255,45,85,0.07)',
              border: `1px solid ${donor.available ? 'rgba(16,185,129,0.2)' : 'rgba(255,45,85,0.2)'}`,
              color: donor.available ? 'var(--color-accent-green)' : 'var(--color-accent-critical)',
            }}
          >
            ● {donor.available ? 'Available' : 'Unavailable'}
          </div>

          {/* Request Button */}
          <button
            onClick={() => { onClose(); onRequest(donor); }}
            disabled={!donor.available}
            className="btn btn-red w-full py-3.5 text-[15px]"
          >
            🩸 Request This Donor
          </button>
        </div>
      </div>
    </div>
  );
}
