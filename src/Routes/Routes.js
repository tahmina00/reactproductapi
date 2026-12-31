import { createBrowserRouter } from "react-router";
import RootLayout from "./RootLayout";
import Home from "../Pages/Home";
import Service from "../Pages/Service";
import Product from "../Pages/Product";


export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "service", Component: Service },
      { path: "product", Component: Product },
    ],
  },
], { basename: "/reactproductapi" });

export default router;
