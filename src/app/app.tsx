import type { FC } from "react";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

import { routes } from "./routes";

const router = createBrowserRouter(
  routes
);

const App: FC = () => {
  return (
    <RouterProvider router={router} />
  );
};

export default App;
