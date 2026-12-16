import { api } from "../api/index.js";
import useResource from "./useResource.js";

export function useProducts() {
  const {
    data: products,
    setData: setProducts,
    ...rest
  } = useResource(api.products.getAll);

  const removeProduct = async (id) => {
    await api.products.remove(id);
    setProducts((prev) => prev.filter((s) => s.id !== id));
  };

  return { products, ...rest, removeProduct };
}
