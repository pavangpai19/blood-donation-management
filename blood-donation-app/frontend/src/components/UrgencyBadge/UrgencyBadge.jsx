import { urgencyColor } from '../../utils/colors';

export default function UrgencyBadge({ urgency }) {
  const color = urgencyColor(urgency);
  return (
    <span
      className="rounded-md px-2.5 py-0.5 text-[11px] font-semibold"
      style={{ background: color + '22', color }}
    >
      {urgency}
    </span>
  );
}
