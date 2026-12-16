import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Clock, Package } from "lucide-react";
import { useProducts } from "../../hooks/useProducts.js";
import DataState from "../ui/DataState.jsx";
import { buttonClass } from "../ui/Button.jsx";
import { formatPrice } from "../../utils/format.js";

function ProductPage() {
  const { id } = useParams();
  const { products, loading, error, reload } = useProducts();
  const product = products.find((p) => p.id === id);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link
        to="/catalog"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />В каталог
      </Link>

      <div className="mt-6">
        <DataState
          loading={loading}
          error={error}
          empty={!product}
          emptyText="Такой продукции нет в каталоге."
          emptyClassName="py-16 text-center text-muted"
          onRetry={reload}
        >
          {product && (
            <div className="grid gap-8 md:grid-cols-2">
              <img
                src={product.image}
                alt={product.name}
                className="aspect-square w-full rounded-2xl border border-line object-cover"
              />
              <div>
                <p className="text-xs uppercase tracking-widest text-muted">
                  {product.category}
                </p>
                <h1 className="mt-1 text-3xl font-semibold">{product.name}</h1>
                <p className="mt-3 text-muted">{product.description}</p>

                <p className="mt-6 text-2xl font-bold">
                  от {formatPrice(product.price)}
                  <span className="text-sm font-normal text-muted"> / шт.</span>
                </p>

                <ul className="mt-4 space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <Package className="h-4 w-4 text-accent" />
                    Минимальный тираж: <b>{product.minQuantity} шт.</b>
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-accent" />
                    Срок изготовления: от <b>{product.leadDays} дн.</b>
                  </li>
                </ul>

                <dl className="mt-6 space-y-3 text-sm">
                  <div>
                    <dt className="text-muted">Форматы</dt>
                    <dd className="mt-1 flex flex-wrap gap-2">
                      {product.formats.map((f) => (
                        <span
                          key={f}
                          className="rounded-full bg-surface-2 px-3 py-1"
                        >
                          {f}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Бумага и материалы</dt>
                    <dd className="mt-1 flex flex-wrap gap-2">
                      {product.papers.map((p) => (
                        <span
                          key={p}
                          className="rounded-full bg-surface-2 px-3 py-1"
                        >
                          {p}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>

                <div className="mt-8">
                  {product.available ? (
                    <Link
                      to={`/order?product=${product.id}`}
                      className={`${buttonClass()} inline-block !px-6 !py-3`}
                    >
                      Оформить заявку
                    </Link>
                  ) : (
                    <p className="text-sm text-muted">
                      Эта продукция временно не принимается к заказу.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </DataState>
      </div>
    </section>
  );
}

export default ProductPage;
