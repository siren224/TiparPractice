import { Search, X } from "lucide-react";
import { statuses } from "./orderStatuses.js";

const tabs = [
  ["all", "Все"],
  ...Object.entries(statuses).map(([key, s]) => [key, s.label]),
];

function OrderFilters({ filters, onChange, onReset }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          value={filters.search}
          onChange={(e) => onChange("search", e.target.value)}
          placeholder="Клиент, телефон, продукция или №"
          className="w-full rounded-full bg-surface-2 py-2.5 pl-10 pr-10 text-sm outline-none"
        />
        {filters.search && (
          <button
            onClick={() => onChange("search", "")}
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="grid w-full grid-cols-2 gap-1 rounded-3xl bg-surface-2 p-1 sm:flex sm:w-auto">
        {tabs.map(([key, label]) => (
          <button
            key={key}
            onClick={() => onChange("status", key)}
            className={`rounded-full px-4 py-1.5 text-center text-sm whitespace-nowrap cursor-pointer transition ${
              filters.status === key
                ? "bg-primary text-white"
                : "text-muted hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <select
        value={filters.order}
        onChange={(e) => onChange("order", e.target.value)}
        className="rounded-xl bg-surface-2 px-3 py-2 text-sm outline-none cursor-pointer"
      >
        <option value="new">Сначала новые</option>
        <option value="old">Сначала старые</option>
      </select>
    </div>
  );
}

export default OrderFilters;
