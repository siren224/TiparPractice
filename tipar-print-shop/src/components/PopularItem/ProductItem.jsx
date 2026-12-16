import { ImageOff, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { formatPrice } from "../../utils/format.js";

function ProductItem({
  image,
  name,
  price,
  id,
  category,
  available = true,
  className = "",
}) {
  return (
    <div
      className={`group rounded-2xl bg-surface shadow-sm overflow-hidden ${className}`}
    >
      <div className="relative aspect-square overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={name}
            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-107 ${!available ? "grayscale opacity-60" : ""}`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-surface-2 text-muted">
            <ImageOff className="h-8 w-8" />
          </div>
        )}
        {!available && (
          <span className="absolute left-3 top-3 rounded-full bg-surface/90 px-3 py-1 text-xs font-medium text-ink">
            Временно не принимается
          </span>
        )}
      </div>
      <div
        className="p-4 
                    flex 
                    flex-col 
                    gap-2"
      >
        <span className="text-xs text-muted">{category}</span>
        <h3 className="font-medium text-sm">{name}</h3>

        <div
          className="flex 
                        flex-wrap 
                        items-center 
                        justify-between 
                        gap-x-3 
                        gap-y-1"
        >
          <span
            className={`whitespace-nowrap font-bold ${!available ? "text-muted" : ""}`}
          >
            от {formatPrice(price)}
            <span className="text-xs font-normal text-muted"> / шт.</span>
          </span>

          <span className="flex items-center gap-1.5 text-xs text-muted">
            <span
              className={`h-1.5 w-1.5 rounded-full ${available ? "bg-accent" : "bg-muted"}`}
            />
            {available ? "Принимаем" : "Недоступно"}
          </span>
        </div>

        <div className="flex gap-2 mt-2">
          <Link
            to={`/product/${id}`}
            className="flex-1 
                        rounded-lg 
                        border 
                        bg-surface 
                        py-2 
                        text-sm 
                        cursor-pointer 
                        hover:bg-surface-2 
                        transition
                        text-center"
          >
            Подробнее
          </Link>
          <Link
            to={available ? `/order?product=${id}` : "#"}
            aria-disabled={!available}
            onClick={(e) => !available && e.preventDefault()}
            className="flex 
                            flex-1 
                            items-center 
                            justify-center 
                            gap-1.5 
                            rounded-lg 
                            bg-primary
                            py-2 
                            text-sm 
                            text-white 
                            cursor-pointer 
                            transition
                            hover:opacity-90 
                            active:scale-95
                            aria-disabled:cursor-not-allowed 
                            aria-disabled:bg-surface-2 
                            aria-disabled:text-muted 
                            aria-disabled:hover:opacity-100 
                            aria-disabled:active:scale-100"
          >
            <ShoppingBag className="w-4 h-4" />
            {available ? "Заказать" : "Недоступно"}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductItem;
