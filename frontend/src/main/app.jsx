import { useEffect, useState } from "react";
import { HashRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Header from "../components/layout/header.jsx";
import SideBar from "../components/layout/sideBar.jsx";
import Footer from "../components/layout/footer.jsx";
import AppRoutes from "./routes.jsx";

function App() {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("sidebar-collapse", collapsed);
  }, [collapsed]);

  return (
    <HashRouter>
      <div className="app-wrapper">
        {/* Navbar */}
        <Header onToggle={() => setCollapsed(!collapsed)} />
        {/* Sidebar */}
        <SideBar sidebarCollapsed={collapsed} />
        {/* Conteúdo */}
        <div className="app-main p-4">
          <AppRoutes />
        </div>
        {/* Footer */}
        <Footer />
        <ToastContainer position="top-right" autoClose={4000} />
      </div>
    </HashRouter>
  );
}

export default App;
