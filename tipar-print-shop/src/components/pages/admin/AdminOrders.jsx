import OrdersTable from "../../admin/orders/OrdersTable.jsx";
import OrderFilters from "../../admin/orders/OrderFilters.jsx";
import { useOrders } from "../../../hooks/useOrders.js";
import { useProducts } from "../../../hooks/useProducts.js";
import { useOrderFilters } from "../../../hooks/useOrderFilters.js";
import { useState } from "react";
import { statuses } from "../../admin/orders/orderStatuses.js";
import PageHeader from "../../ui/PageHeader.jsx";
import DataState from "../../ui/DataState.jsx";

function AdminOrders() {
  const {
    orders,
    loading: bLoading,
    error: bError,
    reload: reloadOrders,
    changeStatus,
  } = useOrders();
  const {
    products,
    loading: sLoading,
    error: sError,
    reload: reloadProducts,
  } = useProducts();

  const { filters, update, reset, visible } = useOrderFilters(
    orders,
    products,
  );

  const [busyId, setBusyId] = useState(null);
  const [actionError, setActionError] = useState("");

  const loading = bLoading || sLoading;
  const error = bError || sError;
  const retry = () => {
    reloadOrders();
    reloadProducts();
  };

  async function handleAction(order, direction) {
    const target = statuses[order.status]?.[direction];
    if (!target) {
      setActionError("Невозможно изменить статус заявки.");
      return;
    }
    setBusyId(order.id);
    setActionError("");
    try {
      await changeStatus(order.id, target);
    } catch (err) {
      setActionError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div>
      <PageHeader eyebrow="Заказы" title="Заявки" />
      <div className="mt-6">
        <DataState
          loading={loading}
          error={error}
          empty={orders.length === 0}
          emptyText="Заявок пока нет"
          errorTitle="Не удалось загрузить заявки"
          onRetry={retry}
        >
          <>
            <OrderFilters filters={filters} onChange={update} />
            <p className="my-3 text-sm text-muted">
              Найдено: <b>{visible.length}</b> из {orders.length}
            </p>
            {actionError && (
              <p className="mb-3 text-sm text-red-500">{actionError}</p>
            )}
            {visible.length > 0 ? (
              <OrdersTable
                orders={visible}
                products={products}
                onAction={handleAction}
                busyId={busyId}
              />
            ) : (
              <p className="py-10 text-center text-muted">
                Ничего не найдено.{" "}
                <button
                  onClick={reset}
                  className="cursor-pointer underline hover:text-ink"
                >
                  Сбросить фильтры
                </button>
              </p>
            )}
          </>
        </DataState>
      </div>
    </div>
  );
}

export default AdminOrders;
