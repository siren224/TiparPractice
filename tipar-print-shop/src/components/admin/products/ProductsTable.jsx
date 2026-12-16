import { ImageOff } from "lucide-react";
import RowActions from "../../ui/RowActions.jsx";
import Card from "../../ui/Card.jsx";
import { formatPrice } from "../../../utils/format.js";

function ProductsTable({ products, onEdit, onDelete }) {
  return (
    <Card className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-line text-xs uppercase tracking-widest text-muted">
          <tr>
            <th className="px-5 py-3 font-medium">Продукция</th>
            <th className="hidden px-5 py-3 font-medium md:table-cell">
              Категория
            </th>
            <th className="px-5 py-3 text-right font-medium">Цена</th>
            <th className="px-5 py-3 text-right font-medium">Действия</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {products.map((s) => (
            <tr key={s.id} className="hover:bg-surface-2/50 transition">
              <td className="px-5 py-3">
                <div className="flex items-center gap-3">
                  {s.image ? (
                    <img
                      src={s.image}
                      alt=""
                      className="h-10 w-10 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-surface-2 text-muted">
                      <ImageOff className="h-4 w-4" />
                    </div>
                  )}
                  <span className="font-medium">{s.name}</span>
                </div>
              </td>
              <td className="hidden px-5 py-3 text-muted md:table-cell">
                {s.category}
              </td>
              <td className="px-5 py-3 text-right">от {formatPrice(s.price)}</td>
              <td className="px-5 py-3">
                <RowActions
                  onEdit={() => onEdit(s)}
                  onDelete={() => onDelete(s)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

export default ProductsTable;
