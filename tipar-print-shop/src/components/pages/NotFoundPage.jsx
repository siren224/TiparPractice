import { Link } from "react-router-dom";
import { buttonClass } from "../ui/Button.jsx";

function NotFoundPage() {
  return (
    <section className="mx-auto max-w-md px-4 py-24 text-center">
      <p className="text-6xl font-bold text-accent">404</p>
      <h1 className="mt-4 text-2xl font-semibold">Страница не найдена</h1>
      <p className="mt-2 text-sm text-muted">
        Возможно, ссылка устарела или адрес введён с ошибкой.
      </p>
      <Link to="/" className={`${buttonClass()} mt-6 inline-block`}>
        На главную
      </Link>
    </section>
  );
}

export default NotFoundPage;
