import RowActions from "../../ui/RowActions.jsx";
import Card from "../../ui/Card.jsx";

function CategoriesTable({ categories, products, onEdit, onDelete }) {
  const countOf = (name) => products.filter((s) => s.category === name).length;

  return (
    <Card className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-line text-xs uppercase tracking-widest text-muted">
          <tr>
            <th className="px-5 py-3 font-medium hidden sm:table-cell">ID</th>
            <th className="px-5 py-3 font-medium">Название</th>
            <th className="px-5 py-3 font-medium">Продукции</th>
            <th className="px-5 py-3 text-right font-medium">Действия</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {categories.map((c) => {
            const count = countOf(c.name);
            return (
              <tr key={c.id} className="hover:bg-surface-2/50 transition">
                <td className="px-5 py-3 font-mono text-muted hidden sm:table-cell">
                  {c.id}
                </td>
                <td className="px-5 py-3 font-medium">{c.name}</td>
                <td className="px-5 py-3 text-muted">{count}</td>
                <td className="px-5 py-3">
                  <RowActions
                    onEdit={() => onEdit(c)}
                    onDelete={() => onDelete(c)}
                    deleteDisabled={count > 0}
                    deleteHint="В категории есть продукция"
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Card>
  );
}

export default CategoriesTable;
