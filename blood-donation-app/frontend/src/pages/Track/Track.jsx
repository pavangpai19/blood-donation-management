import { useState, useEffect } from 'react';
import { useLocation } from '../../context/LocationContext';
import { BLOOD_TYPES } from '../../utils/constants';
import { urgencyColor } from '../../utils/colors';
import StatCard from '../../components/StatCard/StatCard';

export default function Track() {
  const { hospitals, donors, location, cityData } = useLocation();

  // Animated donor positions
  const [livePos, setLivePos] = useState(() =>
    donors.map((d, i) => ({
      id: d.id, name: d.name, blood: d.blood, available: d.available,
      x: 28 + (i % 4) * 13 + Math.random() * 5,
      y: 28 + Math.floor(i / 4) * 18 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 0.08,
      vy: (Math.random() - 0.5) * 0.08,
    }))
  );

  // Animated hospital positions
  const [hospPos, setHospPos] = useState(() =>
    hospitals.map((h) => ({
      id: h.id, ox: h.mapPos.x, oy: h.mapPos.y, x: h.mapPos.x, y: h.mapPos.y,
    }))
  );

  const [hovD, setHovD] = useState(null);
  const [hovH, setHovH] = useState(null);

  useEffect(() => {
    setLivePos(donors.map((d, i) => ({
      id: d.id, name: d.name, blood: d.blood, available: d.available,
      x: 28 + (i % 4) * 13 + Math.random() * 5,
      y: 28 + Math.floor(i / 4) * 18 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 0.08,
      vy: (Math.random() - 0.5) * 0.08,
    })));
    setHospPos(hospitals.map((h) => ({
      id: h.id, ox: h.mapPos.x, oy: h.mapPos.y, x: h.mapPos.x, y: h.mapPos.y,
    })));
  }, [location.district, donors, hospitals]);

  useEffect(() => {
    let raf;
    let frame = 0;
    let t = 0;

    const animate = () => {
      frame++;
      t += 0.004;

      if (frame % 3 === 0) {
        setLivePos((prev) => prev.map((p) => {
          let nx = p.x + p.vx;
          let ny = p.y + p.vy;
          let nvx = p.vx + (Math.random() - 0.5) * 0.005;
          let nvy = p.vy + (Math.random() - 0.5) * 0.005;
          if (nx < 12 || nx > 88) { nvx = -nvx; nx = Math.max(12, Math.min(88, nx)); }
          if (ny < 12 || ny > 88) { nvy = -nvy; ny = Math.max(12, Math.min(88, ny)); }
          return {
            ...p, x: nx, y: ny,
            vx: Math.max(-0.12, Math.min(0.12, nvx)),
            vy: Math.max(-0.12, Math.min(0.12, nvy)),
          };
        }));
      }

      setHospPos((prev) => prev.map((h, i) => ({
        ...h,
        x: h.ox + Math.sin(t + i * 1.4) * 1.3,
        y: h.oy + Math.cos(t + i * 1.1) * 1.0,
      })));

      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="flex flex-col gap-[18px]">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-3.5">
        <StatCard icon="🏥" label="Hospitals Nearby" value={hospitals.length} color="var(--color-accent-blue)" />
        <StatCard icon="🩸" label="Available Donors" value={donors.filter((d) => d.available).length} color="var(--color-accent-green)" />
        <StatCard icon="📋" label="Active Requests" value={17} color="var(--color-primary)" />
        <StatCard icon="⏱" label="Avg Response" value="12 min" color="var(--color-accent-amber)" />
      </div>

      {/* Map */}
      <div className="card p-0 overflow-hidden relative" style={{ height: 440 }}>
        <div className="absolute top-5 left-6 right-6 flex justify-between items-center z-10 pointer-events-none">
          <div className="font-extrabold text-[15px] p-2.5 rounded-[9px] bg-[rgba(10,14,26,0.6)] backdrop-blur-md border border-[rgba(255,255,255,0.06)] shadow-lg">🗺️ Live Tracker — {location.district}, {location.state}</div>
          <div className="live-badge pointer-events-auto">
            <div className="status-dot" style={{ background: '#10B981', boxShadow: '0 0 8px rgba(16,185,129,0.5)' }} />
            <span>LIVE</span>
          </div>
        </div>

        <div className="absolute inset-0 bg-[#060810] overflow-hidden">
          {/* SVG Background */}
          <svg className="absolute w-full h-full opacity-60" viewBox="0 0 800 400" preserveAspectRatio="none">
            <defs>
              <pattern id="grid2" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.025)" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid2)" />
            <path d="M0,200 Q200,180 400,200 T800,200" stroke="rgba(67,97,238,0.08)" strokeWidth="8" fill="none" />
            <path d="M400,0 Q380,200 400,400" stroke="rgba(67,97,238,0.08)" strokeWidth="5" fill="none" />
            {[80, 150, 230].map((r, i) => (
              <circle key={i} cx="50%" cy="50%" r={r} fill="none" stroke="rgba(67,97,238,0.12)" strokeWidth="1" strokeDasharray="4 8" />
            ))}
          </svg>

          {/* You marker */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20 pointer-events-none">
            <div className="w-[18px] h-[18px] rounded-full bg-[var(--color-accent-blue)] border-[3px] border-[#0a0e1a] shadow-[0_0_15px_rgba(67,97,238,0.6)] relative z-10" />
            <div className="absolute w-10 h-10 rounded-full border border-[var(--color-accent-blue)] opacity-50 animate-[ripple2_2s_infinite]" />
            <div className="mt-1 font-bold text-[11px] px-2 py-0.5 rounded-[5px] bg-[#0a0e1a] border border-[rgba(255,255,255,0.06)] scale-90 opacity-80 shadow-md">📍 You</div>
          </div>

          {/* Hospitals */}
          {hospPos.map((hp, i) => {
            const h = hospitals[i];
            if (!h) return null;
            const col = urgencyColor(h.urgency);
            return (
              <div
                key={h.id}
                className="absolute flex flex-col items-center cursor-pointer transition-transform duration-200"
                style={{ left: hp.x + '%', top: hp.y + '%', transform: 'translate(-50%, -50%)', zIndex: hovH === h.id ? 30 : 14 }}
                onMouseEnter={() => setHovH(h.id)}
                onMouseLeave={() => setHovH(null)}
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm shadow-[0_4px_12px_rgba(0,0,0,0.5)] transition-all hover:scale-110" style={{ background: col + '33', border: `1px solid ${col}`, boxShadow: `0 0 10px ${col}55` }}>🏥</div>
                {hovH === h.id && (
                  <div className="absolute top-[120%] bg-[#111827] border rounded-lg p-2.5 shadow-[0_10px_25px_rgba(0,0,0,0.7)] w-[180px] z-50 pointer-events-none text-left" style={{ borderColor: col + '44' }}>
                    <div className="font-bold text-[13px] mb-0.5">{h.name}</div>
                    <div className="text-[11px] font-semibold mb-1.5" style={{ color: col }}>🕒 {h.eta} · {h.distance} km</div>
                    <div className="text-[10px] text-[rgba(255,255,255,0.4)]">
                      {BLOOD_TYPES.filter((b) => h.available[b] > 0).map((b) => `${b}:${h.available[b]}`).join(' · ')}
                    </div>
                  </div>
                )}
                {!hovH && <div className="mt-1 font-bold text-[10px] tracking-wide" style={{ color: col, textShadow: '0 1px 3px rgba(0,0,0,1)' }}>{h.name.split(' ')[0]}</div>}
              </div>
            );
          })}

          {/* Donors */}
          {livePos.map((dp) => {
            const col = dp.available ? 'var(--color-primary)' : '#555';
            return (
              <div
                key={dp.id}
                className="absolute flex flex-col items-center cursor-pointer"
                style={{ left: dp.x + '%', top: dp.y + '%', transform: 'translate(-50%, -50%)', zIndex: hovD === dp.id ? 30 : 11 }}
                onMouseEnter={() => setHovD(dp.id)}
                onMouseLeave={() => setHovD(null)}
              >
                <div
                  className="rounded-full flex items-center justify-center text-[10px] shadow-[0_2px_6px_rgba(0,0,0,0.4)] transition-all hover:scale-125"
                  style={{
                    width: dp.available ? 26 : 20,
                    height: dp.available ? 26 : 20,
                    background: col + '33',
                    border: `1px solid ${col}`,
                    boxShadow: dp.available ? `0 0 7px ${col}66` : 'none',
                  }}
                >🩸</div>
                {dp.available && <div className="absolute left-1/2 top-1/2 -translate-1/2 w-full h-full rounded-full border opacity-50 animate-[ripple2_1.5s_infinite]" style={{ borderColor: col, width: 34, height: 34, top: -4, left: -4 }} />}
                {hovD === dp.id && (
                  <div className="absolute top-[120%] bg-[#111827] border rounded-lg py-1.5 px-2 bg-opacity-95 shadow-[0_8px_20px_rgba(0,0,0,0.6)] z-50 pointer-events-none text-left whitespace-nowrap" style={{ borderColor: col + '44' }}>
                    <div className="font-bold text-xs mb-0.5">{dp.name}</div>
                    <div className="text-[10px] font-bold" style={{ color: col }}>{dp.blood} · {dp.available ? '✓ Available' : '✗ Unavailable'}</div>
                  </div>
                )}
                {hovD !== dp.id && <div className="mt-1 font-bold text-[9px]" style={{ color: col, textShadow: '0 1px 2px rgba(0,0,0,1)' }}>{dp.blood}</div>}
              </div>
            );
          })}

          {/* Legend */}
          <div className="absolute bottom-6 right-6 p-3 rounded-xl bg-[rgba(10,14,26,0.6)] backdrop-blur-md border border-[rgba(255,255,255,0.06)] shadow-lg z-10 pointer-events-none">
            <div className="text-[9px] font-bold tracking-[1px] mb-2 text-[rgba(255,255,255,0.3)]">LEGEND</div>
            <div className="flex flex-col gap-1.5">
              {[['🏥', 'Hospitals (slow drift)'], ['🩸', 'Donors (live movement)'], ['📍', 'Your Location']].map(([i, l]) => (
                <div key={l} className="flex items-center gap-2 text-[11px] font-semibold text-[rgba(255,255,255,0.7)]">
                  <span className="w-[18px] text-center text-[13px]">{i}</span><span>{l}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Coords */}
          <div className="absolute bottom-6 left-6 p-3 rounded-xl bg-[rgba(10,14,26,0.6)] backdrop-blur-md border border-[rgba(255,255,255,0.06)] shadow-lg z-10 pointer-events-none min-w-[140px]">
            <div className="text-[9px] font-bold tracking-[1px] mb-1.5 text-[rgba(255,255,255,0.3)]">LOCATION</div>
            <div className="font-extrabold text-[13px] text-[var(--color-accent-blue)] leading-none">{location.district}</div>
            <div className="text-[10px] uppercase font-mono mt-1 text-[rgba(255,255,255,0.35)]">{cityData.coords}</div>
          </div>
        </div>
      </div>

      {/* Nearest Resources Table */}
      <div className="card pt-[22px] pb-[16px] px-[24px]">
        <div className="font-extrabold text-[15px] mb-4">Nearest Resources</div>
        <table className="w-full border-collapse text-left">
          <thead>
            <tr>
              {['Name', 'Type', 'Distance', 'ETA', 'Blood Available', 'Prediction'].map((h) => (
                <th key={h} className="pb-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-dim)] border-b border-[rgba(255,255,255,0.06)]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              ...hospitals.map((h) => ({
                name: h.name, type: 'Hospital', dist: h.distance, eta: h.eta,
                blood: BLOOD_TYPES.filter((b) => h.available[b] > 0).join(', '),
                pred: '↗ Restocked ~2h',
              })),
              ...donors.filter((d) => d.available).slice(0, 4).map((d) => ({
                name: d.name, type: 'Donor', dist: d.distance, eta: d.eta,
                blood: d.blood, pred: 'Available now',
              })),
            ].sort((a, b) => a.dist - b.dist).map((r, i) => (
              <tr key={i} className="hover:bg-[rgba(255,255,255,0.02)] transition-colors border-b border-[rgba(255,255,255,0.04)] last:border-0">
                <td className="py-3 pr-4 font-semibold text-[13px]">{r.name}</td>
                <td className="py-3 pr-4">
                  <span className="badge" style={{ color: r.type === 'Donor' ? 'var(--color-primary)' : 'var(--color-accent-blue)' }}>{r.type}</span>
                </td>
                <td className="py-3 pr-4 text-[13px] text-[var(--color-text-secondary)]">{r.dist} km</td>
                <td className="py-3 pr-4 font-bold text-[13px]" style={{ color: 'var(--color-primary)' }}>{r.eta}</td>
                <td className="py-3 pr-4 text-[13px] text-[var(--color-text-secondary)]">{r.blood || '—'}</td>
                <td className="py-3"><span className="text-[12px] font-semibold" style={{ color: 'var(--color-accent-green)' }}>{r.pred}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
