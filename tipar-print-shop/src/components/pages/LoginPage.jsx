import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { isAdmin, signIn } from "../../auth/auth.js";
import Card from "../ui/Card.jsx";
import Field from "../ui/Field.jsx";
import Button from "../ui/Button.jsx";

const input =
  "w-full rounded-xl border border-line bg-surface-2 px-4 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30";

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ login: "", password: "" });
  const [errors, setErrors] = useState({});

  if (isAdmin()) return <Navigate to="/admin" replace />;

  function handleSubmit(e) {
    e.preventDefault();
    const found = {};
    if (!form.login.trim()) found.login = "Введите логин";
    if (!form.password) found.password = "Введите пароль";
    if (Object.keys(found).length === 0 && !signIn(form.login.trim(), form.password))
      found.password = "Неверный логин или пароль";
    setErrors(found);
    if (Object.keys(found).length === 0)
      navigate(location.state?.from ?? "/admin", { replace: true });
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <Card className="p-6">
        <h1 className="text-2xl font-semibold">Вход для сотрудников</h1>
        <p className="mt-1 text-sm text-muted">
          Доступ к админ-панели «Типара».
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
          <Button type="submit" className="w-full">
            Войти
          </Button>
        </form>
      </Card>
    </section>
  );
}

export default LoginPage;
