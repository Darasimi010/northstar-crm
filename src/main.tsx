import React from "react";
import ReactDOM from "react-dom/client";
import { ConfigProvider } from "antd";
import App from "./App";
import "antd/dist/reset.css";
import "./App.css";

const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("Root element not found");

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <ConfigProvider
      theme={{
        token: {
          fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          colorPrimary: "#527e61",
          colorSuccess: "#527e61",
          colorWarning: "#b99b63",
          colorError: "#b77876",
          colorInfo: "#7188b1",
          borderRadius: 8,
          controlHeight: 40,
          fontSize: 12,
        },
        components: {
          Button: { primaryShadow: "none", defaultShadow: "none" },
          Table: { headerBg: "#fafbf9", headerColor: "#78867b", rowHoverBg: "#f8faf6" },
          Modal: { borderRadiusLG: 16 },
        },
      }}
    >
      <App />
    </ConfigProvider>
  </React.StrictMode>,
);
