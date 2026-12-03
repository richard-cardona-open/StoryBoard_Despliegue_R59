import type { CSSProperties, ReactNode } from 'react';
import type { Fuente, TablaPropsData } from '../data/tipos';

/** Estilo de animación escalonada (equivalente a rv(node, i, ms) del original) */
export function rvStyle(i: number, ms = 80): CSSProperties {
  return { animationDelay: `${i * ms}ms` };
}

export interface PopItem {
  /** etiqueta pequeña */
  k: string;
  /** valor */
  v: string;
}

export interface PopProps {
  title: string;
  desc: string;
  items: PopItem[];
  tag?: { cls: Fuente; txt: string };
  onClose: () => void;
}

/** Popover con cuadrícula de datos (buildPop / buildUrlPop / buildPortPop / buildSubPop) */
export function Pop({ title, desc, items, tag, onClose }: PopProps) {
  return (
    <div className="pop">
      <div className="pophead">
        <b>{title}</b>
        <button type="button" className="popclose" title="Cerrar" onClick={onClose}>✕</button>
      </div>
      <p className="popdesc">{desc}</p>
      <div className="popgrid">
        {items.map((it) => (
          <div className="popitem" key={it.k}>
            <small>{it.k}</small>
            <span>{it.v}</span>
          </div>
        ))}
      </div>
      {tag && <span className={`poptag ${tag.cls}`}>{tag.txt}</span>}
    </div>
  );
}

/** Tabla de detalle (helper tbl / mkTable del original) */
export function TablaDet({ head, rows, cls }: TablaPropsData) {
  return (
    <div className="tscroll">
      <table className="tb">
        <thead>
          <tr>
            {head.map((h) => <th key={h}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri}>
              {r.map((c, ci) => {
                const k = ci === 0 ? 'k' : '';
                const extra = cls?.[ci] ?? '';
                const className = `${extra} ${k}`.trim();
                return <td key={ci} className={className || undefined}>{c}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export interface TerminalProps {
  lines: Array<[string, string]>;
  step?: number;
}

/** Bloque de terminal (pre con líneas coloreadas) */
export function Terminal({ lines, step = 110 }: TerminalProps) {
  return (
    <pre>
      {lines.map((l, i) => (
        <div key={i} className={`${l[1]} rv`.trim()} style={rvStyle(i, step)}>
          {l[0] || '\u00A0'}
        </div>
      ))}
    </pre>
  );
}

export interface ChipSelectProps {
  items: Array<{ key: string; label: string; usrdef?: boolean }>;
  selected: string | null;
  onSelect: (key: string | null) => void;
  step?: number;
}

/** Grupo de chips seleccionables con popover implícito (rArq / rFqdn) */
export function ChipSelect({ items, selected, onSelect, step = 65 }: ChipSelectProps) {
  return (
    <div className="chips">
      {items.map((it, i) => (
        <button
          key={it.key}
          type="button"
          className={`chip rv${it.usrdef ? ' usrdef' : ''}${selected === it.key ? ' sel' : ''}`}
          style={rvStyle(i, step)}
          onClick={() => onSelect(selected === it.key ? null : it.key)}
        >
          {it.label}
        </button>
      ))}
    </div>
  );
}

export function P({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <p style={style}>{children}</p>;
}
