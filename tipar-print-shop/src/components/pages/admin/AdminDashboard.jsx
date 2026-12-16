import { Link } from "react-router-dom";
import { Wallet, Hourglass, ClipboardList, Package } from "lucide-react";
import StatCard from "../../admin/dashboard/StatCard.jsx";
import StatusRing from "../../admin/dashboard/StatusRing.jsx";
import BarChart from "../../admin/dashboard/BarChart.jsx";
import RecentOrders from "../../admin/dashboard/RecentOrders.jsx";
import CatalogCard from "../../admin/dashboard/CatalogCard.jsx";
import { useProducts } from "../../../hooks/useProducts.js";
import { useCategories } from "../../../hooks/useCategories.js";
import { useOrders } from "../../../hooks/useOrders.js";
import PageHeader from "../../ui/PageHeader.jsx";
import ErrorMessage from "../../ui/ErrorMessage.jsx";
import { buttonClass } from "../../ui/Button.jsx";
import { formatPrice } from "../../../utils/format.js";

function AdminDashboard() {
  const {
    products,
    loading: sLoading,
    error: sError,
    reload: reloadProducts,
  } = useProducts();
  const {
    categories,
    loading: cLoading,
    error: cError,
    reload: reloadCategories,
  } = useCategories();
  const {
    orders,
    loading: bLoading,
    error: bError,
    reload: reloadOrders,
  } = useOrders();

  const loading = sLoading || cLoading || bLoading;
  const error = sError || cError || bError;
  const ready = !loading && !error;
  const show = (value) => (ready ? value : "-");
  const retry = () => {
    reloadProducts();
    reloadCategories();
    reloadOrders();
  };

  const sum = (list) => list.reduce((total, o) => total + o.total, 0);

  const done = orders.filter((b) => b.status === "done");
  const active = orders.filter((b) => b.status !== "done");
  const newCount = orders.filter((b) => b.status === "new").length;
  const revenue = sum(done);
  const expected = sum(active);
  const availableCount = products.filter((s) => s.available).length;

  const chartData = categories
    .map((c) => ({
      label: c.name,
      value: products.filter((s) => s.category === c.name).length,
    }))
    .sort((a, b) => b.value - a.value);

  return (
    <div>
      <PageHeader eyebrow="Обзор" title="Панель управления">
        <Link to="/admin/products/new" className={buttonClass()}>
          Добавить продукцию
        </Link>
      </PageHeader>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          accent
          icon={Wallet}
          label="Выручка"
          value={show(formatPrice(revenue))}
          hint={ready ? `Выполнено заявок: ${done.length}` : ""}
        />
        <StatCard
          icon={Hourglass}
          label="Ожидается"
          value={show(formatPrice(expected))}
          hint={ready ? `Заявок в работе: ${active.length}` : ""}
        />
        <StatCard
          icon={ClipboardList}
          label="Всего заявок"
          value={show(orders.length)}
          hint={ready ? `Новых: ${newCount}` : ""}
        />
        <StatCard
          icon={Package}
          label="Позиций в каталоге"
          value={show(products.length)}
          hint={ready ? `Принимаются к заказу: ${availableCount}` : ""}
        />
      </div>

      {error && (
        <div className="mt-6">
          <ErrorMessage
            title="Не удалось загрузить данные"
            message={error}
            onRetry={retry}
          />
        </div>
      )}

      {ready && (
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-6">
          <div className="lg:col-span-4">
            <BarChart title="Продукция по категориям" data={chartData} />
          </div>
          <div className="lg:col-span-2">
            <StatusRing orders={orders} />
          </div>

          <div className="lg:col-span-4">
            <RecentOrders orders={orders} products={products} />
          </div>
          <div className="lg:col-span-2">
            <CatalogCard products={products} />
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
