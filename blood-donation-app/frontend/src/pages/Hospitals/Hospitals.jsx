import { useState } from 'react';
import { useLocation } from '../../context/LocationContext';
import { useApp } from '../../context/AppContext';
import { BLOOD_TYPES } from '../../utils/constants';
import { urgencyColor } from '../../utils/colors';

export default function Hospitals() {
  const { hospitals } = useLocation();
  const { openRequest } = useApp();
  const [search, setSearch] = useState('');

  const filtered = hospitals.filter((h) =>
    h.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-4.5">
      <div className="card py-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Search hospitals..."
          className="input max-w-sm"
        />
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-4">
        {filtered.map((h) => {
          const ucol = urgencyColor(h.urgency);
          return (
            <div key={h.id} className="card flex flex-col pt-[26px] pb-5 px-[22px] relative overflow-hidden" style={{ borderTop: `4px solid ${ucol}` }}>
              <div className="flex justify-between items-start mb-[18px]">
                <div className="pr-3">
                  <div className="font-bold text-[15px] mb-1 leading-snug">{h.name}</div>
                  <div className="text-[11px] leading-[1.3]" style={{ color: 'var(--color-text-dim)' }}>{h.address}</div>
                </div>
                <span
                  className="px-2.5 py-0.5 rounded-[5px] text-[10px] font-bold tracking-wider uppercase whitespace-nowrap"
                  style={{ background: ucol + '22', color: ucol }}
                >
                  {h.urgency}
                </span>
              </div>

              <div className="py-2.5 px-3 rounded-[9px] mb-[18px] text-[13px] font-semibold flex items-center gap-1.5" style={{ background: 'rgba(255,255,255,0.03)', color: 'var(--color-text-muted)' }}>
                📞 {h.phone} · <span style={{ color: '#fff' }}>{h.distance} km</span> · <span style={{ color: 'var(--color-primary)' }}>🕒 {h.eta}</span>
              </div>

              <div className="flex flex-col gap-[9px] mb-6">
                {BLOOD_TYPES.map((bt) => {
                  const count = h.available[bt];
                  const col = count === 0 ? 'var(--color-accent-critical)' : count < 5 ? 'var(--color-accent-amber)' : 'var(--color-accent-green)';
                  return (
                    <div key={bt} className="flex items-center gap-2.5 text-[11px]">
                      <span className="w-6 font-bold" style={{ color: count === 0 ? 'var(--color-accent-critical)' : 'rgba(255,255,255,0.6)' }}>{bt}</span>
                      <div className="flex-1 h-1.5 bg-[rgba(255,255,255,0.06)] rounded-full">
                        <div className="h-full rounded-full transition-all duration-300" style={{ width: Math.min((count / 20) * 100, 100) + '%', background: col }} />
                      </div>
                      <span className="w-5 font-bold text-right tabular-nums">{count}</span>
                    </div>
                  );
                })}
              </div>

              <button onClick={() => openRequest(h, 'hospital')} className="btn btn-red w-full py-[11px] text-[13px] font-bold mt-auto">
                Request Blood →
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
