/* eslint-disable no-undef */
/* eslint-disable react/prop-types */

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import {
  FiHome,
  FiUser,
  FiLayers,
  FiMail,
} from "react-icons/fi";

import ThemeToggle from "../Buttons/useThemeToggle";
import "./style.css";

const EASE = [0.25, 0.8, 0.25, 1];
const EASE_OUT = [0.22, 1, 0.36, 1];
const EASE_SLIDE = [0.77, 0, 0.175, 1];

const SECTION_IDS = {
  PT: ["inicio", "sobre", "projetos", "contatos"],
  EN: ["home", "about", "projects", "contacts"],
};

const NAV_ICONS = [
  FiHome,
  FiUser,
  FiLayers,
  FiMail,
];

/* ==========================================
   VARIANTS (estados: rest, hover, tap, clicked)
   O <a> controla o estado e repassa para os filhos
========================================== */

// <li>: entrada do item
const liVariants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

// <a>: leve "aperto" ao clicar
const linkVariants = {
  rest: { scale: 1 },
  hover: { scale: 1 },
  tap: { scale: 0.985 },
  clicked: { scale: 1 },
};

// Fundo que varre o item da esquerda para a direita
const fillVariants = {
  rest: { scaleX: 0 },
  hover: { scaleX: 1 },
  tap: { scaleX: 1 },
  clicked: { scaleX: 1 },
};

// Linha que se desenha embaixo do item
const drawVariants = {
  rest: { scaleX: 0 },
  hover: { scaleX: 1 },
  tap: { scaleX: 1 },
  clicked: { scaleX: 1 },
};

const numberVariants = {
  rest: { x: 0 },
  hover: { x: 4 },
  tap: { x: 4 },
  clicked: { x: 4 },
};

const labelVariants = {
  rest: { x: 0, letterSpacing: "-1.5px", scale: 1 },
  hover: { x: 18, letterSpacing: "-0.5px", scale: 1 },
  tap: { x: 10, letterSpacing: "-0.5px", scale: 0.98 },
  clicked: { x: 24, letterSpacing: "0px", scale: 1 },
};

const iconVariants = {
  rest: { x: 0, scale: 1, rotate: 0 },
  hover: { x: -6, scale: 1.25, rotate: -8 },
  tap: { x: -6, scale: 1.1, rotate: -8 },
  clicked: { x: 8, scale: 1.3, rotate: 0 },
};

export default function PyramidMenu({ language, navtexts = [], CorStyle = () => ({}), handleLanguageChange = () => {},
 handleThemeChange = () => {}, }) {


  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [clicked, setClicked] = useState(null);
  const closeTimer = useRef(null);

  const btn = useRef(null);
  const firstLink = useRef(null);
  const reduce = useReducedMotion();
  const getyear = new Date().getFullYear();
  const lang = String(language || "PT").trim().toUpperCase();
  const ids = SECTION_IDS[lang] || SECTION_IDS.PT;

  // Itens da navegação
  const items = navtexts
    .map((label, i) => ({
      label,
      id: ids[i],
    }))
    .filter((item) => item.id);

  const close = () => setOpen(false);

  // Toca a animação do item clicado e fecha o menu logo depois
  const handleItemClick = (id) => {
    setClicked(id);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(close, reduce ? 0 : 420);
  };

  // Verifica se o componente está montado
  useEffect(() => {
    setMounted(true);
    return () => clearTimeout(closeTimer.current);
  }, []);

  // Limpa o item clicado quando o menu fecha
  useEffect(() => {
    if (!open) setClicked(null);
  }, [open]);

  // Controle do teclado e scroll
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };


    document.addEventListener("keydown", onKey);

    document.body.style.overflow = open ? "hidden" : "";

    const timer = open
      ? setTimeout(() => firstLink.current?.focus(), 500)
      : null;

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";

      if (timer) clearTimeout(timer);
    };
  }, [open]);

  // Duração das animações
  const duration = reduce ? 0 : 0.5;

  // Transições prontas (com movimento reduzido, tudo instantâneo)
  const smooth = (time) => (reduce ? { duration: 0 } : { duration: time, ease: EASE_OUT });
  const slide = (time) => (reduce ? { duration: 0 } : { duration: time, ease: EASE_SLIDE });
  const spring = reduce
    ? { duration: 0 }
    : { type: "spring", stiffness: 380, damping: 16 };

  // Animação original do painel
  const panel = {
    hidden: {
      x: "100%",
    },

    show: {
      x: "0%",
      transition: {
        duration,
        ease: EASE,
        when: "beforeChildren",
        staggerChildren: reduce ? 0 : 0.08,
        staggerDirection: -1,
      },
    },

    exit: {
      x: "-100%",
      transition: {
        duration,
        ease: EASE,
      },
    },
  };

  if (!mounted) return null;

  return createPortal(
    <div className={`pm-root ${open ? "pm-open" : ""}`}>

      {/* BOTÃO HAMBÚRGUER */}
      <button ref={btn} type="button" className="pm-btn" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="pm-nav" onClick={() => setOpen((previous) => !previous)} >
        <span className="pm-line" />
        <span className="pm-line" />
        <span className="pm-line" />
      </button>

      {/* PAINEL DE NAVEGAÇÃO */}
      <AnimatePresence>
        {open && (
          <motion.div key="pm-overlay" id="pm-nav" className="Nav_animation-wrapper" variants={panel}
            initial={{ clipPath: "circle(0px at calc(100% - 61px) 36px)", }}
            animate={{ clipPath: "circle(150vmax at calc(100% - 61px) 36px)", }}
            exit={{ clipPath: "circle(0px at calc(100% - 61px) 36px)", }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], }} aria-label="Navegação principal" >
            <div className="Nav_animetion">
              {/* NAVEGAÇÃO PRINCIPAL */}
              <nav aria-label="Navegação principal">
                <ul className="pm-list">

                  {items.map((item, i) => {
                    const Icon = NAV_ICONS[i];
                    const isClicked = clicked === item.id;

                    return (
                      <motion.li
                        className={`pm-item ${isClicked ? "pm-clicked" : ""}`}
                        key={item.id}
                        variants={liVariants}
                        initial="hidden"
                        animate="show"
                        transition={{
                          duration,
                          ease: EASE,
                          delay: reduce ? 0 : 0.35 + i * 0.08,
                        }}
                      >
                        <motion.a
                          ref={i === 0 ? firstLink : null}
                          className="pm-link"
                          href={`#${item.id}`}
                          onClick={() => handleItemClick(item.id)}
                          variants={linkVariants}
                          initial="rest"
                          animate={isClicked ? "clicked" : "rest"}
                          whileHover="hover"
                          whileTap="tap"
                          transition={smooth(0.35)}
                        >
                          <motion.span className="pm-fill" variants={fillVariants} transition={slide(0.55)} />
                          <motion.span className="pm-draw" variants={drawVariants} transition={slide(0.6)} />

                          <motion.span className="pm-number" variants={numberVariants} transition={smooth(0.4)}>
                            0{i + 1}
                          </motion.span>

                          <motion.span className="pm-label" variants={labelVariants} transition={smooth(0.5)} style={{ originX: 0 }}>
                            {item.label}
                          </motion.span>

                          {Icon && (
                            <motion.span className="pm-icon-wrap" variants={iconVariants} transition={spring}>
                              <Icon className="pm-icon" />
                            </motion.span>
                          )}
                        </motion.a>
                      </motion.li>
                    );
                  })}

                </ul>
                  <section className="bottom-navation" id="bottom-navation">
                    <p>© {getyear} {language === 'PT' ? 'Maycon Douglas.' : 'Maycon Douglas.'}</p>
                </section>
              </nav>

              {/* TEMA E IDIOMA */}
              <motion.div
                className="pm-tools"
                variants={liVariants}
                initial="hidden"
                animate="show"
                transition={{ duration, ease: EASE, delay: reduce ? 0 : 0.35 + items.length * 0.08 }}
              >
                <ThemeToggle theme={undefined} onThemeChange={handleThemeChange} />
                <div className="lingua">
                  {["PT", "EN"].map((code) => (
                    <button key={code} type="button" className="lingua__button" style={CorStyle(code)} aria-pressed={lang === code} onClick={() => handleLanguageChange(code)}>
                      {code}
                    </button>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body
  );
}