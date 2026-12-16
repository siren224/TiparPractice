import Brand from "../Header/Brand.jsx";
import { Link } from "react-router-dom";

const columns = [
  {
    id: 1,
    title: "Продукция",
    links: [
      { label: "Бланочная и корпоративная", to: "/catalog?category=Бланочная" },
      { label: "Рекламная и календарная", to: "/catalog?category=Рекламная" },
      { label: "Упаковка и этикетки", to: "/catalog?category=Упаковочная" },
    ],
  },
  {
    id: 2,
    title: "Клиентам",
    links: [
      { label: "Оформить заявку", to: "/order" },
      { label: "Каталог", to: "/catalog" },
      { label: "Вход", to: "/login" },
    ],
  },
  {
    id: 3,
    title: "Сервис",
    links: [
      { label: "Админ-панель", to: "/admin" },
      { label: "Управление продукцией", to: "/admin/products" },
      { label: "Заявки", to: "/admin/orders" },
    ],
  },
];

function Footer() {
  return (
    <footer className="border-t mt-16 border-line">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-3">
            <Brand name="Типар" />
          </div>
          <p className="mt-4 text-sm text-muted max-w-xs">
            ЗАО «Типар» — типография в Тирасполе: дизайн и изготовление
            полиграфической продукции.
          </p>
          <address className="mt-4 text-sm not-italic text-muted space-y-1">
            <p>MD-3300, Тирасполь, проезд Магистральный, 10а</p>
            <p>
              <a href="tel:+37353330258" className="hover:text-ink transition">
                +373 533 30 258
              </a>
            </p>
            <p>
              <a
                href="mailto:zao-tipar@mail.ru"
                className="hover:text-ink transition"
              >
                zao-tipar@mail.ru
              </a>
            </p>
            <p>Пн–Пт 8:30–17:30, перерыв 12:00–13:00</p>
          </address>
        </div>
        {columns.map((col) => (
          <div key={col.id}>
            <h4 className="text-xs uppercase tracking-widest text-muted mb-4">
              {col.title}
            </h4>
            <ul className="space-y-2">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-muted hover:text-ink transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between gap-2 text-sm text-muted">
          <span>© 2026 ЗАО «Типар». Учебный проект</span>
          <span>React · Tailwind CSS · React Router · JSON Server</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
