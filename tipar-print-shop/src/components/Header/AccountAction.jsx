import { Link } from "react-router-dom";

function AccountAction() {
  return (
    <Link to="/login">
      <button
        type="button"
        className="rounded-lg 
                px-3 py-2 
                text-sm
                text-ink 
                transition-colors 
                hover:bg-surface-2"
      >
        Войти
      </button>
    </Link>
  );
}

export default AccountAction;
