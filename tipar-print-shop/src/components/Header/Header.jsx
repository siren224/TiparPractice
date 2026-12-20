import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, User, LogOut, ShoppingBag } from "lucide-react";
import Navigation from "./Navigation.jsx";
import HeaderActions from "./HeaderActions.jsx";
import Brand from "./Brand.jsx";
import Search from "./Search.jsx";
import NavItem from "./NavItem.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { useAuth } from "../../auth/useAuth.js";

const iconBtn =
  "flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface cursor-pointer hover:bg-surface-2 transition";

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const { user, isAdmin, loading, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface md:bg-surface/80 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Brand name="Типар" />
            <div className="hidden md:block">
              <Navigation />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <HeaderActions />
            </div>

            <ThemeToggle />

            <div className="flex items-center gap-2 md:hidden">
              {!loading &&
                (user ? (
                  <button
                    type="button"
                    onClick={signOut}
                    aria-label="Выйти"
                    className={iconBtn}
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                ) : (
                  <Link to="/login" aria-label="Войти" className={iconBtn}>
                    <User className="h-5 w-5" />
                  </Link>
                ))}
              <Link to="/order" aria-label="Заявка" className={iconBtn}>
                <ShoppingBag className="h-5 w-5 cursor-pointer" />
              </Link>
              <button
                onClick={() => setOpen(!open)}
                aria-label="Меню"
                className={iconBtn}
              >
                {open ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>
        </div>
        {open && (
          <div className="md:hidden mt-4 flex flex-col gap-3 pb-2">
            <Search onDone={close} />
            <Navigation vertical onNavigate={close} />
            {!loading && !user && (
              <NavItem
                label="Регистрация"
                path="/register"
                vertical
                onClick={close}
              />
            )}
            {isAdmin && (
              <NavItem
                label="Админ-панель"
                path="/admin"
                vertical
                onClick={close}
              />
            )}
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
