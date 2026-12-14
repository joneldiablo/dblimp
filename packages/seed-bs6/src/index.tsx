import React from "react";
import ReactDOM from "react-dom/client";

import "bootstrap/dist/css/bootstrap.css";
import "./index.css";

import { BrowserRouterSchema } from "@dblimp/core";

import appCtrl, { appReady } from "./app-ctrl";

function SeedBs6Loader() {
  const [ready, setReady] = React.useState<boolean>(false);

  React.useEffect(() => {
    let cancelled = false;
    appReady.then(() => {
      if (!cancelled) setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!ready) {
    return (
      <main className="seed-bs6-shell">
        <div className="seed-bs6-loading">
          <p className="seed-bs6-kicker">dbl-seed-bs6</p>
          <h1>Loading schema contract…</h1>
        </div>
      </main>
    );
  }

  return <BrowserRouterSchema routes={appCtrl.rootSchema!} />;
}

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <React.StrictMode>
    <SeedBs6Loader />
  </React.StrictMode>
);
