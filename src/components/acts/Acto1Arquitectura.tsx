import { useState } from 'react';
import { CONTENEDORES, TABLA_CONTENEDORES } from '../../data/arquitectura';
import { Pop, TablaDet } from '../ui';
import type { PopItem } from '../ui';

/** Caja del diagrama interactivo */
interface CajaDiag {
  id: string;
  label: string;
  ico: string;
  x: number;
  y: number;
  w?: number;
  /** clave del contenedor conocido en CONTENEDORES */
  key?: string;
  /** muestra información PENDIENTE */
  pendiente?: boolean;
  /** caja decorativa (actores externos), no clickeable */
  actor?: boolean;
  /** icono SVG de la tecnología real (clave de ICONOS_TEC, reemplaza al emoji) */
  tech?: string;
}

/** Iconos de tecnologías reales (archivos en /public) — BASE_URL hace que funcionen en GitHub Pages */
const B = import.meta.env.BASE_URL;
const ICONOS_TEC: Record<string, string> = {
  redis: `${B}redis-logo.svg`,
  oracle: `${B}oracle-svgrepo-com.svg`,
  nodejs: `${B}nodejs-svgrepo-com.svg`,
  solr: `${B}solr-svgrepo-com.svg`,
  tomcat: `${B}tomcat-svgrepo-com.svg`,
  superset: `${B}apache-superset.svg`,
  karaf: `${B}karaf-logo.svg`,
  postgresql: `${B}postgresql.svg`,
  activemq: `${B}apache_activemq-icon.svg`,
  loki: `${B}grafana-loki.svg`,
};

/** Zonas del diagrama */
const ZONAS_DIAG = [
  { cls: 'priv', label: 'Servidor privado', x: 96, y: 16, w: 620, h: 240 },
  { cls: 'bd', label: 'Servidor BD', x: 732, y: 16, w: 140, h: 128 },
  { cls: 'pub', label: 'Servidor público', x: 96, y: 288, w: 620, h: 188 },
];

/** Cajas del diagrama (posición sobre el lienzo de 900×580) */
const CAJAS: CajaDiag[] = [
  // Zona rosa · Servidor privado
  { id: 'logscollectorpriv', label: 'Log Collector', ico: '📜', x: 150, y: 40, w: 100, key: 'logscollectorpriv', tech: 'loki' },
  { id: 'logsvol-priv', label: 'Logs Volume', ico: '🗂️', x: 330, y: 30, w: 100, pendiente: true },
  { id: 'cache', label: 'Cache', ico: '🔴', x: 150, y: 112, key: 'cache', tech: 'redis' },
  { id: 'queuesapp', label: 'App Queues', ico: '🧩', x: 290, y: 112, key: 'queuesapp', tech: 'activemq' },
  { id: 'searchengine', label: 'Search', ico: '🔍', x: 430, y: 112, key: 'searchengine', tech: 'solr' },
  { id: 'application', label: 'Application', ico: '🐱', x: 570, y: 112, key: 'application', tech: 'tomcat' },
  { id: 'dashboard', label: 'Dashboard', ico: '📊', x: 150, y: 184, key: 'dashboard', tech: 'superset' },
  { id: 'dashboardcache', label: 'Dashboard Cache', ico: '🔴', x: 290, y: 184, key: 'dashboardcache', tech: 'redis' },
  { id: 'dashboarddb', label: 'Dashboard DB', ico: '🐘', x: 430, y: 184, key: 'dashboarddb', tech: 'postgresql' },
  { id: 'queuesint', label: 'Integration Queues', ico: '🧩', x: 570, y: 184, key: 'queuesint', tech: 'activemq' },
  // Servidor de archivos (a la derecha, debajo del Servidor BD)
  { id: 'filesmanagem', label: 'Files Managem', ico: '📁', x: 750, y: 176, w: 104, pendiente: true },
  // Zona amarilla · Servidor BD (usa PopOracle con contenedores y PDBs)
  { id: 'db', label: 'Data Base', ico: '🛢️', x: 750, y: 52, w: 104, tech: 'oracle' },
  // Zona verde · Servidor público
  { id: 'logscollectorpub', label: 'Log Collector', ico: '📜', x: 150, y: 304, w: 100, key: 'logscollectorpub', tech: 'loki' },
  { id: 'logsvol-pub', label: 'Logs Volume', ico: '🗂️', x: 330, y: 294, w: 100, pendiente: true },
  { id: 'integration', label: 'Integration', ico: '⚗️', x: 116, y: 412, key: 'integration', tech: 'karaf' },
  { id: 'portal', label: 'Portal', ico: '🐱', x: 239, y: 412, key: 'portal', tech: 'tomcat' },
  { id: 'ordersmanagement', label: 'OM', ico: '🐱', x: 362, y: 412, key: 'ordersmanagement', tech: 'tomcat' },
  { id: 'chat', label: 'Chat', ico: '💬', x: 485, y: 412, key: 'chat', tech: 'nodejs' },
  { id: 'notifications', label: 'Notification', ico: '🔔', x: 608, y: 412, key: 'notifications', tech: 'nodejs' },
  // Actores externos (decorativos)
  { id: 'ext', label: 'External Systems', ico: '🔗', x: 96, y: 508, actor: true },
  { id: 'chatbot', label: 'Chatbot', ico: '🤖', x: 202, y: 508, actor: true },
  { id: 'payment', label: 'Payment Gateway', ico: '💳', x: 309, y: 508, w: 96, actor: true },
  { id: 'mobile', label: 'Mobile Users', ico: '📱', x: 416, y: 508, actor: true },
  { id: 'rpa', label: 'RPA', ico: '🦾', x: 522, y: 508, actor: true },
  { id: 'endusers', label: 'End Users', ico: '🖥️', x: 629, y: 508, actor: true },
];

/** Conexión animada: puntos de quiebre ortogonales (el path se suaviza con giros redondeados) */
interface Conexion {
  id: string;
  /** caja de origen — al activarla se animan sus conexiones */
  from: string;
  /** caja secundaria que también anima la conexión (extremo opuesto de una bidireccional) */
  alt?: string;
  p: Array<[number, number]>;
  /** flecha en ambos extremos (bidireccional) */
  both?: boolean;
  /** 'sql' = violeta (consultas a BD) · 'log' = cian (envío de logs) · 'int' = blanco (llamadas internas) */
  tipo?: 'sql' | 'log' | 'int';
}

/** Construye un path ortogonal con giros redondeados a partir de los puntos de quiebre */
function rutaOrto(p: Array<[number, number]>, r = 9): string {
  if (p.length < 2) return '';
  let d = `M${p[0][0]},${p[0][1]}`;
  for (let i = 1; i < p.length - 1; i++) {
    const [x0, y0] = p[i - 1];
    const [x1, y1] = p[i];
    const [x2, y2] = p[i + 1];
    const inLen = Math.hypot(x1 - x0, y1 - y0) || 1;
    const outLen = Math.hypot(x2 - x1, y2 - y1) || 1;
    const rr = Math.min(r, inLen / 2, outLen / 2);
    const sx = x1 - ((x1 - x0) / inLen) * rr;
    const sy = y1 - ((y1 - y0) / inLen) * rr;
    const ex = x1 + ((x2 - x1) / outLen) * rr;
    const ey = y1 + ((y2 - y1) / outLen) * rr;
    d += ` L${sx},${sy} Q${x1},${y1} ${ex},${ey}`;
  }
  const [lx, ly] = p[p.length - 1];
  d += ` L${lx},${ly}`;
  return d;
}

const CONEXIONES: Conexion[] = [
  // Application ↔ Data Base (consultas SQL, ida y vuelta)
  { id: 'rutaAppDb', from: 'application', alt: 'db', p: [[658, 139], [712, 139], [712, 79], [750, 79]], both: true, tipo: 'sql' },
  // Application → servicios del clúster privado (por los pasillos)
  { id: 'f-app-cache', from: 'application', p: [[638, 112], [638, 102], [194, 102], [194, 112]], tipo: 'int' },
  { id: 'f-app-qa', from: 'application', p: [[614, 112], [614, 100], [358, 100], [358, 112]], tipo: 'int' },
  { id: 'f-app-search', from: 'application', p: [[570, 127], [544, 127], [544, 106], [474, 106], [474, 112]], tipo: 'int' },
  { id: 'f-app-dash', from: 'application', p: [[614, 166], [614, 175], [194, 175], [194, 184]], tipo: 'int' },
  // Dashboard → sus componentes
  { id: 'f-dash-dc', from: 'dashboard', p: [[218, 184], [218, 178], [334, 178], [334, 184]], tipo: 'int' },
  { id: 'f-dash-db', from: 'dashboard', p: [[194, 238], [194, 246], [474, 246], [474, 238]], tipo: 'int' },
  // Application → Files Managem y Notification (columnas del margen derecho)
  { id: 'f-app-files', from: 'application', p: [[658, 123], [704, 123], [704, 203], [750, 203]], tipo: 'int' },
  { id: 'f-app-notif', from: 'application', p: [[658, 147], [886, 147], [886, 439], [696, 439]], tipo: 'int' },
  // Servicios públicos → Application (corredor entre zonas + columnas del margen)
  { id: 'f-int-app', from: 'integration', p: [[116, 439], [88, 439], [88, 282], [680, 282], [680, 155], [658, 155]], tipo: 'int' },
  { id: 'f-om-app', from: 'ordersmanagement', p: [[450, 427], [467, 427], [467, 276], [688, 276], [688, 161], [658, 161]], tipo: 'int' },
  { id: 'f-portal-app', from: 'portal', p: [[283, 412], [283, 270], [696, 270], [696, 165], [658, 165]], tipo: 'int' },
  // Actores → contenedores
  { id: 'f-endusers-app', from: 'endusers', p: [[717, 535], [724, 535], [724, 266], [664, 266], [664, 139], [658, 139]], tipo: 'int' },
  { id: 'f-mobile-om', from: 'mobile', p: [[460, 508], [460, 492], [406, 492], [406, 466]], tipo: 'int' },
  { id: 'f-mobile-portal', from: 'mobile', p: [[438, 508], [438, 498], [283, 498], [283, 466]], tipo: 'int' },
  { id: 'f-mobile-chat', from: 'mobile', p: [[482, 508], [482, 466]], tipo: 'int' },
  { id: 'f-portal-chat', from: 'portal', p: [[283, 466], [283, 476], [506, 476], [506, 466]], tipo: 'int' },
  { id: 'f-app-chat', from: 'application', p: [[570, 135], [544, 135], [544, 412]], tipo: 'int' },
  { id: 'f-om-chat', from: 'ordersmanagement', p: [[450, 439], [485, 439]], tipo: 'int' },
  { id: 'f-om-notif', from: 'ordersmanagement', p: [[430, 466], [430, 480], [630, 480], [630, 466]], tipo: 'int' },
  // Data Base → Integration y Integration ↔ External Systems
  { id: 'f-db-int', from: 'db', p: [[854, 92], [880, 92], [880, 264], [140, 264], [140, 412]], tipo: 'int' },
  { id: 'f-int-ext', from: 'integration', alt: 'ext', p: [[160, 466], [160, 508]], both: true, tipo: 'int' },
  { id: 'f-int-chatbot', from: 'integration', alt: 'chatbot', p: [[196, 466], [196, 486], [246, 486], [246, 508]], both: true, tipo: 'int' },
  { id: 'f-int-payment', from: 'integration', alt: 'payment', p: [[188, 466], [188, 494], [353, 494], [353, 508]], both: true, tipo: 'int' },
  { id: 'f-int-qi', from: 'integration', p: [[130, 412], [130, 260], [556, 260], [556, 230], [570, 230]], tipo: 'int' },
  { id: 'f-rpa-app', from: 'rpa', p: [[586, 508], [586, 258], [536, 258], [536, 150], [570, 150]], tipo: 'int' },
  // Servidor privado → Logs Volume (abanico convergente; LV en y30-84, base y84)
  { id: 'f-lc-priv', from: 'logscollectorpriv', p: [[250, 67], [330, 67]], tipo: 'log' },
  { id: 'f-qa-lv', from: 'queuesapp', p: [[310, 112], [310, 96], [380, 96], [380, 84]], tipo: 'log' },
  { id: 'f-app-lv', from: 'application', p: [[590, 112], [590, 109], [494, 109], [494, 57], [430, 57]], tipo: 'log' },
  { id: 'f-qi-lv', from: 'queuesint', p: [[658, 211], [672, 211], [672, 92], [390, 92], [390, 84]], tipo: 'log' },
  { id: 'f-search-lv', from: 'searchengine', p: [[474, 112], [474, 100], [412, 100], [412, 84]], tipo: 'log' },
  { id: 'f-dash-lv', from: 'dashboard', p: [[194, 184], [194, 176], [270, 176], [270, 90], [364, 90], [364, 84]], tipo: 'log' },
  { id: 'f-dc-lv', from: 'dashboardcache', p: [[334, 184], [334, 178], [400, 178], [400, 90], [374, 90], [374, 84]], tipo: 'log' },
  { id: 'f-ddb-lv', from: 'dashboarddb', p: [[474, 184], [474, 176], [418, 176], [418, 90], [396, 90], [396, 84]], tipo: 'log' },
  // Servidor público → Logs Volume (abanico convergente; LV en y294-348, base y348)
  { id: 'f-lc-pub', from: 'logscollectorpub', p: [[250, 331], [330, 331]], tipo: 'log' },
  { id: 'f-int-lv', from: 'integration', p: [[160, 412], [160, 382], [368, 382], [368, 348]], tipo: 'log' },
  { id: 'f-portal-lv', from: 'portal', p: [[283, 412], [283, 388], [374, 388], [374, 348]], tipo: 'log' },
  { id: 'f-om-lv', from: 'ordersmanagement', p: [[406, 412], [406, 394], [380, 394], [380, 348]], tipo: 'log' },
  { id: 'f-chat-lv', from: 'chat', p: [[529, 412], [529, 398], [386, 398], [386, 348]], tipo: 'log' },
  { id: 'f-notif-lv', from: 'notifications', p: [[652, 412], [652, 404], [392, 404], [392, 348]], tipo: 'log' },
];

/** Cajas que generan al menos una conexión (incluye actores como End Users y Mobile Users, y los extremos de bidireccionales) */
const FUENTES = new Set(CONEXIONES.flatMap((c) => (c.alt ? [c.from, c.alt] : [c.from])));

/** Busca un contenedor conocido por su clave y devuelve también su servidor */
function buscarContenedor(key: string): { cont: { c: string; d: string; img: string; cert: string }; servidor: string } | null {
  for (const [zona, servidor] of [
    ['priv', 'Servidor privado'],
    ['pub', 'Servidor público'],
    ['bd', 'Servidor de base de datos'],
  ] as const) {
    const cont = CONTENEDORES[zona].find((c) => c.c === key);
    if (cont) return { cont, servidor };
  }
  return null;
}

/** Popover del contenedor Oracle (zona BD) */
function PopOracle({ onClose }: { onClose: () => void }) {
  const pdbs = ['SFO80I01', 'SFB80I01', 'SFQ80I01'];
  return (
    <Pop
      title="CONTAINEROSF"
      desc="Contenedor de base de datos Oracle que aloja las bases de datos conectables (PDB) del ambiente."
      items={pdbs.map((p, i) => ({ k: `PDB ${i + 1}`, v: p }))}
      onClose={onClose}
    />
  );
}

/** Popover para componentes aún sin información */
function PopPendiente({ label, onClose }: { label: string; onClose: () => void }) {
  return (
    <Pop
      title={label}
      desc="PENDIENTE"
      items={[{ k: 'Información', v: 'PENDIENTE' }]}
      onClose={onClose}
    />
  );
}

/** Acto 1 · Arquitectura de contenedores (diagrama interactivo) */
export function Acto1Arquitectura() {
  const [selId, setSelId] = useState<string | null>(null);
  /** cajas activas: sus conexiones salientes están animadas */
  const [anim, setAnim] = useState<Set<string>>(new Set());
  const caja = CAJAS.find((c) => c.id === selId);

  /** Clic en una caja: muestra/oculta su información y arranca/detiene sus flujos */
  const alternar = (id: string) => {
    setSelId((prev) => (prev === id ? null : id));
    setAnim((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  };

  let pop: ReturnType<typeof Pop> | null = null;
  if (caja?.key) {
    const found = buscarContenedor(caja.key);
    if (found) {
      const items: PopItem[] = [
        { k: 'Servidor', v: found.servidor },
        { k: 'Imagen', v: found.cont.img },
        { k: 'Certificado', v: found.cont.cert },
      ];
      pop = <Pop title={found.cont.c} desc={found.cont.d} items={items} onClose={() => setSelId(null)} />;
    }
  } else if (caja?.id === 'db') {
    pop = <PopOracle onClose={() => setSelId(null)} />;
  } else if (caja?.pendiente) {
    pop = <PopPendiente label={caja.label} onClose={() => setSelId(null)} />;
  }

  return (
    <>
      <div className="diagrama">
        {ZONAS_DIAG.map((z) => (
          <div
            key={z.cls}
            className={`dzona ${z.cls}`}
            style={{ left: z.x, top: z.y, width: z.w, height: z.h }}
          >
            <span className="zlabel">{z.label}</span>
          </div>
        ))}
        {/* Flujos animados entre contenedores */}
        <svg className="dflujo" width={900} height={580} aria-hidden="true">
          <defs>
            <marker
              id="puntaFlujo"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M0,0 L10,5 L0,10 z" fill="#a78bfa" />
            </marker>
            <marker
              id="puntaLog"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M0,0 L10,5 L0,10 z" fill="#38bdf8" />
            </marker>
            <marker
              id="puntaInt"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M0,0 L10,5 L0,10 z" fill="#e7eefc" />
            </marker>
          </defs>
          {CONEXIONES.map((c) => {
            const log = c.tipo === 'log';
            const int = c.tipo === 'int';
            const activo = anim.has(c.from) || (c.alt !== undefined && anim.has(c.alt));
            const marker = log ? 'puntaLog' : int ? 'puntaInt' : 'puntaFlujo';
            const cls = `flujoLinea${log ? ' log' : int ? ' int' : ''}${activo ? ' on' : ''}`;
            const dot = log ? 'flujoLinelogdot' : int ? 'flujoLineintdot' : 'flujoLinedot';
            const r = log ? 2.6 : int ? 2.4 : 3.2;
            return (
              <g key={c.id}>
                <path
                  id={c.id}
                  className={cls}
                  d={rutaOrto(c.p)}
                  markerEnd={`url(#${marker})`}
                  markerStart={c.both ? `url(#${marker})` : undefined}
                />
                {activo && (
                  <>
                    {/* ida: origen → destino */}
                    <circle className={dot} r={r}>
                      <animateMotion dur="2.4s" repeatCount="indefinite">
                        <mpath href={`#${c.id}`} />
                      </animateMotion>
                    </circle>
                    <circle className={dot} r={r}>
                      <animateMotion dur="2.4s" begin="-1.2s" repeatCount="indefinite">
                        <mpath href={`#${c.id}`} />
                      </animateMotion>
                    </circle>
                    {c.both && (
                      <>
                        {/* vuelta: destino → origen */}
                        <circle className={dot} r={r}>
                          <animateMotion dur="2.4s" begin="-0.65s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                            <mpath href={`#${c.id}`} />
                          </animateMotion>
                        </circle>
                        <circle className={dot} r={r}>
                          <animateMotion dur="2.4s" begin="-1.95s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                            <mpath href={`#${c.id}`} />
                          </animateMotion>
                        </circle>
                      </>
                    )}
                  </>
                )}
              </g>
            );
          })}
        </svg>
        {CAJAS.map((c) => {
          const fuente = FUENTES.has(c.id);
          const activo = anim.has(c.id);
          return (
            <div
              key={c.id}
              className={`dcaja${c.actor ? ' actor' : ''}${fuente ? ' fuente' : ''}${selId === c.id ? ' sel' : ''}${activo ? ' on' : ''}`}
              style={{ left: c.x, top: c.y, ...(c.w ? { width: c.w } : {}) }}
              onClick={!c.actor || fuente ? () => alternar(c.id) : undefined}
            >
              {c.tech ? (
                <span className="ico tec"><img src={ICONOS_TEC[c.tech]} alt={c.tech} /></span>
              ) : (
                <span className="ico">{c.ico}</span>
              )}
              <b>{c.label}</b>
            </div>
          );
        })}
      </div>
      {pop}
    </>
  );
}

/** Detalle del acto 1 */
export function DetalleArquitectura() {
  return (
    <>
      <p style={{ margin: '0 0 10px' }}>
        Correspondencia entre contenedor, imagen, subdirectorio de certificado y fuente de la
        descripción. Son 15 contenedores: 10 privados y 5 públicos.
      </p>
      <TablaDet
        head={['#', 'Contenedor', 'Imagen .zip', 'Subdirectorio', 'Servidor', 'Descripción']}
        rows={TABLA_CONTENEDORES.map((r) => [...r])}
      />
    </>
  );
}
