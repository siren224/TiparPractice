import { Link } from "react-router-dom";
import { useAuth } from "../../auth/useAuth.js";

const base =
  "rounded-lg px-3 py-2 text-sm text-ink transition-colors hover:bg-surface-2";

function AccountAction() {
  const { user, loading, signOut } = useAuth();

  if (loading) return null;

  if (user)
    return (
      <button type="button" onClick={signOut} className={`${base} cursor-pointer`}>
        Выйти
      </button>
    );

  return (
    <>
      <Link to="/login" className={base}>
        Войти
      </Link>
      <Link to="/register" className={`${base} border border-line bg-surface`}>
        Регистрация
      </Link>
    </>
  );
}

export default AccountAction;
