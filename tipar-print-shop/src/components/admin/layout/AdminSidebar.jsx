import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Tags,
  ClipboardList,
} from "lucide-react";

const links = [
  { id: 1, to: "/admin", label: "Обзор", icon: LayoutDashboard, end: true },
  { id: 2, to: "/admin/products", label: "Продукция", icon: Package },
  { id: 3, to: "/admin/categories", label: "Категории", icon: Tags },
  { id: 4, to: "/admin/orders", label: "Заявки", icon: ClipboardList },
];
function AdminSidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}
      <aside
        className={`${open ? "flex" : "hidden"} fixed inset-y-0 left-0 z-50 w-64 flex-col border-r border-line bg-surface p-3 md:sticky md:top-[57px] md:z-auto md:flex md:h-[calc(100vh-57px)] md:w-60 md:shrink-0 md:bg-transparent`}
      >
        <nav className="flex flex-col gap-1">
          {links.map((l) => (
            <NavLink
              key={l.id}
              to={l.to}
              end={l.end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                  isActive
                    ? "bg-surface-2 text-ink"
                    : "text-muted hover:bg-surface-2 hover:text-ink"
                }`
              }
            >
              <l.icon className="h-4 w-4" />
              {l.label}
            </NavLink>
          ))}
        </nav>

        <p className="mt-auto text-xs text-muted">
          Учебный проект · продукция, категории, заявки
        </p>
      </aside>
    </>
  );
}

export default AdminSidebar;
