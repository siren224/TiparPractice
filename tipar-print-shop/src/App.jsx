import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout.jsx";
import HomePage from "./components/pages/HomePage.jsx";
import CatalogPage from "./components/pages/CatalogPage.jsx";
import ProductPage from "./components/pages/ProductPage.jsx";
import LoginPage from "./components/pages/LoginPage.jsx";
import RegisterPage from "./components/pages/RegisterPage.jsx";
import OrderPage from "./components/pages/OrderPage.jsx";
import NotFoundPage from "./components/pages/NotFoundPage.jsx";
import AdminLayout from "./components/Layout/AdminLayout.jsx";
import AdminCategories from "./components/pages/admin/AdminCategories.jsx";
import AdminDashboard from "./components/pages/admin/AdminDashboard.jsx";
import AdminProductForm from "./components/pages/admin/AdminProductForm.jsx";
import AdminProducts from "./components/pages/admin/AdminProducts.jsx";
import AdminOrders from "./components/pages/admin/AdminOrders.jsx";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="products/new" element={<AdminProductForm />} />
        <Route path="products/:id/edit" element={<AdminProductForm />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="orders" element={<AdminOrders />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
