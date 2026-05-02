import { BLOOD_TYPES } from '../../utils/constants';

export default function BloodTypeSelector({ selected, onSelect }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {BLOOD_TYPES.map((bt) => (
        <button
          key={bt}
          onClick={() => onSelect(bt)}
          className="py-1.5 px-3.5 rounded-lg font-bold text-[13px] cursor-pointer transition-all duration-150"
          style={{
            background: selected === bt ? 'rgba(220,38,38,0.13)' : 'transparent',
            border: `1px solid ${selected === bt ? 'var(--color-primary)' : 'var(--color-border-medium)'}`,
            color: selected === bt ? 'var(--color-primary)' : 'var(--color-text-muted)',
            fontFamily: 'inherit',
          }}
        >
          {bt}
        </button>
      ))}
    </div>
  );
}
