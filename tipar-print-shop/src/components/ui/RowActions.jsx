import { Pencil, Trash2 } from "lucide-react";

const btn =
  "flex h-8 w-8 items-center justify-center rounded-lg border border-line transition";

function RowActions({ onEdit, onDelete, deleteDisabled = false, deleteHint }) {
  return (
    <div className="flex justify-end gap-2">
      <button
        onClick={onEdit}
        aria-label="Изменить"
        title="Изменить"
        className={`${btn} cursor-pointer text-muted hover:bg-surface-2 hover:text-ink`}
      >
        <Pencil className="h-4 w-4" />
      </button>
      <button
        onClick={onDelete}
        disabled={deleteDisabled}
        aria-label="Удалить"
        title={deleteDisabled ? deleteHint : "Удалить"}
        className={`${btn} ${
          deleteDisabled
            ? "cursor-not-allowed text-muted opacity-40"
            : "cursor-pointer text-red-500 hover:bg-red-500/10"
        }`}
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}

export default RowActions;
