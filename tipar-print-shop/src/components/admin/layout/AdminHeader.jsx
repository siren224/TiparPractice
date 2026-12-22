import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, LogOut, Menu } from "lucide-react";
import { useAuth } from "../../../auth/useAuth.js";
import Brand from "../../Header/Brand.jsx";
import ThemeToggle from "../../Header/ThemeToggle.jsx";

function AdminHeader({ onMenu }) {
  const navigate = useNavigate();
  const { signOut } = useAuth();
  const logout = () => {
    signOut();
    navigate("/", { replace: true });
  };

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between border-b border-line bg-surface/80 px-4 py-3 backdrop-blur-md md:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenu}
          aria-label="Меню"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface cursor-pointer hover:bg-surface-2 transition md:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <Brand name="Типар" />
        <span className="hidden rounded-full bg-surface-2 px-2 py-0.5 text-xs text-muted sm:inline">
          Админ
        </span>
      </div>

      <div className="flex items-center gap-3">
        <Link
          to="/"
          className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm hover:bg-surface-2 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="hidden sm:inline">На сайт</span>
        </Link>
        <button
          onClick={logout}
          aria-label="Выйти"
          className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm cursor-pointer hover:bg-surface-2 transition"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Выйти</span>
        </button>
        <ThemeToggle />
      </div>
    </header>
  );
}

export default AdminHeader;
