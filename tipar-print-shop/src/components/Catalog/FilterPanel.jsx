const title = "mb-3 text-xs uppercase tracking-widest text-muted";

function FilterPanel({ filters, categories, onChange, onReset }) {
  return (
    <aside className="h-fit rounded-3xl bg-surface-2 p-6 lg:sticky lg:top-24">
      <h2 className="mb-5 text-lg font-semibold">Фильтры</h2>

      <h3 className={title}>Категория</h3>
      <div className="mb-6 flex flex-wrap gap-2">
        {["all", ...categories].map((c) => (
          <button
            key={c}
            onClick={() => onChange("category", c)}
            className={`rounded-full px-3 py-2 text-sm cursor-pointer transition ${
              c === "all" ? "col-span-2" : ""
            } ${
              filters.category === c
                ? "bg-primary text-white"
                : "bg-surface hover:bg-surface-2"
            }`}
          >
            {c === "all" ? "Все" : c}
          </button>
        ))}
      </div>

      <h3 className={title}>Цена за 1 шт., руб.</h3>
      <div className="mb-6 flex items-center gap-2">
        <input
          type="number"
          min="0"
          placeholder="от"
          value={filters.min}
          onChange={(e) => onChange("min", e.target.value)}
          className="w-full rounded-xl bg-surface px-3 py-2 text-sm outline-none"
        />
        <span className="text-muted">—</span>
        <input
          type="number"
          min="0"
          placeholder="до"
          value={filters.max}
          onChange={(e) => onChange("max", e.target.value)}
          className="w-full rounded-xl bg-surface px-3 py-2 text-sm outline-none"
        />
      </div>

      <label className="mb-6 flex cursor-pointer items-center justify-between rounded-xl border border-transparent bg-surface px-4 py-3 text-sm has-[:checked]:border-primary">
        Только принимаемые к заказу
        <input
          type="checkbox"
          checked={filters.available}
          onChange={(e) => onChange("available", e.target.checked)}
          className="h-4 w-4 accent-primary"
        />
      </label>

      <button
        onClick={onReset}
        className="cursor-pointer text-sm text-muted underline underline-offset-4 hover:text-ink"
      >
        Сбросить всё
      </button>
    </aside>
  );
}

export default FilterPanel;
