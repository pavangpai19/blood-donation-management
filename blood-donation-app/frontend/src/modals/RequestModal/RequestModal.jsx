import { useState } from 'react';
import { BLOOD_TYPES } from '../../utils/constants';
import { urgencyColor } from '../../utils/colors';
import { generateId } from '../../utils/formatters';
import Chip from '../../components/Chip/Chip';
import FormField from '../../components/FormField/FormField';

export default function RequestModal({ target, type, onClose }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    patientName: '', contact: '', units: 1, reason: '', urgency: 'high', hospital: '', notes: '',
  });
  const [done, setDone] = useState(false);
  const [reqId] = useState(generateId('REQ'));

  const update = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  if (!target) return null;
  const isDonor = type === 'donor';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-5 bg-[rgba(0,0,0,0.6)] backdrop-blur-sm animate-[fade-in_0.25s_ease-out]" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="bg-[#111827] w-full max-w-[600px] border border-[rgba(255,255,255,0.06)] rounded-[20px] shadow-[0_40px_100px_rgba(0,0,0,0.7)] flex flex-col animate-[slide-up_0.3s_ease-out] relative">
        {/* Header */}
        <div className="flex justify-between items-center px-7 pt-7 pb-5">
          <div className="flex items-center gap-3.5">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
              style={{
                background: isDonor ? 'rgba(220,38,38,0.1)' : 'rgba(67,97,238,0.1)',
                border: `1px solid ${isDonor ? 'rgba(220,38,38,0.2)' : 'rgba(67,97,238,0.2)'}`,
              }}
            >
              {isDonor ? '🩸' : '🏥'}
            </div>
            <div>
              <div className="font-extrabold text-[18px] mb-0.5">
                {isDonor ? 'Request Local Donor' : 'Request Blood from Hospital'}
              </div>
              <div className="text-[13px] text-[var(--color-text-dim)]">
                {isDonor
                  ? `${target.name} · ${target.blood} · ${target.area}`
                  : `${target.name} · ${target.distance} km away`}
              </div>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center text-sm bg-[rgba(255,255,255,0.04)] border-none text-[rgba(255,255,255,0.5)] cursor-pointer transition-all hover:bg-[rgba(255,255,255,0.1)] hover:text-[#fff]">✕</button>
        </div>

        {/* Info Chips */}
        <div className="px-7 pb-5 flex gap-2.5 overflow-x-auto">
          {isDonor ? (
            <>
              <Chip icon="🩸" label="Blood" value={target.blood} color="var(--color-primary)" />
              <Chip icon="📍" label="Distance" value={target.distance + ' km'} color="var(--color-accent-blue)" />
              <Chip icon="🕒" label="ETA" value={target.eta} color="var(--color-accent-green)" />
              <Chip icon="💉" label="Donations" value={target.donations} color="var(--color-accent-amber)" />
            </>
          ) : (
            <>
              <Chip icon="📍" label="Distance" value={target.distance + ' km'} color="var(--color-accent-blue)" />
              <Chip icon="🕒" label="ETA" value={target.eta} color="var(--color-accent-green)" />
              <Chip icon="📞" label="Phone" value={target.phone} color="rgba(255,255,255,0.5)" />
              <Chip icon="🏨" label="Beds" value={target.beds} color="var(--color-accent-amber)" />
            </>
          )}
        </div>

        {/* Success State */}
        {done ? (
          <div className="px-7 py-8 text-center bg-[rgba(16,185,129,0.02)] border-t border-[rgba(16,185,129,0.1)] rounded-b-[20px]">
            <div className="text-[60px] mb-3.5 leading-none">✅</div>
            <div className="font-extrabold text-[22px] text-[var(--color-accent-green)] mb-2">Request Submitted!</div>
            <div className="text-[14px] text-[rgba(255,255,255,0.5)] mb-5.5 max-w-[80%] mx-auto leading-[1.4]">
              {isDonor ? `${target.name} has been notified.` : `${target.name} blood bank team has been alerted.`}
            </div>
            <div className="bg-[#111827] border border-[rgba(255,255,255,0.06)] p-4 rounded-xl mx-auto w-fit mb-6 shadow-md">
              <div className="text-[11px] font-bold tracking-[1px] text-[rgba(255,255,255,0.4)] mb-1.5">REQUEST ID</div>
              <div className="font-extrabold text-[22px] text-[var(--color-accent-green)]">{reqId}</div>
            </div>
            <button onClick={onClose} className="btn btn-red py-3 px-10 text-[14px]">Close</button>
          </div>
        ) : (
          <div className="bg-[rgba(255,255,255,0.015)] border-t border-[rgba(255,255,255,0.04)] rounded-b-[20px] flex-1">
            {/* Step Indicator */}
            <div className="flex justify-between items-center p-7 pb-5">
              {['Patient Details', 'Request Info', 'Confirm & Send'].map((s, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 relative z-10 transition-opacity duration-300" style={{ opacity: step === i + 1 ? 1 : 0.4 }}>
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[13px] font-bold z-10 transition-colors duration-300 shadow-sm"
                    style={{ background: step >= i + 1 ? 'var(--color-primary)' : 'rgba(255,255,255,0.1)' }}
                  >
                    {step > i + 1 ? '✓' : i + 1}
                  </div>
                  <span className="text-[13px] whitespace-nowrap" style={{ fontWeight: step === i + 1 ? 600 : 400 }}>{s}</span>
                  {i < 2 && <div className="absolute top-[14px] left-[50%] w-full h-[3px] bg-[rgba(255,255,255,0.06)] rounded-sm -z-10" />}
                  {i < 2 && step > i + 1 && <div className="absolute top-[14px] left-[50%] w-full h-[3px] bg-[var(--color-primary)] rounded-sm -z-10 transition-all duration-300" />}
                </div>
              ))}
            </div>

            {/* Step Content */}
            <div className="px-7 pb-7">
              {step === 1 && (
                <div className="flex flex-col gap-[18px] animate-[fade-in_0.3s]">
                  <div className="grid grid-cols-2 gap-4">
                    <FormField label="Patient Name *" value={form.patientName} onChange={update('patientName')} placeholder="Full name" />
                    <FormField label="Contact *" value={form.contact} onChange={update('contact')} placeholder="+91 XXXXX XXXXX" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="form-group">
                      <label className="label">Blood Type</label>
                      <select className="input">
                        {BLOOD_TYPES.map((b) => <option key={b}>{b}</option>)}
                      </select>
                    </div>
                    <FormField label="Units *" value={form.units} onChange={update('units')} placeholder="1" type="number" />
                  </div>
                  <div className="flex justify-end mt-2">
                    <button
                      onClick={() => setStep(2)}
                      disabled={!form.patientName || !form.contact}
                      className="btn btn-red py-3 px-8 text-[14px]"
                    >
                      Next →
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="flex flex-col gap-[18px] animate-[fade-in_0.3s]">
                  <div className="form-group">
                    <label className="label">Urgency Level *</label>
                    <div className="flex gap-2.5">
                      {['critical', 'high', 'medium', 'low'].map((u) => (
                        <button
                          key={u}
                          onClick={() => update('urgency')(u)}
                          className="flex-1 py-11px rounded-lg font-bold text-[13px] capitalize cursor-pointer transition-all duration-200 border"
                          style={{
                            borderColor: form.urgency === u ? urgencyColor(u) : 'rgba(255,255,255,0.1)',
                            background: form.urgency === u ? urgencyColor(u) + '22' : 'var(--color-bg-surface)',
                            color: form.urgency === u ? urgencyColor(u) : 'rgba(255,255,255,0.35)',
                          }}
                        >
                          {u}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="label">Reason *</label>
                    <textarea
                      value={form.reason}
                      onChange={(e) => update('reason')(e.target.value)}
                      placeholder="E.g., Surgery, accident..."
                      className="input min-h-[80px] resize-y"
                    />
                  </div>
                  <div className="flex gap-2.5 mt-2">
                    <button onClick={() => setStep(1)} className="btn btn-outline py-3 px-6 text-[14px]">← Back</button>
                    <button
                      onClick={() => setStep(3)}
                      disabled={!form.reason}
                      className="btn btn-red flex-1 py-3 text-[14px]"
                    >
                      Review →
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="flex flex-col gap-[22px] animate-[fade-in_0.3s]">
                  <div className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] rounded-xl p-5 flex flex-col gap-[14px] shadow-sm">
                    {[
                      ['To', target.name, '#fff'],
                      ['Patient', form.patientName, '#fff'],
                      ['Contact', form.contact, 'rgba(255,255,255,0.7)'],
                      ['Units', form.units + ' unit(s)', 'var(--color-accent-amber)'],
                      ['Urgency', form.urgency.toUpperCase(), urgencyColor(form.urgency)],
                      ['ETA', target.eta, 'var(--color-accent-green)'],
                      ['Reason', form.reason, 'rgba(255,255,255,0.6)'],
                    ].map(([k, v, c]) => (
                      <div key={k} className="flex justify-between items-center text-[14px] pb-[14px] border-b border-[rgba(255,255,255,0.04)] last:border-0 last:pb-0">
                        <span style={{ color: 'rgba(255,255,255,0.4)' }}>{k}</span>
                        <span className="font-semibold text-right max-w-[60%]" style={{ color: c }}>{v}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2.5">
                    <button onClick={() => setStep(2)} className="btn btn-outline py-3 px-6 text-[14px]">← Back</button>
                    <button onClick={() => setDone(true)} className="btn btn-green flex-1 py-3 text-[14px]">✓ Confirm & Send</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
