import { statuses } from "./orderStatuses.js";

function StatusBadge({ status }) {
  const st = statuses[status] ?? {
    label: status,
    cls: "bg-surface-2 text-muted",
  };
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-xs whitespace-nowrap ${st.cls}`}
    >
      {st.label}
    </span>
  );
}

export default StatusBadge;
