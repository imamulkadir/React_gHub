import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home/Home.jsx";
import ErrorPage from "./components/ErrorPage/ErrorPage.jsx";
import Root from "./components/Root/Root.jsx";
import Products from "./components/Products/Products.jsx";
import FeaturedProducts from "./components/FeaturedProducts/FeaturedProducts.jsx";
import CartPage from "./components/CartPage/CartPage.jsx";
import WishlistPage from "./components/WishlistPage/WishlistPage.jsx";
import ProductDetails from "./components/ProductDetails/ProductDetails.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "/products",
        loader: () => fetch("/gadgetsData.json"),
        element: <Products />,
      },
      {
        path: "/featured-products",
        element: <FeaturedProducts />,
      },
      {
        path: "/cart",
        loader: () => fetch("/gadgetsData.json"),
        element: <CartPage />,
      },
      {
        path: "/wishlist",
        loader: () => fetch("/gadgetsData.json"),
        element: <WishlistPage />,
      },
      {
        path: "/product-details/:productId",
        element: <ProductDetails />,
        loader: () => fetch("/gadgetsData.json"),
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
