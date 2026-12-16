import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

const defaultFilters = {
  category: "all",
  min: "",
  max: "",
  available: false,
  search: "",
  sort: "default",
};

const sorts = [
  { value: "default", label: "Обычные" },
  { value: "alphabet", label: "По алфавиту" },
  { value: "cheap", label: "Дешевле" },
  { value: "expensive", label: "Дороже" },
];

function loadFilters() {
  try {
    const filters = {
      ...defaultFilters,
      ...JSON.parse(localStorage.getItem("catalogFilters")),
    };
    return sorts.some((s) => s.value === filters.sort)
      ? filters
      : { ...filters, sort: "default" };
  } catch {
    return defaultFilters;
  }
}

export function useCatalogFilters(products) {
  const [filters, setFilters] = useState(loadFilters);
  const [params, setParams] = useSearchParams();

  // Пришли со ссылки (?category=… или ?search=…): применяем и чистим адрес
  useEffect(() => {
    if (!params.has("category") && !params.has("search")) return;
    setFilters((f) => ({
      ...defaultFilters,
      sort: f.sort,
      category: params.get("category") ?? "all",
      search: params.get("search") ?? "",
    }));
    setParams({}, { replace: true });
  }, [params, setParams]);

  useEffect(() => {
    localStorage.setItem("catalogFilters", JSON.stringify(filters));
  }, [filters]);

  const update = (key, value) => setFilters({ ...filters, [key]: value });
  const reset = () => setFilters(defaultFilters);

  const categories = [...new Set(products.map((p) => p.category))];
  const query = filters.search.trim().toLowerCase();

  const visible = products
    .filter(
      (p) => filters.category === "all" || p.category === filters.category,
    )
    .filter((p) => filters.min === "" || p.price >= Number(filters.min))
    .filter((p) => filters.max === "" || p.price <= Number(filters.max))
    .filter((p) => !filters.available || p.available)
    .filter((p) => p.name.toLowerCase().includes(query))
    .sort((a, b) => {
      if (filters.sort === "alphabet")
        return a.name.localeCompare(b.name, "ru");
      if (filters.sort === "cheap") return a.price - b.price;
      if (filters.sort === "expensive") return b.price - a.price;
      return 0;
    });

  return { filters, update, reset, categories, sorts, visible };
}
