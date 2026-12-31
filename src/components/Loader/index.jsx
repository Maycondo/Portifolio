/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */

import { useEffect, useState } from "react";
import "./style.css";

const DURACAO = 2200;
const ATRASO_SAIDA = 300;
const SAIDA = 900;

export default function LoadingPage({ onSaida, onFinish }) {
  const [progresso, setProgresso] = useState(0);
  const [saindo, setSaindo] = useState(false);
  const [visivel, setVisivel] = useState(true);

  useEffect(() => {
    let frame;
    let timerSaida;
    let timerFim;

    const inicio = performance.now();
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const animar = (agora) => {
      const tempo = Math.min(Math.max((agora - inicio) / DURACAO, 0), 1);
      // acelera no começo e desacelera no final
      const suave =
        tempo < 0.5
          ? 4 * tempo ** 3
          : 1 - Math.pow(-2 * tempo + 2, 3) / 2;

      setProgresso(Math.round(suave * 100));

      if (tempo < 1) {
        frame = requestAnimationFrame(animar);
        return;
      }

      timerSaida = setTimeout(() => {
        onSaida?.();
        setSaindo(true);

        timerFim = setTimeout(() => {
          document.body.style.overflow = overflowAnterior;
          setVisivel(false);
          onFinish?.();
        }, SAIDA);
      }, ATRASO_SAIDA);
    };

    frame = requestAnimationFrame(animar);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timerSaida);
      clearTimeout(timerFim);
      document.body.style.overflow = overflowAnterior;
    };
  }, []);

  if (!visivel) return null;

  const letras = (palavra, inicio) =>
    [...palavra].map((letra, i) => (
      <span
        key={`${palavra}-${i}`}
        style={{ animationDelay: `${(inicio + i) * 0.045}s` }}
      >
        {letra}
      </span>
    ));

  const nome = (variante) => (
    <span className={`mdl__camada mdl__camada--${variante}`}>
      <span className="mdl__linha">{letras("Portfólio", 0)}</span>
    </span>
  );

  return (
    <div
      className={`mdl ${saindo ? "mdl--saindo" : ""}`}
      style={{ "--progresso": progresso }}
    >
      <div className="mdl__conteudo">
        <p className="mdl__status">
          <span className="mdl__ponto" aria-hidden="true" />
          {progresso < 100 ? "Carregando portfólio" : "Tudo pronto"}
        </p>

        <p className="mdl__nome" aria-label="Portfólio">
          <span className="mdl__pilha" aria-hidden="true">
            {nome("fundo")}
            {nome("tinta")}
          </span>
        </p>

        <p className="mdl__profissao">
          <span aria-hidden="true">&lt;</span>
          Desenvolvedor Full Stack
          <span aria-hidden="true"> /&gt;</span>
        </p>

        <p className="mdl__tecnologias">React, Node.js, Python e Java</p>

        <div className="mdl__rodape">
          <span>Maycon Douglas</span>
          <span className="mdl__numero" aria-hidden="true">
            {progresso}%
          </span>
        </div>

        <div
          className="mdl__barra"
          role="progressbar"
          aria-label="Carregando portfólio"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progresso}
        >
          <div />
        </div>
      </div>
    </div>
  );
}