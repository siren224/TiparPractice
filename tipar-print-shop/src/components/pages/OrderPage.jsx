import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { api } from "../../api/index.js";
import { sendToBitrix } from "../../api/bitrix.js";
import { useProducts } from "../../hooks/useProducts.js";
import { formatPrice, todayIso } from "../../utils/format.js";
import Card from "../ui/Card.jsx";
import Field from "../ui/Field.jsx";
import Button, { buttonClass } from "../ui/Button.jsx";
import DataState from "../ui/DataState.jsx";
import { sendToBitrix } from "../../api/bitrix.js";

const base =
  "w-full rounded-xl border bg-surface-2 px-4 py-2.5 text-sm outline-none transition focus:ring-2 focus:ring-primary/30";

const emptyForm = {
  productId: "",
  quantity: "",
  format: "",
  paper: "",
  deadline: "",
  client: "",
  phone: "",
  email: "",
  comment: "",
};

function validate(f, product) {
  const e = {};
  if (!product) e.productId = "Выберите продукцию";

  const qty = Number(f.quantity);
  if (!f.quantity) e.quantity = "Укажите тираж";
  else if (!Number.isInteger(qty) || qty <= 0)
    e.quantity = "Целое число больше 0";
  else if (product && qty < product.minQuantity)
    e.quantity = `Минимальный тираж: ${product.minQuantity} шт.`;
  else if (qty > 1000000) e.quantity = "Слишком большой тираж";

  if (!f.format) e.format = "Выберите формат";
  if (!f.paper) e.paper = "Выберите бумагу";

  if (!f.deadline) e.deadline = "Укажите желаемую дату готовности";
  else {
    const earliest = todayIso(product?.leadDays ?? 1);
    if (f.deadline < earliest)
      e.deadline = product
        ? `Срок изготовления от ${product.leadDays} дн., не раньше ${earliest.split("-").reverse().join(".")}`
        : "Дата не может быть в прошлом";
    else if (f.deadline > todayIso(365)) e.deadline = "Не позже чем через год";
  }

  const name = f.client.trim();
  if (!name) e.client = "Введите имя или название организации";
  else if (name.length < 2) e.client = "Минимум 2 символа";
  else if (name.length > 60) e.client = "Не длиннее 60 символов";

  const digits = f.phone.replace(/\D/g, "");
  if (!f.phone.trim()) e.phone = "Введите телефон";
  else if (
    !/^\+?[\d\s()-]+$/.test(f.phone.trim()) ||
    digits.length < 8 ||
    digits.length > 15
  )
    e.phone = "Телефон в формате +373 777 12 345";

  const email = f.email.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    e.email = "Некорректный email";

  if (f.comment.length > 500) e.comment = "Не длиннее 500 символов";
  return e;
}

function OrderForm({ products }) {
  const [params] = useSearchParams();
  const available = products.filter((p) => p.available);

  const initial = () => {
    const p = available.find((x) => x.id === params.get("product"));
    return p
      ? {
          ...emptyForm,
          productId: p.id,
          quantity: String(p.minQuantity),
          format: p.formats[0],
          paper: p.papers[0],
        }
      : emptyForm;
  };

  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState(null);

  const product = available.find((p) => p.id === form.productId);
  const total =
    product && Number(form.quantity) > 0
      ? product.price * Number(form.quantity)
      : 0;

  const fieldClass = (name) =>
    `${base} ${errors[name] ? "border-red-500" : "border-line focus:border-primary"}`;

  function handleChange(e) {
    const { name, value } = e.target;
    let next = { ...form, [name]: value };
    if (name === "productId") {
      const p = available.find((x) => x.id === value);
      next = {
        ...next,
        quantity: p ? String(p.minQuantity) : "",
        format: p ? p.formats[0] : "",
        paper: p ? p.papers[0] : "",
      };
    }
    setForm(next);
    const fresh = validate(
      next,
      available.find((x) => x.id === next.productId),
    );
    const shown = Object.keys(errors)
      .filter((k) => errors[k])
      .concat(name === "productId" ? [name] : []);
    setErrors(Object.fromEntries(shown.map((k) => [k, fresh[k]])));
  }

  function handleBlur(e) {
    const { name } = e.target;
    if (!name) return;
    setErrors({ ...errors, [name]: validate(form, product)[name] });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const found = validate(form, product);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      e.currentTarget.elements[first]?.focus();
      return;
    }

    setSaving(true);
    setError("");
    try {
      const all = await api.orders.getAll();
      const number = Math.max(0, ...all.map((o) => o.number ?? 0)) + 1;
      const order = await api.orders.create({
        number,
        client: form.client.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        productId: product.id,
        quantity: Number(form.quantity),
        format: form.format,
        paper: form.paper,
        deadline: form.deadline,
        comment: form.comment.trim(),
        createdAt: todayIso(),
        status: "new",
        total: Math.round(total * 100) / 100,
      });
      sendToBitrix(order, product).catch(console.error);
      setCreated(order);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (created)
    return (
      <Card className="mx-auto max-w-xl p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
        <h2 className="mt-4 text-2xl font-semibold">
          Заявка №{created.number} принята
        </h2>
        <p className="mt-2 text-sm text-muted">
          Менеджер свяжется с вами по телефону {created.phone} и уточнит детали
          макета и оплаты.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/catalog" className={buttonClass()}>
            Вернуться в каталог
          </Link>
          <Button
            variant="outline"
            onClick={() => {
              setCreated(null);
              setForm(emptyForm);
            }}
          >
            Оформить ещё одну
          </Button>
        </div>
      </Card>
    );

  return (
    <form
      onSubmit={handleSubmit}
      onBlur={handleBlur}
      noValidate
      className="grid gap-6 lg:grid-cols-[1fr_320px]"
    >
      <Card className="space-y-4 p-5">
        <h2 className="font-semibold">Параметры заказа</h2>

        <Field label="Продукция" error={errors.productId}>
          <select
            name="productId"
            value={form.productId}
            onChange={handleChange}
            className={fieldClass("productId")}
          >
            <option value="">Выберите продукцию</option>
            {available.map((p) => (
              <option key={p.id} value={p.id}>
                {p.category}: {p.name}
              </option>
            ))}
          </select>
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Тираж, шт." error={errors.quantity}>
            <input
              name="quantity"
              type="number"
              min="1"
              value={form.quantity}
              onChange={handleChange}
              className={fieldClass("quantity")}
              placeholder={product ? `от ${product.minQuantity}` : "500"}
            />
          </Field>
          <Field label="Желаемая дата готовности" error={errors.deadline}>
            <input
              name="deadline"
              type="date"
              min={todayIso(product?.leadDays ?? 1)}
              value={form.deadline}
              onChange={handleChange}
              className={fieldClass("deadline")}
            />
          </Field>
          <Field label="Формат" error={errors.format}>
            <select
              name="format"
              value={form.format}
              onChange={handleChange}
              disabled={!product}
              className={fieldClass("format")}
            >
              <option value="">Выберите формат</option>
              {product?.formats.map((f) => (
                <option key={f}>{f}</option>
              ))}
            </select>
          </Field>
          <Field label="Бумага / материал" error={errors.paper}>
            <select
              name="paper"
              value={form.paper}
              onChange={handleChange}
              disabled={!product}
              className={fieldClass("paper")}
            >
              <option value="">Выберите бумагу</option>
              {product?.papers.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </Field>
        </div>

        <h2 className="pt-2 font-semibold">Контакты</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Имя или организация" error={errors.client}>
            <input
              name="client"
              value={form.client}
              onChange={handleChange}
              className={fieldClass("client")}
              autoComplete="name"
            />
          </Field>
          <Field label="Телефон" error={errors.phone}>
            <input
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              className={fieldClass("phone")}
              placeholder="+373 777 12 345"
              autoComplete="tel"
            />
          </Field>
        </div>
        <Field label="Email (необязательно)" error={errors.email}>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className={fieldClass("email")}
            autoComplete="email"
          />
        </Field>
        <Field label="Комментарий к заказу" error={errors.comment}>
          <textarea
            name="comment"
            rows="3"
            maxLength="500"
            value={form.comment}
            onChange={handleChange}
            className={`${fieldClass("comment")} resize-y`}
            placeholder="Макет, пожелания по печати и отделке"
          />
          <p className="mt-1 text-right text-xs text-muted">
            {form.comment.length} / 500
          </p>
        </Field>
      </Card>

      <aside className="h-fit space-y-4 lg:sticky lg:top-24">
        <Card className="p-5">
          <h2 className="font-semibold">Предварительный расчёт</h2>
          {product ? (
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Цена за шт.</dt>
                <dd>от {formatPrice(product.price)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Мин. тираж</dt>
                <dd>{product.minQuantity} шт.</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted">Срок</dt>
                <dd>от {product.leadDays} дн.</dd>
              </div>
              <div className="flex justify-between gap-3 border-t border-line pt-3 text-base font-semibold">
                <dt>Итого</dt>
                <dd>{total ? formatPrice(total) : "—"}</dd>
              </div>
            </dl>
          ) : (
            <p className="mt-3 text-sm text-muted">
              Выберите продукцию, чтобы увидеть расчёт.
            </p>
          )}
          <p className="mt-3 text-xs text-muted">
            Расчёт ориентировочный. Итоговую стоимость подтвердит менеджер.
          </p>
        </Card>

        {error && <p className="text-sm text-red-500">{error}</p>}
        <Button type="submit" disabled={saving} className="w-full !py-3">
          {saving ? "Отправляю..." : "Отправить заявку"}
        </Button>
      </aside>
    </form>
  );
}

function OrderPage() {
  const { products, loading, error, reload } = useProducts();

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold">Заявка на изготовление</h1>
      <p className="mt-2 text-sm text-muted">
        Заполните параметры, и менеджер «Типара» свяжется с вами.
      </p>
      <div className="mt-6">
        <DataState
          loading={loading}
          error={error}
          onRetry={reload}
          loader={<p className="py-16 text-center text-muted">Загрузка...</p>}
        >
          <OrderForm products={products} />
        </DataState>
      </div>
    </section>
  );
}

export default OrderPage;
