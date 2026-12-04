import { useCallback, useEffect, useState } from 'react';
import { ACTS } from './data/actos';
import type { SubArg } from './data/tipos';
import { DetailPanel, Rail, Substeps } from './components/layout';
import { BotonDescargarEnv } from './components/acts/ActosProceso';
import { HostsProvider } from './components/HostsContext';

const INTERVALO_AUTOPLAY = 8000;

function Storyboard() {
  const [idx, setIdx] = useState(0);
  const [sub, setSub] = useState<SubArg | undefined>(undefined);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [presentacion, setPresentacion] = useState(false);

  const acto = ACTS[idx];

  const ir = useCallback((i: number) => {
    setIdx((prev) => {
      const next = (i + ACTS.length) % ACTS.length;
      if (next !== prev) setSub(undefined);
      return next;
    });
  }, []);

  const detener = useCallback(() => setReproduciendo(false), []);

  // Reproducción automática: avanza cada 8 s con ciclo continuo
  useEffect(() => {
    if (!reproduciendo) return;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % ACTS.length);
      setSub(undefined);
    }, INTERVALO_AUTOPLAY);
    return () => clearInterval(timer);
  }, [reproduciendo]);

  const elegirSub = (a?: SubArg) => {
    detener();
    if (a !== undefined) setSub(a);
  };

  return (
    <div className={`wrap${presentacion ? ' pres' : ''}`}>
      <h1>Storyboard animado · Despliegue Smartflex 8.59</h1>
      <p className="sub">
        11 actos sobre IG_21 · Verde = documentado · Ámbar = parcial · Rojo = no documentado
      </p>

      <div className="topbar">
        <div className="prog">
          <i style={{ width: `${((idx + 1) / ACTS.length) * 100}%` }} />
        </div>
        <button
          type="button"
          className={`mode${presentacion ? ' on' : ''}`}
          onClick={() => setPresentacion((p) => !p)}
        >
          {presentacion ? '◼ Salir de presentación' : '◻ Modo presentación'}
        </button>
      </div>

      <div className="layout">
        <Rail idx={idx} onGo={(i) => { detener(); ir(i); }} />

        <main className="stage">
          <span className="badge">{acto.sec}</span>
          <h2>{acto.n}. {acto.title}</h2>
          <p className="desc">{acto.desc}</p>

          <Substeps act={acto} sub={sub} onPick={elegirSub}>
            {acto.n === 6 && <BotonDescargarEnv sel={sub ?? acto.def} />}
          </Substeps>

          <div className="canvas" key={`${acto.n}-${sub ?? ''}`}>
            <acto.Render sel={sub ?? acto.def} onSel={elegirSub} />
          </div>

          {acto.gap && (
            <div className={`gapnote${acto.status === 'doc' ? ' ok' : ''}`}>{acto.gap}</div>
          )}

          <DetailPanel act={acto} sub={sub ?? acto.def} />

          <div className="ctrl">
            <button type="button" onClick={() => { detener(); ir(idx - 1); }}>← Anterior</button>
            <button
              type="button"
              className="primary"
              onClick={() => setReproduciendo((r) => !r)}
            >
              {reproduciendo ? '⏸ Pausar' : '▶ Reproducir'}
            </button>
            <button type="button" onClick={() => { detener(); ir(idx + 1); }}>Siguiente →</button>
            <span className="cnt">Acto {idx + 1} de {ACTS.length}</span>
          </div>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <HostsProvider>
      <Storyboard />
    </HostsProvider>
  );
}

