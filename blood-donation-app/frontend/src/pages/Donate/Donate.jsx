import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { BLOOD_TYPES } from '../../utils/constants';
import { generateId } from '../../utils/formatters';
import FormField from '../../components/FormField/FormField';

export default function Donate() {
  const { donorForm: form, setDonorForm: setForm, submitted, setSubmitted } = useApp();
  const [step, setStep] = useState(1);
  const update = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  if (submitted === 'donor') {
    return (
      <div className="card text-center py-[60px] px-5 flex flex-col items-center">
        <div className="text-[60px] mb-3.5">✅</div>
        <h2 className="text-[28px] font-extrabold mb-2" style={{ color: 'var(--color-accent-green)' }}>Registration Successful!</h2>
        <p className="max-w-[400px] leading-[1.6]" style={{ color: 'rgba(255,255,255,0.5)' }}>
          You're now a registered donor. We'll notify you when your blood is needed nearby.
        </p>
        <div className="mt-[30px] p-4 rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] text-[15px]">
          Donor ID: <strong style={{ color: 'var(--color-primary)' }}>{generateId('DNR')}</strong>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-[30px] items-start max-w-[1000px] mx-auto">
      <div className="card flex-1 max-w-[640px] p-[28px]">
        {/* Step Tabs */}
        <div className="flex gap-2.5 mb-6 pb-4 border-b border-[rgba(255,255,255,0.06)] overflow-x-auto">
          {['Personal Info', 'Medical', 'Review'].map((s, i) => (
            <button
              key={s}
              onClick={() => setStep(i + 1)}
              className="py-1.5 px-3.5 rounded-[9px] text-[13px] font-semibold tracking-[0.3px] whitespace-nowrap transition-all duration-200 cursor-pointer"
              style={{
                background: step === i + 1 ? 'rgba(220,38,38,0.1)' : 'transparent',
                color: step === i + 1 ? 'var(--color-primary)' : 'rgba(255,255,255,0.4)',
              }}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Step 1: Personal Info */}
        {step === 1 && (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-[18px]">
              <FormField label="Full Name *" value={form.name} onChange={update('name')} placeholder="Full name" />
              <FormField label="Age *" value={form.age} onChange={update('age')} placeholder="Age" type="number" />
            </div>
            <div className="grid grid-cols-2 gap-[18px]">
              <FormField label="Phone *" value={form.phone} onChange={update('phone')} placeholder="+91 XXXXX XXXXX" />
              <FormField label="Email" value={form.email} onChange={update('email')} placeholder="email@example.com" type="email" />
            </div>
            <div className="grid grid-cols-2 gap-[18px]">
              <div className="form-group">
                <label className="label">Blood Type *</label>
                <select value={form.blood} onChange={(e) => update('blood')(e.target.value)} className="input">
                  {BLOOD_TYPES.map((b) => <option key={b}>{b}</option>)}
                </select>
              </div>
              <FormField label="Weight (kg) *" value={form.weight} onChange={update('weight')} placeholder="Min 50 kg" type="number" />
            </div>
            <FormField label="Full Address *" value={form.address} onChange={update('address')} placeholder="Street, City, State, PIN" />
            <button onClick={() => setStep(2)} className="btn btn-red mt-2 py-3 text-[15px]">Continue →</button>
          </div>
        )}

        {/* Step 2: Medical */}
        {step === 2 && (
          <div className="flex flex-col gap-4">
            <FormField label="Last Donation Date" value={form.lastDonated} onChange={update('lastDonated')} type="date" />
            <div className="form-group">
              <label className="label">Medical Conditions</label>
              <textarea
                value={form.medical}
                onChange={(e) => update('medical')(e.target.value)}
                placeholder="List conditions or 'None'"
                className="input min-h-[100px] resize-y"
              />
            </div>
            <div className="p-4 rounded-xl bg-[rgba(16,185,129,0.06)] border border-[rgba(16,185,129,0.2)] mt-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wider mb-2.5" style={{ color: 'var(--color-accent-green)' }}>📋 Eligibility Check</div>
              <div className="flex flex-col gap-2">
                {['Age 18–65', 'Weight ≥ 50 kg', 'Hb ≥ 12.5 g/dL', 'No fever/infections', 'Last donation 3+ months ago'].map((c, i) => (
                  <div key={i} className="text-[13px] font-semibold text-[rgba(255,255,255,0.7)] flex items-center gap-[9px]">
                    <span className="text-[11px]" style={{ color: 'var(--color-accent-green)' }}>✔</span> {c}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex gap-3 mt-2">
              <button onClick={() => setStep(1)} className="btn btn-outline py-3 px-5 text-[14px]">← Back</button>
              <button onClick={() => setStep(3)} className="btn btn-red flex-1 py-3 text-[15px]">Review →</button>
            </div>
          </div>
        )}

        {/* Step 3: Review */}
        {step === 3 && (
          <div className="flex flex-col gap-5">
            <div className="p-5 rounded-xl bg-[rgba(255,255,255,0.03)] flex flex-col gap-[14px]">
              {[['Name', form.name], ['Age', form.age], ['Blood', form.blood], ['Phone', form.phone], ['Weight', form.weight + ' kg'], ['Address', form.address]].map(([k, v]) => (
                <div key={k} className="flex justify-between items-center text-[14px] pb-[14px] last:border-0 last:pb-0" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <span style={{ color: 'var(--color-text-muted)' }}>{k}</span>
                  <span className="font-semibold text-right max-w-[60%]">{v || '—'}</span>
                </div>
              ))}
            </div>
            <label className="flex gap-3 items-start p-3 bg-[rgba(255,255,255,0.02)] rounded-lg cursor-pointer">
              <input type="checkbox" checked={form.consent} onChange={(e) => update('consent')(e.target.checked)} className="mt-1 w-4 h-4 cursor-pointer" />
              <span className="text-[13px] leading-[1.5]" style={{ color: 'var(--color-text-secondary)' }}>I confirm all information is accurate and consent to be contacted for donation purposes.</span>
            </label>
            <div className="flex gap-3 mt-2">
              <button onClick={() => setStep(2)} className="btn btn-outline py-3 px-5 text-[14px]">← Back</button>
              <button
                onClick={() => setSubmitted('donor')}
                disabled={!form.consent || !form.name}
                className="btn btn-green flex-1 py-3 text-[15px]"
              >
                ✓ Submit Registration
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Sidebar */}
      <div className="card w-[280px] p-[22px] flex-shrink-0">
        <div className="text-[11px] font-bold tracking-wider mb-5" style={{ color: 'var(--color-text-dim)' }}>WHY DONATE?</div>
        <div className="flex flex-col gap-[18px]">
          {[['💉', 'Saves up to 3 lives per donation'], ['⏱', 'Only 10–15 minutes'], ['🔄', 'Donate every 3 months'], ['🏆', 'Earn badges & certificates']].map(([i, t]) => (
            <div key={t} className="flex items-center gap-[14px]">
              <span className="text-xl p-1.5 rounded-lg bg-[rgba(255,255,255,0.03)]">{i}</span>
              <span className="text-[13px] font-medium leading-[1.3]" style={{ color: 'rgba(255,255,255,0.7)' }}>{t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
