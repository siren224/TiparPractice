import { Link } from "react-router-dom";

function OrderAction({ count }) {
  return (
    <Link to="/order">
      <button
        type="button"
        className="rounded-lg 
                border border-line 
                bg-surface
                px-4 py-2
                text-sm 
                text-ink 
                transition-colors 
                hover:bg-surface-2"
      >
        Оформить заявку
      </button>
    </Link>
  );
}

export default OrderAction;
