import { Link } from "react-router-dom";

function Brand({ name }) {
  return (
    <Link
      to="/"
      className="flex 
            items-center 
            gap-3"
    >
      <div className="flex items-center gap-2">
        <div
          className="flex h-8 w-8 
                    items-center 
                    justify-center 
                    rounded-lg 
                    bg-primary
                    text-sm 
                    font-semibold 
                    text-white"
        >
          {name.charAt(0)}
        </div>

        <span
          className="text-xs
                    md:text-sm
                    font-semibold 
                    uppercase 
                    tracking-[0.12em] 
                    sm:tracking-[0.2em] 
                    text-ink
                    whitespace-nowrap"
        >
          {name}
        </span>
      </div>
    </Link>
  );
}

export default Brand;
