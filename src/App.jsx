/* eslint-disable react-refresh/only-export-components */

import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoadingPage from "./components/Loader/index.jsx";
import Home from "./Home.jsx";
import PoliticaDePrivacidadePage from "./PrivacyPolicy/page.jsx";
import "./Home.css";

// fica fora do componente para o loader não repetir ao voltar para "/"
let jaCarregou = false;

// Página inicial com tela de carregamento
function HomePage() {
  const [loading, setLoading] = useState(!jaCarregou);
  const [mostrarHome, setMostrarHome] = useState(jaCarregou);

  const finalizar = () => {
    jaCarregou = true;
    setLoading(false);
  };

  return (
    <>
      {/* a Home (e o header) só monta quando o loader começa a sair */}
      {mostrarHome && <Home />}
      {loading && (
        <LoadingPage
          onSaida={() => setMostrarHome(true)}
          onFinish={finalizar}
        />
      )}
    </>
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
          <Route path="*" element={<h1>Página não encontrada</h1>} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}

createRoot(document.getElementById("root")).render(<App />);