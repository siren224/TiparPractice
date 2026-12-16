import { statuses } from "../orders/orderStatuses.js";
import Card from "../../ui/Card.jsx";
import { formatDate, formatPrice } from "../../../utils/format.js";

function RecentOrders({ orders, products }) {
  const recent = [...orders]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  return (
    <Card title="Последние заявки">
      {recent.length === 0 ? (
        <p className="mt-4 text-sm text-muted">Заявок пока нет</p>
      ) : (
        <ul className="mt-2 divide-y divide-line">
          {recent.map((b) => {
            const product = products.find((s) => s.id === b.productId);
            const st = statuses[b.status];
            const date = formatDate(b.createdAt, {
              day: "numeric",
              month: "short",
            });
            return (
              <li
                key={b.id}
                className="flex items-center justify-between gap-3 py-3 text-sm"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">{b.client}</p>
                  <p className="truncate text-xs text-muted">
                    {product?.name ?? "Продукция удалена"} · {b.quantity} шт. · {date}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-medium">
                    {formatPrice(b.total)}
                  </p>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${st.cls}`}
                  >
                    {st.label}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}

export default RecentOrders;
