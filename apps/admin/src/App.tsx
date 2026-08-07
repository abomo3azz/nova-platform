import {
  RouterProvider,
} from "react-router-dom";

import { Toaster } from "sonner";

import { router } from "./router";

import "./styles/dashboard.css";
import "./styles/sidebar.css";




export default function App() {
  return (
    <>
      <RouterProvider
        router={router}
      />

      <Toaster
        richColors
        position="top-right"
      />
    </>
  );
}