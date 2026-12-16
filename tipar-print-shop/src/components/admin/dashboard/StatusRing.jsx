import { statuses } from "../orders/orderStatuses.js";
import Card from "../../ui/Card.jsx";

function StatusRing({ orders }) {
  const total = orders.length;
  const items = Object.entries(statuses).map(([key, st]) => ({
    label: st.label,
    color: st.color,
    count: orders.filter((b) => b.status === key).length,
  }));

  let acc = 0;
  const stops = items
    .map((i) => {
      const from = acc;
      acc += total ? (i.count / total) * 100 : 0;
      return `${i.color} ${from}% ${acc}%`;
    })
    .join(", ");

  return (
    <Card title="Заявки по статусам" className="flex h-full flex-col p-5">
      <div className="flex flex-1 flex-col items-center justify-center gap-6 py-4 sm:flex-row">
        <div
          role="img"
          aria-label={`Всего заявок: ${total}`}
          className="relative h-40 w-40 shrink-0 rounded-full"
          style={{
            background: total ? `conic-gradient(${stops})` : "var(--surface-2)",
          }}
        >
          <div className="absolute inset-4 flex flex-col items-center justify-center rounded-full bg-surface">
            <span className="text-3xl font-semibold">{total}</span>
            <span className="text-xs text-muted">заявок</span>
          </div>
        </div>

        <ul className="space-y-3 text-sm">
          {items.map((i) => (
            <li key={i.label} className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: i.color }}
              />
              {i.label}: <b>{i.count}</b>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

export default StatusRing;
