import ProductCategory from "./ProductCategory.jsx";
import { Link } from "react-router-dom";

const category = [
  {
    id: 1,
    name: "Рекламная продукция",
    category: "Рекламная",
    image: "/categories/promotional_products.jpg",
  },
  {
    id: 2,
    name: "Календари",
    category: "Календарная",
    image: "/categories/calendar.jpg",
  },
  {
    id: 3,
    name: "Визитки и корпоративная",
    category: "Корпоративная",
    image: "/categories/business_cards.jpg",
  },
  {
    id: 4,
    name: "Этикетки",
    category: "Этикеточная",
    image: "/categories/labels.jpg",
  },
];

function PopularCategory() {
  return (
    <section
      className="max-w-6xl
            mx-auto 
            px-4 py-10"
    >
      <div
        className="flex 
                items-end 
                justify-between 
                mb-6"
      >
        <div>
          <p
            className="text-xs 
                        uppercase 
                        tracking-widest 
                        text-muted"
          >
            Продукция
          </p>
          <h2
            className="text-4xl
                        font-heading"
          >
            Популярные категории
          </h2>
        </div>
        <Link
          to="/catalog"
          className="text-sm 
                    text-muted 
                    hover:text-ink"
        >
          Вся продукция
        </Link>
      </div>
      <div
        className="grid 
                grid-cols-2 
                md:grid-cols-4 
                gap-4"
      >
        {category.map((category) => (
          <ProductCategory
            key={category.id}
            name={category.name}
            image={category.image}
            to={`/catalog?category=${encodeURIComponent(category.category)}`}
          />
        ))}
      </div>
    </section>
  );
}

export default PopularCategory;
