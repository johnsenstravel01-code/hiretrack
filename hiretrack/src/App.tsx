
import { useState } from "react";

import DashboardPage from "./pages/DashboardPage";
import Sidebar from "./components/layouts/Sidebar";
import Header from "./components/layouts/Header";

import "./index.css";

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = () => {
    setTheme((current) =>
      current === "light" ? "dark" : "light"
    );
  };

  return (
    <div className="app" data-theme={theme}>
      <Sidebar />

      <div className="app-main">
        <Header
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <DashboardPage />
      </div>
    </div>
  );
}
