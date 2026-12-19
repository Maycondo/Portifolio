/* eslint-disable react-refresh/only-export-components */

import { useState, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import LoadingPage from "./components/Loader/index.jsx";
import Home from "./Home.jsx";
import PoliticaDePrivacidadePage from "./PrivacyPolicy/page.tsx";

import "./Home.css";

// Página inicial com Loader
function HomePage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return loading ? (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#000",
        zIndex: 9999,
      }}
    >
      <LoadingPage />
    </div>
  ) : (
    <Home />
  );
}

// Aplicação principal
function App() {
  return (
    <MotionConfig reducedMotion="never">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route
            path="/politica-de-privacidade"
            element={<PoliticaDePrivacidadePage />}
          />

          {/* Rota para páginas inexistentes */}
          <Route
            path="*"
            element={<h1>Página não encontrada</h1>}
          />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

createRoot(document.getElementById("root")).render(
  <App />
);
