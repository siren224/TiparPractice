import { ImageOff } from "lucide-react";
import { Link } from "react-router-dom";

function ProductCategory({ image, name, to }) {
  return (
    <Link
      to={to}
      className="group block
        rounded-xl
        border
        bg-surface 
        overflow-hidden
        cursor-pointer 
        hover:shadow-md 
        transition"
    >
      <div className="aspect-[4/3] overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-107 cursor-pointer"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-surface-2 text-muted">
            <ImageOff className="h-8 w-8" />
          </div>
        )}
      </div>
      <div
        className="flex 
          items-center
          justify-between
          px-4 py-3
          text-sm"
      >
        <span>{name}</span>
        <span>→</span>
      </div>
    </Link>
  );
}

export default ProductCategory;
