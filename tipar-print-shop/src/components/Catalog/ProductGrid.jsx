import ProductItem from "../PopularItem/ProductItem.jsx";

function ProductGrid({ products }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductItem
          key={product.id}
          id={product.id}
          name={product.name}
          image={product.image}
          price={product.price}
          category={product.category}
          available={product.available}
        />
      ))}
    </div>
  );
}

export default ProductGrid;
