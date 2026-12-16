import { api } from "../api/index.js";
import useResource from "./useResource.js";

export function useCategories() {
  const {
    data: categories,
    setData: setCategories,
    ...resource
  } = useResource(api.categories.getAll);

  const addCategory = async (name) => {
    const created = await api.categories.create({ name });
    setCategories((prev) => [...prev, created]);
  };

  const renameCategory = async (id, name) => {
    const updated = await api.categories.update(id, { name });
    setCategories((prev) => prev.map((c) => (c.id === id ? updated : c)));
  };

  const removeCategory = async (id) => {
    await api.categories.remove(id);
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  return {
    categories,
    ...resource,
    addCategory,
    renameCategory,
    removeCategory,
  };
}
