import { useState } from 'react';
import { useLocation } from '../../context/LocationContext';
import { useApp } from '../../context/AppContext';
import { BLOOD_TYPES } from '../../utils/constants';
import DonorCard from '../../components/DonorCard/DonorCard';
import DonorPanel from '../../components/DonorPanel/DonorPanel';

export default function LocalDonors() {
  const { donors } = useLocation();
  const { openRequest } = useApp();
  const [filterBlood, setFilterBlood] = useState('All');
  const [filterAvail, setFilterAvail] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('distance');
  const [panelDonor, setPanelDonor] = useState(null);

  const filtered = donors
    .filter((d) => filterBlood === 'All' || d.blood === filterBlood)
    .filter((d) => filterAvail === 'all' ? true : filterAvail === 'available' ? d.available : !d.available)
    .filter((d) => d.name.toLowerCase().includes(search.toLowerCase()) || d.area.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sort === 'distance' ? a.distance - b.distance : sort === 'donations' ? b.donations - a.donations : a.eta.localeCompare(b.eta));

  return (
    <div className="flex flex-col gap-4.5">
      {/* Filters */}
      <div className="card flex flex-col gap-3">
        <div className="flex flex-wrap gap-4 items-center">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 Search by name or area..."
            className="input max-w-[280px]"
          />
          <div className="flex gap-2 p-1.5 rounded-xl flex-wrap" style={{ background: 'var(--color-bg-root)' }}>
            {['All', ...BLOOD_TYPES].map((bt) => (
              <button
                key={bt}
                onClick={() => setFilterBlood(bt)}
                className="py-1.5 px-3 rounded-lg font-bold text-xs cursor-pointer transition-all duration-200"
                style={{
                  background: filterBlood === bt ? 'var(--color-bg-surface-hover)' : 'transparent',
                  color: filterBlood === bt ? '#fff' : 'var(--color-text-muted)',
                }}
              >
                {bt}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2">
            {[['all', 'All'], ['available', 'Available'], ['unavailable', 'Unavailable']].map(([v, l]) => (
              <button
                key={v}
                onClick={() => setFilterAvail(v)}
                className="py-1.5 px-3 rounded-[9px] font-semibold text-xs transition-all duration-200 cursor-pointer"
                style={{
                  background: filterAvail === v ? 'rgba(255,255,255,0.08)' : 'transparent',
                  border: `1px solid ${filterAvail === v ? 'rgba(255,255,255,0.2)' : 'var(--color-border-subtle)'}`,
                  color: filterAvail === v ? '#fff' : 'var(--color-text-muted)',
                }}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--color-text-dim)' }}>Sort:</span>
            {[['distance', 'Distance'], ['donations', 'Experience'], ['eta', 'ETA']].map(([v, l]) => (
              <button
                key={v}
                onClick={() => setSort(v)}
                className="py-1.5 px-3 rounded-[9px] font-semibold text-xs transition-all duration-200 cursor-pointer"
                style={{
                  background: sort === v ? 'rgba(255,255,255,0.08)' : 'transparent',
                  color: sort === v ? '#fff' : 'var(--color-text-muted)',
                }}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-3">
        {[
          { label: 'Total', value: donors.length, color: 'var(--color-primary)' },
          { label: 'Available', value: donors.filter((d) => d.available).length, color: 'var(--color-accent-green)' },
          { label: 'Results', value: filtered.length, color: 'var(--color-accent-amber)' },
        ].map((s, i) => (
          <div key={i} className="card py-3 px-4 text-center">
            <div className="text-[28px] font-black leading-[1.1] mb-0.5" style={{ color: s.color }}>{s.value}</div>
            <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--color-text-dim)' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(290px,1fr))] gap-3.5">
        {filtered.length === 0 ? (
          <div className="card col-[1/-1] text-center p-10 text-[15px]" style={{ color: 'rgba(255,255,255,0.4)' }}>🔍 No donors match your filters</div>
        ) : (
          filtered.map((d) => (
            <DonorCard
              key={d.id}
              donor={d}
              onView={setPanelDonor}
              onRequest={(d) => openRequest(d, 'donor')}
            />
          ))
        )}
      </div>

      {/* Side Panel */}
      {panelDonor && (
        <DonorPanel
          donor={panelDonor}
          onClose={() => setPanelDonor(null)}
          onRequest={(d) => openRequest(d, 'donor')}
        />
      )}
    </div>
  );
}
