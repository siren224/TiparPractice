import { useState } from "react";
import { Link } from "react-router-dom";
import { useCategories } from "../../../hooks/useCategories.js";
import { api } from "../../../api/index.js";
import ImagePicker from "./ImagePicker.jsx";
import Card from "../../ui/Card.jsx";
import Button from "../../ui/Button.jsx";
import Field from "../../ui/Field.jsx";

const emptyForm = {
  name: "",
  category: "",
  price: "",
  minQuantity: "",
  leadDays: "",
  formats: "",
  papers: "",
  description: "",
  image: "",
  available: true,
};

const base =
  "w-full rounded-xl border bg-surface-2 px-4 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-primary/30";

const lines = (text) =>
  text
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);

function validate(f, takenNames) {
  const e = {};
  const name = f.name.trim();
  if (!name) e.name = "Введите название";
  else if (name.length < 3) e.name = "Минимум 3 символа";
  else if (name.length > 60) e.name = "Не длиннее 60 символов";
  else if (takenNames.includes(name.toLowerCase()))
    e.name = "Такая продукция уже есть";

  if (!f.category) e.category = "Выберите категорию";

  const price = Number(f.price);
  if (!(price > 0)) e.price = "Цена должна быть больше 0";
  else if (price > 1000000) e.price = "Слишком большая цена";

  const q = Number(f.minQuantity);
  if (!Number.isInteger(q) || q <= 0) e.minQuantity = "Целое число больше 0";
  else if (q > 1000000) e.minQuantity = "Слишком большой тираж";

  const d = Number(f.leadDays);
  if (!Number.isInteger(d) || d <= 0) e.leadDays = "Целое число дней больше 0";
  else if (d > 90) e.leadDays = "Не больше 90 дней";

  if (lines(f.formats).length === 0) e.formats = "Укажите хотя бы один формат";
  if (lines(f.papers).length === 0) e.papers = "Укажите хотя бы одну бумагу";

  const img = f.image.trim();
  if (img && !/^(https?:\/\/|\/|data:image\/)/.test(img))
    e.image = "Ссылка должна начинаться с http:// или https://";

  return e;
}

const toForm = (s) => ({
  name: s.name,
  category: s.category,
  price: String(s.price),
  minQuantity: String(s.minQuantity),
  leadDays: String(s.leadDays),
  formats: (s.formats ?? []).join("\n"),
  papers: (s.papers ?? []).join("\n"),
  description: s.description ?? "",
  image: s.image ?? "",
  available: s.available,
});

export default function ProductForm({ product, products, reload }) {
  const { categories } = useCategories();
  const isEdit = Boolean(product);
  const [form, setForm] = useState(product ? toForm(product) : emptyForm);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  const fieldClass = (name) =>
    `${base} ${errors[name] ? "border-red-500" : "border-line focus:border-primary"}`;

  const takenNames = products
    .filter((s) => s.id !== product?.id)
    .map((s) => s.name.toLowerCase());

  async function handleSubmit(e) {
    e.preventDefault();
    const found = validate(form, takenNames);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      e.currentTarget.elements[first]?.focus();
      return;
    }

    const data = {
      name: form.name.trim(),
      category: form.category,
      price: Number(form.price),
      minQuantity: Number(form.minQuantity),
      leadDays: Number(form.leadDays),
      formats: lines(form.formats),
      papers: lines(form.papers),
      description: form.description.trim(),
      image: form.image.trim(),
      available: form.available,
    };

    setSaving(true);
    setMessage(null);
    try {
      if (isEdit) {
        await api.products.update(product.id, data);
        setMessage({ ok: true, text: "Изменения сохранены" });
      } else {
        await api.products.create(data);
        setForm(emptyForm);
        setMessage({ ok: true, text: "Продукция добавлена" });
      }
      reload();
    } catch (err) {
      setMessage({ ok: false, text: err.message });
    } finally {
      setSaving(false);
    }
  }

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    const next = { ...form, [name]: type === "checkbox" ? checked : value };
    setForm(next);
    if (errors[name])
      setErrors({ ...errors, [name]: validate(next, takenNames)[name] });
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    if (!name) return;
    setErrors({ ...errors, [name]: validate(form, takenNames)[name] });
  };

  return (
    <div>
      <Link to="/admin/products" className="text-sm text-muted hover:text-ink">
        ← К продукции
      </Link>
      <h1 className="mt-2 text-3xl font-semibold">
        {isEdit ? "Редактирование продукции" : "Новая продукция"}
      </h1>

      <Card className="mt-6 max-w-4xl p-5">
        <form
          onSubmit={handleSubmit}
          onBlur={handleBlur}
          noValidate
          className="grid gap-6 lg:grid-cols-[1fr_300px]"
        >
          <div className="space-y-4">
            <Field label="Наименование" error={errors.name}>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className={fieldClass("name")}
                placeholder="Например, Визитки"
              />
            </Field>

            <Field label="Категория" error={errors.category}>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className={fieldClass("category")}
              >
                <option value="">Выберите категорию</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </Field>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Field label="Цена за 1 шт., руб." error={errors.price}>
                <input
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={handleChange}
                  className={fieldClass("price")}
                  placeholder="0.50"
                />
              </Field>
              <Field label="Мин. тираж, шт." error={errors.minQuantity}>
                <input
                  name="minQuantity"
                  type="number"
                  min="1"
                  value={form.minQuantity}
                  onChange={handleChange}
                  className={fieldClass("minQuantity")}
                  placeholder="100"
                />
              </Field>
              <Field label="Срок изготовления, дн." error={errors.leadDays}>
                <input
                  name="leadDays"
                  type="number"
                  min="1"
                  value={form.leadDays}
                  onChange={handleChange}
                  className={fieldClass("leadDays")}
                  placeholder="3"
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Форматы (по одному в строке)" error={errors.formats}>
                <textarea
                  name="formats"
                  rows="4"
                  value={form.formats}
                  onChange={handleChange}
                  className={`${fieldClass("formats")} resize-y`}
                  placeholder={"А5\nА4"}
                />
              </Field>
              <Field label="Бумага (по одной в строке)" error={errors.papers}>
                <textarea
                  name="papers"
                  rows="4"
                  value={form.papers}
                  onChange={handleChange}
                  className={`${fieldClass("papers")} resize-y`}
                  placeholder={"Мелованная 130 г/м²"}
                />
              </Field>
            </div>

            <Field label="Описание">
              <textarea
                name="description"
                rows="3"
                maxLength="300"
                value={form.description}
                onChange={handleChange}
                className={`${fieldClass("description")} resize-y`}
                placeholder="Коротко о продукции и вариантах отделки"
              />

              <p className="mt-1 text-right text-xs text-muted">
                {form.description.length} / 300
              </p>
            </Field>

            <label className="flex cursor-pointer items-center gap-3 text-sm">
              <input
                type="checkbox"
                name="available"
                checked={form.available}
                onChange={handleChange}
                className="h-4 w-4 accent-primary"
              />
              Принимается к заказу
            </label>
          </div>

          <ImagePicker
            value={form.image}
            inputClass={fieldClass("image")}
            error={errors.image}
            onChange={(image) => {
              setForm({ ...form, image });
              setErrors({ ...errors, image: undefined });
            }}
          />

          {message && (
            <p
              className={`text-sm ${message.ok ? "text-emerald-500" : "text-red-500"}`}
            >
              {message.text}
            </p>
          )}

          <div className="flex items-center gap-4 border-t border-line pt-4 lg:col-span-2">
            <Button type="submit" disabled={saving} className="!px-5">
              {saving
                ? "Сохраняю..."
                : isEdit
                  ? "Сохранить изменения"
                  : "Добавить продукцию"}
            </Button>
            {message && (
              <p
                className={`text-sm ${message.ok ? "text-emerald-500" : "text-red-500"}`}
              >
                {message.text}
              </p>
            )}
          </div>
        </form>
      </Card>
    </div>
  );
}
