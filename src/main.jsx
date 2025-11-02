import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import { Home } from "./pages/Home";
import { Account } from "./pages/Account.jsx";
import { Carts } from "./pages/Carts";
import { Compare } from "./pages/Compare";
import { Login } from "./pages/Login";
import { Shop } from "./pages/Shop";
import { Wishlist } from "./pages/Wishlist";
import { Details } from "./pages/Details.jsx";

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [

      {
        path: "/",
        element: <Home />,
      },
      {
         path: "/Account",
        element: <Account />,
      }
      , {
          path: "/cart",
        element: <Carts />,
      }, {
        path: "/compare",
        element: <Compare />,
      }, {
         path: "/login",
        element: <Login />,
      }, {
        path: "/shop",
        element: <Shop />,
      }
      , {
         path: "/wishlist",
        element: <Wishlist />,
      },{
         path: "/details",
        element: <Details />,
      }
    ]
  }
])
createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);