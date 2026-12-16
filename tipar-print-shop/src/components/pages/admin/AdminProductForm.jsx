import { Link, useParams } from "react-router-dom";
import { useProducts } from "../../../hooks/useProducts.js";
import ProductForm from "../../admin/products/ProductForm.jsx";
import DataState from "../../ui/DataState.jsx";

function AdminProductForm() {
  const { id } = useParams();
  const { products, loading, error, reload } = useProducts();
  const product = id ? products.find((s) => s.id === id) : null;

  return (
    <DataState
      loading={loading && products.length === 0}
      error={error}
      empty={Boolean(id && !product)}
      emptyText={
        <>
          Продукция не найдена.{" "}
          <Link to="/admin/products" className="underline">
            К продукции
          </Link>
        </>
      }
      onRetry={reload}
    >
      <ProductForm
        key={id ?? "new"}
        product={product}
        products={products}
        reload={reload}
      />
    </DataState>
  );
}

export default AdminProductForm;
