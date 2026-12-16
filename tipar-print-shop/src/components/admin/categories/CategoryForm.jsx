import { useState } from "react";
import Card from "../../ui/Card.jsx";
import Button from "../../ui/Button.jsx";

function CategoryForm({ initialName = "", takenNames, onSave, onCancel }) {
  const [name, setName] = useState(initialName);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const value = name.trim();

    if (!value) return setError("Введите имя");
    if (value.length < 2) return setError("Минимум 2 символа");
    if (value.length > 40) return setError("Не длиннее 40 символов");
    if (takenNames.includes(value.toLocaleLowerCase()))
      return setError("Такая категория уже есть");

    setSaving(true);
    try {
      await onSave(value);
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <Card className="mt-6 p-5">
      <form onSubmit={handleSubmit}>
        <h2 className="mb-3 font-semibold">
          {initialName ? "Переименовать категорию" : "Новая категория"}
        </h2>
        <input
          autoFocus
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError("");
          }}
          placeholder="Название категории"
          className="w-full rounded-xl bg-surface-2 px-4 py-2.5 text-sm outline-none"
        />
        {error && <p className="mt-2 text-sm text-red-500">{error}</p>}

        <div className="mt-4 flex gap-2">
          <Button type="submit" disabled={saving} className="!py-2">
            {saving ? "Сохраняю..." : "Сохранить"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="!py-2"
          >
            Отмена
          </Button>
        </div>
      </form>
    </Card>
  );
}

export default CategoryForm;
