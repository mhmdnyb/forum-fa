import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router";
import { Toaster } from "react-hot-toast";
createRoot(document.getElementById("root") as HTMLElement).render(
  <>
    {" "}
    <BrowserRouter>
      <App />
    </BrowserRouter>
    <Toaster position="top-center"></Toaster>
  </>,
);
