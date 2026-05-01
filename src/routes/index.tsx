// src/router/index.tsx (hoặc nơi bạn để router)
import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/Layout";
import HomePage from "../pages/HomePage";
import ProductDetailPage from "../pages/ProductDetailPage";
import NotFoundPage from "../pages/NotFoundPage";
import ProductGridPage from "../pages/ProductGridPage";
import CartPage from "../pages/CartPage";  

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "products/:id", element: <ProductDetailPage /> },
      { path: "category/:slug", element: <ProductGridPage /> },
      { path: "giohang", element: <CartPage /> },  
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]);
