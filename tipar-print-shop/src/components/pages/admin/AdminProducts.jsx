import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import ProductsTable from "../../admin/products/ProductsTable.jsx";
import ConfirmDialog from "../../ui/ConfirmDialog.jsx";
import { useProducts } from "../../../hooks/useProducts.js";
import PageHeader from "../../ui/PageHeader.jsx";
import Button from "../../ui/Button.jsx";
import DataState from "../../ui/DataState.jsx";

function AdminProducts() {
  const navigate = useNavigate();
  const { products, loading, error, reload, removeProduct } = useProducts();
  const [toDelete, setToDelete] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  const handleDelete = (product) => {
    setDeleteError("");
    setToDelete(product);
  };

  async function confirmDelete() {
    try {
      await removeProduct(toDelete.id);
      setToDelete(null);
    } catch (err) {
      setDeleteError(err.message);
    }
  }

  return (
    <div>
      <PageHeader eyebrow="Каталог" title="Продукция">
        <Button
          onClick={() => navigate("/admin/products/new")}
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Добавить продукцию
        </Button>
      </PageHeader>

      <div className="mt-6">
        <DataState
          loading={loading}
          error={error}
          empty={products.length === 0}
          emptyText="Продукции пока нет"
          errorTitle="Не удалось загрузить продукцию"
          onRetry={reload}
        >
          <ProductsTable
            products={products}
            onEdit={(s) => navigate(`/admin/products/${s.id}/edit`)}
            onDelete={handleDelete}
          />
        </DataState>
      </div>

      {toDelete && (
        <ConfirmDialog
          title="Удалить продукцию?"
          text={`Позиция «${toDelete.name}» будет удалена без возможности восстановления.`}
          error={deleteError}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}

export default AdminProducts;
