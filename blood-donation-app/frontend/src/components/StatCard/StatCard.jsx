export default function StatCard({ icon, label, value, color, detail }) {
  return (
    <div className="card flex items-center gap-3">
      <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0" style={{ background: color + '22' }}>
        {icon}
      </div>
      <div>
        <div className="text-xs mb-0.5" style={{ color: 'var(--color-text-muted)' }}>{label}</div>
        <div className="text-[22px] font-extrabold tracking-tight" style={{ color }}>{value}</div>
        {detail && <div className="text-[11px] mt-0.5" style={{ color: 'var(--color-text-ghost)' }}>{detail}</div>}
      </div>
    </div>
  );
}
