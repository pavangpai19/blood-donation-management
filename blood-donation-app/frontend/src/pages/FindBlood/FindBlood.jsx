import { useMemo, useState } from 'react';
import { useLocation } from '../../context/LocationContext';
import { useApp } from '../../context/AppContext';
import { BLOOD_TYPES } from '../../utils/constants';
import { urgencyColor } from '../../utils/colors';
import BloodTypeSelector from '../../components/BloodTypeSelector/BloodTypeSelector';
import { findBloodMatches } from '../../utils/matching';

export default function FindBlood() {
  const { location, bloodBanks: localBloodBanks, donors: localDonors } = useLocation();
  const { openRequest } = useApp();
  const [sel, setSel] = useState('O+');
  const [mode, setMode] = useState('hospitals');

  const { hospitals, donors } = useMemo(() => {
    const { bloodBankResults, donorResults } = findBloodMatches({
      bloodType: sel,
      latitude: location.latitude,
      longitude: location.longitude,
      bloodBanks: localBloodBanks,
      donors: localDonors,
    });

    return {
      hospitals: bloodBankResults.map((bank) => ({
        ...bank,
        distance: bank.calculatedDistance,
        units: bank.stock,
      })),
      donors: donorResults.map((donor) => ({
        ...donor,
        distance: donor.calculatedDistance,
      })),
    };
  }, [sel, location.latitude, location.longitude, localBloodBanks, localDonors]);

  return (
    <div className="flex flex-col gap-4.5">
      {/* Blood Type Selector */}
      <div className="card">
        <div className="text-xs mb-2.5" style={{ color: 'var(--color-text-muted)' }}>SELECT BLOOD TYPE</div>
        <BloodTypeSelector selected={sel} onSelect={setSel} />
        <div className="text-xs mt-3" style={{ color: 'var(--color-text-muted)' }}>
          📍 Searching near <strong style={{ color: 'var(--color-primary)' }}>{location.district || 'City'}, {location.state || 'State'}</strong>
        </div>
      </div>

      {/* Mode Toggle */}
      <div className="flex gap-2">
        {[['hospitals', '🏥 Blood Banks'], ['donors', '🩸 Local Donors']].map(([m, l]) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className="py-2 px-4.5 rounded-[10px] font-semibold text-[13px] cursor-pointer transition-all duration-150"
            style={{
              border: `1px solid ${mode === m ? 'rgba(255,255,255,0.2)' : 'var(--color-border-light)'}`,
              background: mode === m ? 'rgba(255,255,255,0.08)' : 'transparent',
              color: mode === m ? '#fff' : 'var(--color-text-muted)',
              fontFamily: 'inherit',
            }}
          >
            {l}
          </button>
        ))}
      </div>

      <>
          {/* Hospital Results */}
          {mode === 'hospitals' && (
            <div className="flex flex-col gap-3">
              {hospitals.length === 0 ? (
                <div className="card text-center py-10" style={{ color: 'rgba(255,255,255,0.4)' }}>No blood banks with {sel} found nearby</div>
              ) : (
                hospitals.map((h) => (
                  <div key={h.id} className="card flex items-center gap-4.5">
                    <div className="w-1 self-stretch rounded-full flex-shrink-0" style={{ background: urgencyColor('High') }} />
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-2.5">
                        <div>
                          <span className="font-bold text-[15px]">{h.name}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{h.distance ? h.distance.toFixed(1) : 0} km</div>
                        </div>
                      </div>
                      <div className="flex gap-1.5 flex-wrap">
                        <div
                          className="rounded-md py-0.5 px-1.5 text-center"
                          style={{
                            background: 'rgba(220,38,38,0.13)',
                            border: '1px solid var(--color-primary)',
                          }}
                        >
                          <div className="text-[10px] font-bold" style={{ color: 'var(--color-primary)' }}>{sel}</div>
                          <div className="text-xs font-bold">{h.units} Units</div>
                        </div>
                      </div>
                    </div>
                    <button onClick={() => openRequest(h, 'hospital')} className="btn btn-red whitespace-nowrap flex-shrink-0">Request →</button>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Donor Results */}
          {mode === 'donors' && (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(290px,1fr))] gap-3.5">
              {donors.length === 0 ? (
                <div className="card text-center py-10" style={{ color: 'rgba(255,255,255,0.4)' }}>No {sel} donors found nearby</div>
              ) : (
                donors.map((d) => (
                   <div key={d.id} className="card flex items-center gap-4.5">
                    <div className="flex-1">
                      <div className="font-bold text-[15px]">{d.name}</div>
                      <div className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>{d.distance ? d.distance.toFixed(1) : 0} km away</div>
                    </div>
                    <button onClick={() => openRequest(d, 'donor')} className="btn btn-red whitespace-nowrap flex-shrink-0">Request →</button>
                  </div>
                ))
              )}
            </div>
          )}
      </>
    </div>
  );
}
