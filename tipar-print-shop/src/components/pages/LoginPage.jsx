import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../auth/useAuth.js";
import Card from "../ui/Card.jsx";
import Field from "../ui/Field.jsx";
import Button from "../ui/Button.jsx";

const input =
  "w-full rounded-xl border border-line bg-surface-2 px-4 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30";

function LoginPage() {
  const { user, isAdmin, loading, signIn } = useAuth();
  const location = useLocation();
  const [form, setForm] = useState({ login: "", password: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  if (loading) return null;
  if (user)
    return (
      <Navigate to={location.state?.from ?? (isAdmin ? "/admin" : "/")} replace />
    );

  async function handleSubmit(e) {
    e.preventDefault();
    const found = {};
    if (!form.login.trim()) found.login = "Введите логин";
    if (!form.password) found.password = "Введите пароль";
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      await signIn(form.login, form.password);
    } catch (err) {
      setErrors({ password: err.message });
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
        <h1 className="text-2xl font-semibold">Вход</h1>
        <p className="mt-1 text-sm text-muted">
          Войдите в свой аккаунт «Типара».
        </p>
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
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
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              className={input}
            />
          </Field>
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "Входим…" : "Войти"}
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-muted">
          Нет аккаунта?{" "}
          <Link to="/register" state={location.state} className="text-primary hover:underline">
            Зарегистрироваться
          </Link>
        </p>
      </Card>
    </section>
  );
}

export default LoginPage;
