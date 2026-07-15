import { useEffect } from "react";
import { RouterProvider } from "react-router";
import { router } from "./routes";
import { LanguageProvider } from "./contexts/LanguageContext";

function CdnInjector() {
  useEffect(() => {
    if (!document.getElementById("flag-icons-css")) {
      const link = document.createElement("link");
      link.id = "flag-icons-css";
      link.rel = "stylesheet";
      link.href = "https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/css/flag-icons.min.css";
      document.head.appendChild(link);
    }
  }, []);
  return null;
}

export default function App() {
  return (
    <LanguageProvider>
      <CdnInjector />
      <RouterProvider router={router} />
    </LanguageProvider>
  );
}
