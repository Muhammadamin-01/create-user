import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "../pages/Home";
import MainLayouts from "../latouts/MainLayouts";
import { Children } from "react";

function Routes() {
  const router = createBrowserRouter([
    {
      path: "/",
      Element: <MainLayouts />,
      Children: [
        {
          index: true,
          Element: <Home />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
}

export default Routes;
