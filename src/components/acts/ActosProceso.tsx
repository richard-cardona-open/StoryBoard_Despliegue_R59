import { useState } from 'react';
import { rvStyle } from '../ui';
import { useHosts } from '../HostsContext';
import type { DatoEjemploK } from '../HostsContext';
import { ENV_PRIV, ENV_PUB, clasificar } from '../../data/env';
import type { CtxEnv } from '../../data/env';
import type { SubArg } from '../../data/tipos';

/** Acto 4 · Carga de imágenes al Docker */
export function Acto4Carga() {
  const lineas: Array<[string, string]> = [
    ['$ unzip openintl_application.zip', 'cmd'],
    ['Archive: openintl_application.zip', 'mut'],
    ['→ openintl_application.tar', ''],
    ['$ docker load -i openintl_application.tar', 'cmd'],
    ['Loaded image: openintl/application:us-XXXX', 'ok'],
    ['', ''],
    ['$ docker images', 'cmd'],
    ['REPOSITORY               TAG       SIZE', 'mut'],
    ['openintl/application    us-XXXX   1.4GB', ''],
    ['openintl/cache          us-XXXX   182MB', ''],
  ];
  return (
    <pre>
      {lineas.map((l, i) => (
        <div key={i} className={`${l[1]} rv`.trim()} style={rvStyle(i, 110)}>
          {l[0] || '\u00A0'}
        </div>
      ))}
    </pre>
  );
}

/** Nodo del árbol de directorios del acto 5 */
interface NodoArbol {
  nombre: string;
  dirs?: NodoArbol[];
  archivos?: string[];
}

interface DatosEjemplo {
  instancia: string;
  proyecto: string;
  esquema: string;
  dominio: string;
  ipBd: string;
  puertoBd: string;
}

/** Construye el árbol de directorios a partir de los datos ejemplo */
function construirArbol(datos: DatosEjemplo, tipo: 'priv' | 'pub'): NodoArbol {
  const instancia = datos.instancia.trim() || 'INSTANCIA';
  const proyecto = datos.proyecto.trim() || 'PROYECTO';
  const esquema = datos.esquema.trim() || 'ESQUEMA';
  const dom = datos.dominio.trim().replace(/\./g, '_') || 'dominio_com';
  const wildcardCrt = `wildcard_${dom}.crt`;
  const wildcardKey = `wildcard_${dom}.key`;
  const caCrt = `CA_${dom}.crt`;

  const servicios =
    tipo === 'priv'
      ? ['01_Cache', '02_QueuesApp', '03_Application', '04_SearchEngine',
         '05_LogsCollectorPriv', '06_QueuesInt', '07_DashboardCache', '08_DashboardDB', '09_Dashboard']
      : ['10_Portal', '11_OrdersMgt', '12_Integration', '13_Chat',
         '14_Notifications', '15_LogsCollectorPub'];
  const conCA = tipo === 'priv' ? '05_LogsCollectorPriv' : '15_LogsCollectorPub';
  const compose = tipo === 'priv' ? 'composePRIVATE' : 'composePUBLIC';
  const composeYml = tipo === 'priv' ? 'composePrivateVM.yml' : 'composePublicVM.yml';

  return {
    nombre: '/app',
    dirs: [
      { nombre: 'open', dirs: [
        { nombre: 'kepler-deploy', dirs: [
          { nombre: `smartflex-${instancia}`, dirs: [
            { nombre: 'certs', dirs: [
              { nombre: instancia, dirs: [
                { nombre: proyecto, dirs: [
                  { nombre: esquema, dirs: [
                    { nombre: '00_CA', archivos: [caCrt] },
                    ...servicios.map((s) => ({
                      nombre: s,
                      archivos:
                        s === conCA
                          ? [caCrt, wildcardCrt, wildcardKey]
                          : [wildcardCrt, wildcardKey],
                    })),
                  ] },
                ] },
              ] },
            ] },
          ] },
          { nombre: compose, archivos: [composeYml, '.env'] },
          { nombre: 'db_exporter' },
          { nombre: 'logs' },
          { nombre: 'tarfiles' },
        ] },
      ] },
    ],
  };
}

function FilaArbol({
  nodo,
  ruta,
  nivel,
  abiertos,
  toggle,
}: {
  nodo: NodoArbol;
  ruta: string;
  nivel: number;
  abiertos: Set<string>;
  toggle: (ruta: string) => void;
}) {
  const desplegable = !!nodo.archivos?.length;
  const abierto = desplegable && abiertos.has(ruta);
  return (
    <>
      <div
        className={`arbolrow${desplegable ? ' clickable' : ''}`}
        style={{ paddingLeft: `${nivel * 14}px` }}
        onClick={desplegable ? () => toggle(ruta) : undefined}
      >
        <span className="caret">{nodo.dirs?.length ? '▾' : desplegable ? (abierto ? '▾' : '▸') : '·'}</span>
        <span className="dname">{nodo.nombre}/</span>
      </div>
      {nodo.dirs?.map((d) => (
        <FilaArbol
          key={`${ruta}/${d.nombre}`}
          nodo={d}
          ruta={`${ruta}/${d.nombre}`}
          nivel={nivel + 1}
          abiertos={abiertos}
          toggle={toggle}
        />
      ))}
      {abierto &&
        nodo.archivos?.map((a) => (
          <div key={a} className="arbolrow archivo" style={{ paddingLeft: `${(nivel + 1) * 14}px` }}>
            <span className="caret">·</span>
            <span className="fname">{a}</span>
          </div>
        ))}
    </>
  );
}

function ArbolInteractive({ raiz }: { raiz: NodoArbol }) {
  const [abiertos, setAbiertos] = useState<Set<string>>(new Set());
  const toggle = (ruta: string) =>
    setAbiertos((prev) => {
      const next = new Set(prev);
      if (next.has(ruta)) next.delete(ruta);
      else next.add(ruta);
      return next;
    });
  return (
    <div className="arbol">
      <FilaArbol nodo={raiz} ruta={raiz.nombre} nivel={0} abiertos={abiertos} toggle={toggle} />
    </div>
  );
}

/** Acto 5 · Archivos y certificados SSL/TLS */
export function Acto5Archivos() {
  const { instancia, proyecto, esquema, dominio, ipBd, puertoBd, actualizarDato } = useHosts();

  const datos: DatosEjemplo = { instancia, proyecto, esquema, dominio, ipBd, puertoBd };
  const dom = dominio.trim().replace(/\./g, '_') || 'dominio_com';
  const wildcardCrt = `wildcard_${dom}.crt`;
  const wildcardKey = `wildcard_${dom}.key`;
  const caCrt = `CA_${dom}.crt`;
  const conCA = '05_LogsCollectorPriv';

  const campos: Array<{ k: DatoEjemploK; titulo: string; valor: string }> = [
    { k: 'instancia', titulo: 'INSTANCIA BD', valor: instancia },
    { k: 'proyecto', titulo: 'PROYECTO', valor: proyecto },
    { k: 'esquema', titulo: 'ESQUEMA', valor: esquema },
    { k: 'dominio', titulo: 'Dominio raíz', valor: dominio },
    { k: 'ipBd', titulo: 'IP BD', valor: ipBd },
    { k: 'puertoBd', titulo: 'PUERTO BD', valor: puertoBd },
  ];

  return (
    <>
      <div className="rulebox">
        <b>Datos ejemplo</b>
        <div className="chips" style={{ marginTop: 8 }}>
          {campos.map((d) => (
            <label key={d.k} className="chip dato">
              <small>{d.titulo}</small>
              <input value={d.valor} onChange={(e) => actualizarDato(d.k, e.target.value)} spellCheck={false} />
            </label>
          ))}
        </div>
        <p>
          Con estos datos se arma la estructura de directorios en el servidor privado y en el
          público. El certificado <code>{wildcardCrt}</code> cubre <code>*.{dominio}</code> — un
          nivel de subdominio —, por lo que cubre los FQDN interno y externo. La CA{' '}
          <code>{caCrt}</code> solo se ubica en <code>00_CA</code> y <code>{conCA}</code>.
        </p>
      </div>

      <div className="trees">
        <div className="tbox rv" style={rvStyle(0, 150)}>
          <h4>Servidor privado</h4>
          <ArbolInteractive raiz={construirArbol(datos, 'priv')} />
        </div>
        <div className="tbox rv" style={rvStyle(1, 150)}>
          <h4>Servidor público</h4>
          <ArbolInteractive raiz={construirArbol(datos, 'pub')} />
        </div>
      </div>

      <p className="mut" style={{ fontSize: '10.5px', marginTop: 12, lineHeight: 1.6 }}>
        Toca un directorio con <b>▸</b> para desplegar los archivos que contiene. El par{' '}
        <b>{wildcardCrt} / {wildcardKey}</b> se replica en cada servicio; la <b>{caCrt}</b> solo
        en 00_CA y {conCA}.
      </p>
    </>
  );
}

/** Archivos .env del acto 6: id de subpaso, título, ruta, secciones y nombre al descargar */
const ARCHIVOS_ENV = [
  { id: 'priv', corto: '.envPrivate', t: '.envPrivate → .env', path: 'servidor privado · misma ruta del compose', secciones: ENV_PRIV, file: 'envPrivate.env' },
  { id: 'pub', corto: '.envPublic', t: '.envPublic → .env', path: 'servidor público · misma ruta del compose', secciones: ENV_PUB, file: 'envPublic.env' },
];

/** búsqueda del acto 6 que sobrevive al remontado del canvas al alternar archivo */
let qGuardada = '';

/** Contexto de inyección compartido por la vista y el botón de descarga del acto 6 */
function useCtxEnv(): CtxEnv {
  const {
    fqdnPriv, fqdnPub, aliasExt, ipPriv, ipPub, instancia, proyecto, esquema, dominio,
    ipBd, puertoBd, sftpHost, sftpUser, sftpPwd, sftpBaseDir, ambiente, subred,
  } = useHosts();
  return {
    fqdnPriv, fqdnPub, aliasExt, ipPriv, ipPub,
    instancia, proyecto, esquema, dominio, ipBd, puertoBd,
    sftpHost, sftpUser, sftpPwd, sftpBaseDir, ambiente, subred,
  };
}

/** Acto 6 · Configuración de variables .env (con inyección de actos 2 y 5) */
export function Acto6Env({ sel, onSel }: { sel?: SubArg; onSel?: (a?: SubArg) => void }) {
  const { ambiente, setAmbiente } = useHosts();
  const ctx = useCtxEnv();
  // qGuardada conserva la búsqueda al remontar (el canvas cambia de key al alternar archivo)
  const [q, setQ] = useState(qGuardada);

  // Un solo archivo visible a la vez: .envPrivate por defecto, .envPublic con el 2º subpaso
  const b = ARCHIVOS_ENV.find((a) => a.id === sel) ?? ARCHIVOS_ENV[0];
  const qn = q.trim().toLowerCase();

  /** variables del archivo que coinciden con la búsqueda n (por nombre o valor); sin query = todas */
  const coincidencias = (a: (typeof ARCHIVOS_ENV)[number], n: string) => {
    const todas = a.secciones.flatMap((s) => s.vars);
    if (n === '') return todas;
    return todas.filter((v) => {
      const r = clasificar(v.v, ctx);
      return v.n.toLowerCase().includes(n) || (r.txt || '').toLowerCase().includes(n);
    });
  };
  const coPriv = coincidencias(ARCHIVOS_ENV[0], qn).length;
  const coPub = coincidencias(ARCHIVOS_ENV[1], qn).length;
  const coVis = b.id === 'priv' ? coPriv : coPub;

  /** al buscar, salta automáticamente al archivo con coincidencias si el visible no tiene */
  const buscar = (txt: string) => {
    setQ(txt);
    qGuardada = txt;
    const n = txt.trim().toLowerCase();
    if (n === '') return;
    if (coincidencias(b, n).length === 0 && onSel) {
      if (b.id === 'priv' && coincidencias(ARCHIVOS_ENV[1], n).length > 0) onSel('pub');
      else if (b.id === 'pub' && coincidencias(ARCHIVOS_ENV[0], n).length > 0) onSel('priv');
    }
  };

  return (
    <>
      <div className="envsel">
        <span className="envlab">Ambiente</span>
        {['A1', 'A2', 'A3', 'A4', 'A5'].map((a, i) => (
          <button key={a} type="button" className={`envbtn${ambiente === i ? ' on' : ''}`}
            onClick={() => setAmbiente(i)}>
            {a}
          </button>
        ))}
      </div>

      <div className="envsearch">
        <span className="lupa">🔍</span>
        <input
          type="search"
          placeholder={`Buscar variable o valor en ambos .env… (${coPriv} en privado · ${coPub} en público)`}
          value={q}
          onChange={(e) => buscar(e.target.value)}
        />
        {q !== '' && (
          <button type="button" className="limpiar" onClick={() => setQ('')}>✕</button>
        )}
      </div>

      <div className="leyenda">
        {qn === '' ? (
          <>
            <i><span className="dot iny" /> inyectado desde actos 2 y 5</i>
            <i><span className="dot def" /> valor por defecto (no productivo)</i>
            <i><span className="dot ph" /> placeholder · se llena con la lógica del ambiente</i>
          </>
        ) : (
          <i>{coVis} coincidencia{coVis === 1 ? '' : 's'} en {b.corto}{q !== '' && coPriv + coPub === 0 ? ' · sin resultados en ningún archivo' : ''}</i>
        )}
      </div>

      <div className="envs">
        <div className="envbox rv" key={b.t} style={rvStyle(0, 140)}>
          <h4>{b.t}</h4>
          <div className="path">{b.path}</div>
          <div className="envfile">
            {b.secciones.map((sec) => {
              const vars = coincidencias(b, qn).filter((v) => sec.vars.includes(v));
              if (vars.length === 0) return null;
              return (
                <div key={b.t + sec.t}>
                  <div className="envsec"># {sec.t}</div>
                  {vars.map((v) => {
                    const r = clasificar(v.v, ctx);
                    return (
                      <div key={v.n} className="envline">
                        <span className="n">{v.n}=</span>
                        <span className={`v ${r.cls}`}>{r.cls === 'ph' ? `{${v.n}}` : r.txt || '\u00A0'}</span>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <p className="mut" style={{ fontSize: '10.5px', marginTop: 12, lineHeight: 1.6 }}>
        Los FQDN editados en el acto 2 llenan <code>PRIVATE_HOST</code>/<code>PUBLIC_HOST</code> y
        las URLs; los puertos y subredes del estándar llenan las variables <code>*_PORT</code> y{' '}
        <code>*_SUBNET</code> del ambiente elegido; los datos del acto 3 llenan{' '}
        <code>SSL_DIR</code>, <code>CA_CERT</code> y los pares <code>*_CERT/*_KEY</code>.
      </p>
    </>
  );
}

/** Botón del acto 6: descarga el .env mostrado con los valores visualizados en ese instante */
export function BotonDescargarEnv({ sel }: { sel?: SubArg }) {
  const ctx = useCtxEnv();
  const b = ARCHIVOS_ENV.find((a) => a.id === sel) ?? ARCHIVOS_ENV[0];

  const descargar = () => {
    // Mismo contenido que se renderiza en el envfile (placeholders {VAR} incluidos)
    const texto = b.secciones
      .map((sec) => [
        `# ${sec.t}`,
        ...sec.vars.map((v) => {
          const r = clasificar(v.v, ctx);
          return `${v.n}=${r.cls === 'ph' ? `{${v.n}}` : r.txt}`;
        }),
        '',
      ])
      .flat()
      .join('\n');
    const url = URL.createObjectURL(new Blob([texto], { type: 'text/plain;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = b.file;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <button type="button" className="ss rv" onClick={descargar}
      title={`Descarga ${b.file} con los valores mostrados en este momento`}>
      <b>⬇</b>
      Descargar {b.corto}
    </button>
  );
}

/** Acto 7 · Subir servicios (docker compose up) */
export function Acto7Compose() {
  const lineas: Array<[string, string]> = [
    ['$ docker compose ls', 'cmd'],
    ['NAME        STATUS        CONFIG FILES', 'mut'],
    ['', ''],
    ['$ docker compose -p desarrollo_sf01_smartflex_priv -f composePrivateVM.yml up -d', 'cmd'],
    ['✔ Servidor privado arriba', 'ok'],
    ['', ''],
    ['$ docker compose -p desarrollo_sf01_smartflex_pub -f composePublicVM.yml up -d', 'cmd'],
    ['✔ Servidor público arriba', 'ok'],
  ];
  return (
    <pre>
      {lineas.map((l, i) => (
        <div key={i} className={`${l[1]} rv`.trim()} style={rvStyle(i, 140)}>
          {l[0] || '\u00A0'}
        </div>
      ))}
    </pre>
  );
}

/** Acto 8 · Validación de arranque (docker ps) */
export function Acto8Ps({ sel }: { sel?: number | string }) {
  const hi = typeof sel === 'number' ? sel : -1;
  const sets: Array<[string, string[]]> = [
    ['Servidor privado · prefijo sin priv',
      ['cache', 'queuesapp', 'application', 'searchengine', 'logscollectorpriv',
        'queuesint', 'dashboardcache', 'dashboarddb', 'dashboard']],
    ['Servidor público · prefijo sin pub',
      ['portal', 'ordersmanagement', 'integration', 'chat', 'notifications', 'logscollectorpub']],
  ];
  return (
    <>
      <div className="psgrid">
        {sets.map(([titulo, nombres], si) => (
          <div className={`psbox rv${hi === si ? ' hi' : ''}`} key={titulo} style={rvStyle(si, 150)}>
            <h4>{titulo}</h4>
            <div className="psrow">
              <span className="n">Names</span><span className="s">Status</span>
            </div>
            {nombres.map((n, i) => (
              <div key={n} className="psrow rv" style={rvStyle(si * 3 + i, 70)}>
                <span className="n">prefijo - {n}</span>
                <span className="s">up (healthy)</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <p className="mut" style={{ fontSize: '10.5px', marginTop: 11, fontFamily: 'ui-monospace,Consolas,monospace' }}>
        {'docker ps --format "table {{.Names}} {{.Status}}"'}
      </p>
    </>
  );
}
