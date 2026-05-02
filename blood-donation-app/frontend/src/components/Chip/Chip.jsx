export default function Chip({ icon, label, value, color }) {
  return (
    <div className="rounded-[10px] py-2 px-3.5" style={{ background: 'var(--color-bg-surface)' }}>
      <div className="text-[11px] mb-0.5" style={{ color: 'var(--color-text-dim)' }}>{icon} {label}</div>
      <div className="font-bold text-sm" style={{ color }}>{value}</div>
    </div>
  );
}
