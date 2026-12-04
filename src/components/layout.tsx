import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { ACTS } from '../data/actos';
import type { Acto, SubStepDef } from '../data/actos';
import type { SubArg } from '../data/tipos';

/** Barra lateral con la lista de actos */
export function Rail({
  idx,
  onGo,
}: {
  idx: number;
  onGo: (i: number) => void;
}) {
  return (
    <aside className="rail">
      {ACTS.map((a: Acto, i: number) => (
        <button
          key={a.n}
          type="button"
          className={`ritem${i === idx ? ' on' : ''}`}
          onClick={() => onGo(i)}
        >
          <span className="rn">{a.n}</span>
          <span className="rt">{a.title}</span>
          <span className={`rd ${a.status}`} />
        </button>
      ))}
    </aside>
  );
}

/** Subpasos del acto activo */
export function Substeps({
  act,
  sub,
  onPick,
  children,
}: {
  act: Acto;
  sub: SubArg | undefined;
  onPick: (a?: SubArg) => void;
  children?: ReactNode;
}) {
  const [encendidos, setEncendidos] = useState<number[]>([]);

  // Encendido escalonado, como los setTimeout del original
  useEffect(() => {
    setEncendidos([]);
    const timers = (act.subs as SubStepDef[]).map((_, k) =>
      setTimeout(() => setEncendidos((prev) => [...prev, k]), 250 + k * 140),
    );
    return () => timers.forEach(clearTimeout);
  }, [act]);

  return (
    <div className="substeps">
      {act.subs.map((s, k) => (
        <button
          key={s.l}
          type="button"
          className={`ss rv${encendidos.includes(k) ? ' on' : ''}${s.a !== undefined && s.a === sub ? ' on' : ''}`}
          onClick={() => onPick(s.a)}
        >
          <b>{k + 1}</b>
          {s.l}
        </button>
      ))}
      {children}
    </div>
  );
}

/** Panel de detalle documental (details.det · repara el detBox ausente del original) */
export function DetailPanel({ act, sub }: { act: Acto; sub: SubArg | undefined }) {
  const Detail = act.Detail;
  return (
    <details className="det" key={act.n}>
      <summary>Detalle documental</summary>
      <div className="detbody">
        <Detail sub={sub} />
      </div>
    </details>
  );
}
