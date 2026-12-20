import { syncStatus } from "../api/bitrix.js";
import { api } from "../api/index.js";
import useResource from "./useResource.js";
import { syncStatus } from "../api/bitrix.js";

export function useOrders() {
  const {
    data: orders,
    setData: setOrders,
    ...resource
  } = useResource(api.orders.getAll);

  const changeStatus = async (id, status) => {
    const updated = await api.orders.update(id, { status });
    if (updated.bitrixLeadId)
      syncStatus(updated.bitrixLeadId, status).catch(() => {});
    setOrders((prev) => prev.map((b) => (b.id === id ? updated : b)));
  };

  return { orders, ...resource, changeStatus };
}
