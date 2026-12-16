import { Plus } from "lucide-react";
import { useState } from "react";
import CategoriesTable from "../../admin/categories/CategoriesTable.jsx";
import CategoryForm from "../../admin/categories/CategoryForm.jsx";
import ConfirmDialog from "../../ui/ConfirmDialog.jsx";
import { useCategories } from "../../../hooks/useCategories.js";
import { useProducts } from "../../../hooks/useProducts.js";
import { api } from "../../../api/index.js";
import PageHeader from "../../ui/PageHeader.jsx";
import Button from "../../ui/Button.jsx";
import DataState from "../../ui/DataState.jsx";

function AdminCategories() {
  const {
    categories,
    loading,
    error,
    reload,
    addCategory,
    renameCategory,
    removeCategory,
  } = useCategories();
  const { products, reload: reloadProducts } = useProducts();
  const [toDelete, setToDelete] = useState(null);
  const [deleteError, setDeleteError] = useState("");
  const [form, setForm] = useState(null);
  const handleEdit = (category) => setForm(category);
  const handleDelete = (category) => {
    setDeleteError("");
    setToDelete(category);
  };

  async function confirmDelete() {
    if (products.some((s) => s.category === toDelete.name)) {
      return setDeleteError("В категории есть продукция, удалить нельзя");
    }
    try {
      await removeCategory(toDelete.id);
      if (form?.id === toDelete.id) setForm(null);
      setToDelete(null);
    } catch (err) {
      setDeleteError(err.message);
    }
  }

  async function handleSave(name) {
    if (form.id) {
      await renameCategory(form.id, name);
      if (name !== form.name) {
        const affected = products.filter((s) => s.category === form.name);
        await Promise.all(
          affected.map((s) =>
            api.products.update(s.id, { category: name }),
          ),
        );
        reloadProducts();
      }
    } else {
      await addCategory(name);
    }
    setForm(null);
  }

  return (
    <div>
      <PageHeader eyebrow="Каталог" title="Категории">
        <Button
          onClick={() => setForm({})}
          className="flex items-center gap-2"
        >
          <Plus className="h-4 w-4" />
          Добавить категорию
        </Button>
      </PageHeader>

      {form && (
        <CategoryForm
          key={form.id ?? "new"}
          initialName={form.name ?? ""}
          takenNames={categories
            .filter((c) => c.id !== form.id)
            .map((c) => c.name.toLowerCase())}
          onSave={handleSave}
          onCancel={() => setForm(null)}
        />
      )}
      <div className="mt-6">
        <DataState
          loading={loading}
          error={error}
          empty={categories.length === 0}
          emptyText="Категорий пока нет"
          errorTitle="Не удалось загрузить категории"
          onRetry={reload}
        >
          <CategoriesTable
            categories={categories}
            products={products}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </DataState>
      </div>
      {toDelete && (
        <ConfirmDialog
          title="Удалить категорию?"
          text={`Категория «${toDelete.name}» будет удалена без возможности восстановления.`}
          error={deleteError}
          onConfirm={confirmDelete}
          onCancel={() => setToDelete(null)}
        />
      )}
    </div>
  );
}

export default AdminCategories;
