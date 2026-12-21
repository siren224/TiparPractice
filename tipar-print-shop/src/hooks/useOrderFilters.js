import { useState } from "react";

const defaultFilters = { search: "", status: "all", order: "new" };

export function useOrderFilters(orders, products) {
  const [filters, setFilters] = useState(defaultFilters);
  const update = (key, value) => setFilters({ ...filters, [key]: value });
  const reset = () => setFilters(defaultFilters);

  const query = filters.search.trim().toLowerCase();
  const names = new Map(products.map((s) => [s.id, s.name]));
  const productName = (b) => names.get(b.productId) ?? "";

  const visible = orders
    .filter((b) => filters.status === "all" || b.status === filters.status)
    .filter(
      (b) =>
        !query ||
        b.client.toLowerCase().includes(query) ||
        b.phone.includes(query) ||
        productName(b).toLowerCase().includes(query) ||
        String(b.number) === query.replace("№", ""),
    )
    .sort((a, b) =>
      filters.order === "new"
        ? b.createdAt.localeCompare(a.createdAt)
        : a.createdAt.localeCompare(b.createdAt),
    );

  return { filters, update, reset, visible };
}
