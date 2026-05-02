import { useState } from 'react';
import { SUPPORTED_KARNATAKA_DISTRICTS } from '../../utils/constants';

export default function LocationModal({
  selState,
  selDistrict,
  onApply,
  onClose,
  onUseCurrentLocation,
  gpsError,
}) {
  const [tempState, setTempState] = useState(selState);
  const [tempDist, setTempDist] = useState(selDistrict);
  const [stateSearch, setStateSearch] = useState('');
  const [distSearch, setDistSearch] = useState('');

  const filteredStates = ['Karnataka'].filter((state) =>
    state.toLowerCase().includes(stateSearch.toLowerCase())
  );
  const districts = SUPPORTED_KARNATAKA_DISTRICTS;
  const filteredDists = districts.filter((district) =>
    district.toLowerCase().includes(distSearch.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-5 bg-[rgba(0,0,0,0.6)] backdrop-blur-sm animate-[fade-in_0.25s_ease-out] overflow-y-auto" onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div className="bg-[#111827] w-full max-w-[700px] max-h-[85vh] rounded-[16px] shadow-[0_40px_100px_rgba(0,0,0,0.7)] flex flex-col overflow-hidden animate-[slide-up_0.3s_ease-out]">
        <div className="flex justify-between items-center px-6 pt-6 pb-[18px] border-b border-[rgba(255,255,255,0.06)] relative z-10 bg-[#111827]">
          <div>
            <div className="font-extrabold text-[18px] mb-0.5">Change Location</div>
            <div className="text-[13px] text-[var(--color-text-dim)]">Karnataka demo districts with GPS fallback</div>
          </div>
          <button type="button" onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center text-sm bg-[rgba(255,255,255,0.04)] border-none text-[rgba(255,255,255,0.5)] cursor-pointer transition-all hover:bg-[rgba(255,255,255,0.1)] hover:text-[#fff]">x</button>
        </div>

        {tempState && tempDist && (
          <div className="flex flex-wrap justify-between items-center gap-2 py-3.5 px-6 bg-[rgba(16,185,129,0.04)] border-b border-[rgba(16,185,129,0.12)]">
            <div>
              <span className="font-bold text-[14px] text-[var(--color-accent-green)]">{tempDist}, {tempState}</span>
              {gpsError && <div className="text-[11px] mt-1" style={{ color: 'var(--color-accent-amber)' }}>{gpsError}</div>}
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={onUseCurrentLocation} className="btn btn-outline py-[7px] px-[14px] text-[13px]">Use GPS</button>
              <button
                type="button"
                onClick={() => { onApply(tempState, tempDist); onClose(); }}
                className="btn btn-green py-[7px] px-[18px] text-[13px]"
              >
                Apply Location
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-[1fr_1fr] flex-1 overflow-hidden min-h-[300px]">
          <div className="flex flex-col border-r border-[rgba(255,255,255,0.07)] min-h-0">
            <div className="p-4 bg-[rgba(255,255,255,0.015)] border-b border-[rgba(255,255,255,0.04)]">
              <div className="text-[10px] font-bold tracking-[1px] text-[var(--color-text-dim)] mb-2.5">STATE ({filteredStates.length})</div>
              <input
                value={stateSearch}
                onChange={(event) => setStateSearch(event.target.value)}
                placeholder="Search state..."
                className="input py-2 px-3 text-[13px]"
              />
            </div>
            <div className="flex-1 overflow-y-auto p-2 border-t border-[rgba(255,255,255,0.02)]">
              {filteredStates.map((state) => (
                <button
                  key={state}
                  type="button"
                  onClick={() => {
                    setTempState(state);
                    setTempDist(SUPPORTED_KARNATAKA_DISTRICTS[0]);
                    setDistSearch('');
                  }}
                  className="w-full text-left py-[9px] px-3.5 rounded-lg text-[13px] font-semibold mb-0.5 cursor-pointer transition-all duration-150"
                  style={{
                    background: tempState === state ? 'rgba(220,38,38,0.1)' : 'transparent',
                    color: tempState === state ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                  }}
                >
                  {state}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col min-h-0">
            <div className="p-4 bg-[rgba(255,255,255,0.015)] border-b border-[rgba(255,255,255,0.04)]">
              <div className="text-[10px] font-bold tracking-[1px] text-[var(--color-text-dim)] mb-2.5">DISTRICT ({districts.length})</div>
              <input
                value={distSearch}
                onChange={(event) => setDistSearch(event.target.value)}
                placeholder="Search district..."
                className="input py-2 px-3 text-[13px]"
              />
            </div>
            <div className="flex-1 overflow-y-auto p-2 border-t border-[rgba(255,255,255,0.02)]">
              {filteredDists.map((district) => (
                <button
                  key={district}
                  type="button"
                  onClick={() => setTempDist(district)}
                  className="w-full text-left py-[9px] px-3.5 rounded-lg text-[13px] font-semibold mb-0.5 cursor-pointer transition-all duration-150"
                  style={{
                    background: tempDist === district ? 'rgba(67,97,238,0.1)' : 'transparent',
                    color: tempDist === district ? 'var(--color-accent-blue)' : 'var(--color-text-secondary)',
                  }}
                >
                  {district}
                </button>
              ))}
              {filteredDists.length === 0 && (
                <div className="text-[13px] text-[rgba(255,255,255,0.3)] p-2.5">No districts found</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
