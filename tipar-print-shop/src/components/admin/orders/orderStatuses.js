export const statuses = {
  new: {
    label: "Новая",
    color: "var(--primary)",
    cls: "bg-primary/15 text-accent",
    next: "in_progress",
    action: "Взять в работу",
  },
  in_progress: {
    label: "В работе",
    color: "#f59e0b",
    cls: "bg-amber-500/15 text-amber-500",
    prev: "new",
    next: "done",
    action: "Завершить",
  },
  done: {
    label: "Выполнена",
    color: "#10b981",
    cls: "bg-emerald-500/15 text-emerald-500",
    prev: "in_progress",
  },
};
