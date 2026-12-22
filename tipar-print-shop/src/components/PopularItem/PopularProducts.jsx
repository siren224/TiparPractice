import ProductItem from "./ProductItem.jsx";
import { useRef } from "react";
import { useProducts } from "../../hooks/useProducts.js";
import DataState from "../ui/DataState.jsx";

function PopularProducts() {
  const listRef = useRef(null);

  const { products, loading, error } = useProducts();

  const scroll = (direction) => {
    const el = listRef.current;
    const maxScroll = el.scrollWidth - el.clientWidth;

    if (direction === 1 && el.scrollLeft >= maxScroll - 5) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction === -1 && el.scrollLeft <= 5) {
      el.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      const step = el.firstElementChild.offsetWidth + 24;
      el.scrollBy({ left: direction * step, behavior: "smooth" });
    }
  };
  return (
    <DataState
      loading={loading}
      error={error}
      loader={<p className="py-20 text-center text-muted">Загрузка...</p>}
    >
      <section>
        <h2
          className="text-3xl 
                font-heading
                text-center
                mb-6"
        >
          Популярная продукция
        </h2>
        <div
          className="relative 
                max-w-6xl
                mx-auto
                px-4"
        >
          <button
            onClick={() => scroll(-1)}
            className="absolute 
                    rounded-xl
                    inset-y-0 
                    left-3.5 
                    z-10 w-12 
                    bg-surface
                    shadow-md 
                    border
                    border-line
                    hidden md:flex 
                    items-center 
                    justify-center 
                    cursor-pointer 
                    duration-500
                    hover:bg-surface-2
                    hover:border-line
                    active:scale-95"
          >
            ←
          </button>
          <div
            ref={listRef}
            className="flex 
                    gap-6
                    overflow-x-auto 
                    snap-x 
                    snap-proximity 
                    py-2
                    max-w-5xl
                    mx-auto"
          >
            {products.slice(0, 9).map((product) => (
              <ProductItem
                name={product.name}
                key={product.id}
                id={product.id}
                image={product.image}
                price={product.price}
                category={product.category}
                available={product.available}
                className="shrink-0 snap-start w-[85%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)]"
              />
            ))}
          </div>
          <button
            onClick={() => scroll(1)}
            className="absolute 
                    rounded-xl
                    inset-y-0 
                    right-3.5 
                    z-10 w-12 
                    bg-surface
                    shadow-md 
                    border
                    border-line
                    hidden md:flex 
                    items-center 
                    justify-center 
                    cursor-pointer 
                    duration-500
                    hover:bg-surface-2
                    hover:border-line
                    active:scale-95"
          >
            →
          </button>
        </div>
      </section>
    </DataState>
  );
}

export default PopularProducts;
