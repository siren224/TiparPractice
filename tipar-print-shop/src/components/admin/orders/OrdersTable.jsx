import { statuses } from "./orderStatuses.js";
import { Undo2 } from "lucide-react";
import Card from "../../ui/Card.jsx";
import { formatDate, formatPrice } from "../../../utils/format.js";
import Button from "../../ui/Button.jsx";
import StatusBadge from "./StatusBadge.jsx";

const cell = "px-3 py-3";

function OrdersTable({ orders, products, onAction, busyId }) {
  return (
    <Card className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-line text-xs uppercase tracking-widest text-muted">
          <tr>
            <th className={`${cell} hidden lg:table-cell font-medium`}>№</th>
            <th className={`${cell} font-medium`}>Клиент</th>
            <th className={`${cell} hidden md:table-cell font-medium`}>
              Продукция
            </th>
            <th className={`${cell} hidden lg:table-cell font-medium`}>Срок</th>
            <th
              className={`${cell} hidden md:table-cell text-right font-medium`}
            >
              Сумма
            </th>
            <th className={`${cell} hidden md:table-cell font-medium`}>
              Статус
            </th>
            <th className={`${cell} text-right font-medium`}>Действия</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {orders.map((o) => {
            const product = products.find((p) => p.id === o.productId);
            const st = statuses[o.status];
            const name = product?.name ?? "Продукция удалена";
            const details = `${o.quantity} шт. · ${o.format} · ${o.paper}`;
            return (
              <tr key={o.id} className="align-top hover:bg-surface-2/50 transition">
                <td className={`${cell} hidden lg:table-cell text-muted`}>
                  №{o.number}
                </td>
                <td className={`${cell} font-medium`}>
                  {o.client}
                  <p className="text-xs font-normal text-muted">{o.phone}</p>
                  {o.comment && (
                    <p className="mt-1 max-w-xs text-xs font-normal text-muted">
                      «{o.comment}»
                    </p>
                  )}
                  <div className="mt-1 space-y-1 font-normal md:hidden">
                    <p className="text-xs text-muted">
                      {name} · {details} · {formatPrice(o.total)}
                    </p>
                    <StatusBadge status={o.status} />
                  </div>
                </td>
                <td className={`${cell} hidden md:table-cell`}>
                  {name}
                  <p className="text-xs text-muted">{details}</p>
                </td>
                <td
                  className={`${cell} hidden lg:table-cell whitespace-nowrap text-muted`}
                >
                  до {formatDate(o.deadline)}
                  <p className="text-xs">создана {formatDate(o.createdAt)}</p>
                </td>
                <td
                  className={`${cell} hidden md:table-cell whitespace-nowrap text-right font-medium`}
                >
                  {formatPrice(o.total)}
                </td>
                <td className={`${cell} hidden md:table-cell`}>
                  <StatusBadge status={o.status} />
                </td>
                <td className={`${cell} text-right`}>
                  <div className="flex items-center justify-end gap-2">
                    {st?.next && (
                      <Button
                        size="sm"
                        onClick={() => onAction(o, "next")}
                        disabled={busyId === o.id}
                      >
                        {busyId === o.id ? "..." : st.action}
                      </Button>
                    )}
                    {st?.prev && (
                      <button
                        onClick={() => onAction(o, "prev")}
                        disabled={busyId === o.id}
                        title={`Вернуть в «${statuses[st.prev].label}»`}
                        aria-label="Вернуть статус назад"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-muted hover:bg-surface-2 hover:text-ink transition cursor-pointer disabled:opacity-50"
                      >
                        <Undo2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Card>
  );
}

export default OrdersTable;
