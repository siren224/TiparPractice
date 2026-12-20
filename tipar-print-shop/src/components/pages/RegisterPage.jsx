import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../auth/useAuth.js";
import Card from "../ui/Card.jsx";
import Field from "../ui/Field.jsx";
import Button from "../ui/Button.jsx";

const input =
  "w-full rounded-xl border border-line bg-surface-2 px-4 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30";

const LOGIN_RE = /^[a-zA-Z0-9_.-]{3,32}$/;

function validate({ name, login, password, confirm }) {
  const e = {};
  if (!name.trim()) e.name = "Введите имя";
  if (!login.trim()) e.login = "Введите логин";
  else if (!LOGIN_RE.test(login.trim()))
    e.login = "3–32 символа: латиница, цифры, «_», «.», «-»";
  if (!password) e.password = "Введите пароль";
  else if (password.length < 6) e.password = "Минимум 6 символов";
  if (!confirm) e.confirm = "Повторите пароль";
  else if (confirm !== password) e.confirm = "Пароли не совпадают";
  return e;
}

function RegisterPage() {
  const { user, isAdmin, loading, signUp } = useAuth();
  const location = useLocation();
  const [form, setForm] = useState({
    name: "",
    login: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  if (loading) return null;
  if (user)
    return (
      <Navigate to={location.state?.from ?? (isAdmin ? "/admin" : "/")} replace />
    );

  async function handleSubmit(e) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      await signUp(form);
    } catch (err) {
      setErrors({ login: err.message });
      setSubmitting(false);
    }
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <Card className="p-6">
        <h1 className="text-2xl font-semibold">Регистрация</h1>
        <p className="mt-1 text-sm text-muted">
          Создайте аккаунт, чтобы входить на сайт «Типара».
        </p>
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <Field label="Имя" error={errors.name}>
            <input
              name="name"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              className={input}
            />
          </Field>
          <Field label="Логин" error={errors.login}>
            <input
              name="login"
              autoComplete="username"
              value={form.login}
              onChange={handleChange}
              className={input}
            />
          </Field>
          <Field label="Пароль" error={errors.password}>
            <input
              name="password"
              type="password"
              autoComplete="new-password"
              value={form.password}
              onChange={handleChange}
              className={input}
            />
          </Field>
          <Field label="Повторите пароль" error={errors.confirm}>
            <input
              name="confirm"
              type="password"
              autoComplete="new-password"
              value={form.confirm}
              onChange={handleChange}
              className={input}
            />
          </Field>
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "Создаём аккаунт…" : "Зарегистрироваться"}
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-muted">
          Уже есть аккаунт?{" "}
          <Link to="/login" state={location.state} className="text-primary hover:underline">
            Войти
          </Link>
        </p>
      </Card>
    </section>
  );
}

export default RegisterPage;
