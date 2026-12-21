import { api } from "./index.js";

const PROXY = "http://localhost:3002/api/bitrix";

async function post(path, body) {
  const res = await fetch(PROXY + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const e = await res.json().catch(() => ({}));
    throw new Error(e.error || "Прокси Битрикса недоступен");
  }
  return res.json();
}

export async function sendToBitrix(order, product) {
  const { leadId } = await post("/lead", {
    ...order,
    productName: product.name,
  });
  return api.orders.update(order.id, { bitrixLeadId: leadId });
}

export const syncStatus = (leadId, status) =>
  post("/status", { leadId, status });
