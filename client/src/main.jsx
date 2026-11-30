import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import PublicSite from "./components/PublicSite.jsx";

// Hash routes keep public pages working without changing the production
// reverse-proxy configuration. Existing password-reset links still work.
function Entry() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const route = hash.replace(/^#\/?/, "").replace(/\/$/, "");
  const hasResetToken = new URLSearchParams(window.location.search).has("resetToken");
  const isApp = route === "app" || route === "login" || hasResetToken;

  return isApp ? <App /> : <PublicSite route={route} />;
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Entry />
  </StrictMode>
);
