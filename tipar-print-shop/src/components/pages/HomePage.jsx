import Hero from "../Hero/Hero.jsx";
import PopularCategory from "../PopularItem/PopularCategory.jsx";
import PopularProducts from "../PopularItem/PopularProducts.jsx";
import Advantages from "../Advantages/Advantages.jsx";
import { useProducts } from "../../hooks/useProducts.js";

function HomePage() {
  const { products, loading, error, reload } = useProducts();

  return (
    <div>
      <Hero count={loading || error ? null : products.length} />
      <PopularCategory products={products} />
      <PopularProducts
        products={products}
        loading={loading}
        error={error}
        reload={reload}
      />
      <Advantages />
    </div>
  );
}

export default HomePage;
