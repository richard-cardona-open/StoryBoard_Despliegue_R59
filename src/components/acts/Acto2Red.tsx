import { useState } from 'react';
import type { ComponentType } from 'react';
import {
  PORTS,
  calcularSubredes,
  esRangoValido,
} from '../../data/red';
import type { FilaPuerto, FilaSubred, Host, HostCont, SubArg } from '../../data/tipos';
import { Pop, rvStyle, TablaDet } from '../ui';
import type { PopItem } from '../ui';
import { useHosts } from '../HostsContext';
import type { DatoEjemploK } from '../HostsContext';

/* ---------- FQDN y alias ---------- */

function PopUrl({ host, ct, onClose }: { host: Host; ct: HostCont; onClose: () => void }) {
  const items: PopItem[] = [
    { k: 'URL de acceso', v: `https://${host.fqdn}:${ct.p}` },
    { k: 'Host', v: host.t },
    { k: 'IP del host', v: host.ip },
    { k: 'Puerto', v: String(ct.p) },
  ];
  return (
    <Pop
      title={ct.n}
      desc="Los contenedores se llaman entre sí usando el alias del host más el puerto del contenedor destino, nunca por IP ni por el nombre interno de Docker."
      items={items}
      onClose={onClose}
    />
  );
}

function VistaFqdn() {
  const [sel, setSel] = useState<string | null>(null);
  const { hosts, actualizarNombre, actualizarIp } = useHosts();

  return (
    <>
      <div className="hosts">
        {hosts.map((h, hi) => (
          <div className={`hostcard ${h.k} rv`} key={h.k} style={rvStyle(hi, 120)}>
            <div className="hosthead">
              <b>{h.t}</b>
              <label className="iphead">
                <small>IP host</small>
                <input
                  value={h.ip}
                  onChange={(e) => actualizarIp(h.k, e.target.value)}
                  title="Editable · llena PRIVATE_HOST/PUBLIC_HOST del .env"
                  aria-label={`IP host ${h.t}`}
                  spellCheck={false}
                />
              </label>
            </div>
            <div className="hostrows">
              {h.nombres.map(([etiqueta, valor], fila) => (
                <div className="hrow" key={etiqueta}>
                  <small>{etiqueta}</small>
                  <input
                    value={valor}
                    onChange={(e) => actualizarNombre(h.k, fila, e.target.value)}
                    title="Editable · se refleja en las URLs de los contenedores"
                    aria-label={etiqueta}
                  />
                </div>
              ))}
            </div>
            <div className="chips">
              {h.conts.map((ct, i) => (
                <button
                  key={ct.n}
                  type="button"
                  className={`chip rv${sel === `${h.k}/${ct.n}` ? ' sel' : ''}`}
                  style={rvStyle(i, 60)}
                  onClick={() => setSel(sel === `${h.k}/${ct.n}` ? null : `${h.k}/${ct.n}`)}
                >
                  {ct.n}
                </button>
              ))}
            </div>
            {h.conts
              .filter((ct) => sel === `${h.k}/${ct.n}`)
              .map((ct) => (
                <PopUrl key={ct.n} host={h} ct={ct} onClose={() => setSel(null)} />
              ))}
          </div>
        ))}
      </div>

      <div className="rulebox">
        <b>Regla de diseño</b>
        <p>
          El <b>nombre</b> identifica al host y el <b>puerto</b> identifica al contenedor. Todos los
          contenedores de un host comparten el mismo FQDN y se distinguen por el puerto publicado.
          Eso deja solo <b>dos registros DNS</b> —uno por host, apuntando a IPs estables— y un solo
          certificado sirve para todos los contenedores sin importar dónde estén.
        </p>
      </div>
    </>
  );
}

/* ---------- Selector de ambiente compartido ---------- */

function SelectorAmbiente({
  valor,
  onChange,
}: {
  valor: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="envsel">
      <span className="envlab">Ambiente</span>
      {[0, 1, 2, 3, 4].map((i) => (
        <button
          key={i}
          type="button"
          className={`envbtn${valor === i ? ' on' : ''}`}
          onClick={() => onChange(i)}
        >
          {i + 1}
        </button>
      ))}
      <button
        type="button"
        className={`envbtn${valor === -1 ? ' on' : ''}`}
        onClick={() => onChange(-1)}
      >
        Todos
      </button>
    </div>
  );
}

/* ---------- Puertos ---------- */

function PopPuerto({ r, onClose }: { r: FilaPuerto; onClose: () => void }) {
  const items: PopItem[] = r[3].map((v, i) => ({ k: `Ambiente ${i + 1}`, v: String(v) }));
  return (
    <Pop
      title={r[2]}
      desc={`Variable de configuración del servicio ${r[1]} en el servidor ${r[0] === 'priv' ? 'privado' : 'público'}. El valor cambia por ambiente y se declara en el archivo .env correspondiente.`}
      items={items}
      tag={{ cls: 'usr', txt: 'estándar de puertos definido por ti' }}
      onClose={onClose}
    />
  );
}

function VistaPuertos() {
  const [env, setEnv] = useState(0);
  const [selRow, setSelRow] = useState<number | null>(null);

  return (
    <>
      <SelectorAmbiente valor={env} onChange={setEnv} />
      <div className="portsum">
        <span><b>41</b> variables de puerto</span>
        <span><b>31</b> servidor privado</span>
        <span><b>10</b> servidor público</span>
        <span>patrón <b>113 → 114 → 115 → 116 → 133</b></span>
      </div>
      <div className="ptwrap">
        <table className="pt">
          <thead>
            <tr>
              <th>Servidor</th>
              <th>Servicio</th>
              <th>Variable .env</th>
              {[0, 1, 2, 3, 4].map((i) => (
                <th key={i} className={env === i ? 'hl' : undefined}>A{i + 1}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PORTS.map((r, ri) => (
              <tr
                key={r[2] + ri}
                className={`prow${selRow === ri ? ' sel' : ''}`}
                onClick={() => setSelRow(ri)}
              >
                <td className={`sv ${r[0] === 'priv' ? 'p' : 'u'}`}>
                  {r[0] === 'priv' ? 'privado' : 'público'}
                </td>
                <td>{r[1]}</td>
                <td className="var">{r[2]}</td>
                {r[3].map((v, i) => (
                  <td key={i} className={`num${env === i ? ' hl' : ''}`}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selRow !== null && <PopPuerto r={PORTS[selRow]} onClose={() => setSelRow(null)} />}
    </>
  );
}

/* ---------- Subredes ---------- */

function PopSubred({ r, onClose }: { r: FilaSubred; onClose: () => void }) {
  const items: PopItem[] = r[3].map((v, i) => ({ k: `Ambiente ${i + 1}`, v }));
  return (
    <Pop
      title={r[2]}
      desc={`Subred Docker del contenedor del servicio ${r[1]} en el servidor ${r[0] === 'priv' ? 'privado' : 'público'}. Máscara /30: cuatro direcciones por subred, de las cuales Docker consume una para el gateway del bridge, dejando una útil para el contenedor.`}
      items={items}
      tag={{ cls: 'usr', txt: 'estándar de subredes definido por ti' }}
      onClose={onClose}
    />
  );
}

function VistaSubredes() {
  const [env, setEnv] = useState(0);
  const [selRow, setSelRow] = useState<number | null>(null);
  const { rangoBase, setRangoBase } = useHosts();

  const filas = calcularSubredes(rangoBase);
  const valida = esRangoValido(rangoBase);

  return (
    <>
      <SelectorAmbiente valor={env} onChange={setEnv} />
      <div className="rangobox">
        <small>Rango base</small>
        <input
          value={rangoBase}
          onChange={(e) => setRangoBase(e.target.value)}
          title="Rango base editable · las subredes /30 se recalculan de 4 en 4"
          aria-label="Rango base de subredes"
          spellCheck={false}
          style={valida ? undefined : { borderColor: '#e05a5a' }}
        />
        <span className={`mut${valida ? '' : ' err'}`}>
          {valida
            ? 'las subredes /30 avanzan de 4 en 4 desde la primera IP del rango'
            : 'formato inválido · se muestran los valores por defecto (ej. 10.10.240.0/23)'}
        </span>
      </div>
      <div className="portsum">
        <span><b>17</b> variables de subred</span>
        <span><b>11</b> servidor privado</span>
        <span><b>6</b> servidor público</span>
        <span>rango <b>{rangoBase}</b> · máscara <b>/30</b></span>
      </div>
      <div className="ptwrap">
        <table className="pt">
          <thead>
            <tr>
              <th>Servidor</th>
              <th>Servicio</th>
              <th>Variable .env</th>
              {[0, 1, 2, 3, 4].map((i) => (
                <th key={i} className={env === i ? 'hl' : undefined}>A{i + 1}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filas.map((r, ri) => (
              <tr
                key={r[2]}
                className={`prow${selRow === ri ? ' sel' : ''}`}
                onClick={() => setSelRow(ri)}
              >
                <td className={`sv ${r[0] === 'priv' ? 'p' : 'u'}`}>
                  {r[0] === 'priv' ? 'privado' : 'público'}
                </td>
                <td>{r[1]}</td>
                <td className="var">{r[2]}</td>
                {r[3].map((v, i) => (
                  <td key={i} className={`num${env === i ? ' hl' : ''}`}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selRow !== null && <PopSubred r={filas[selRow]} onClose={() => setSelRow(null)} />}
    </>
  );
}

/* ---------- Servidor de archivos ---------- */

function VistaArchivos() {
  const { sftpHost, sftpUser, sftpPwd, sftpBaseDir, actualizarDato } = useHosts();

  const campos: Array<{ k: DatoEjemploK; titulo: string; valor: string; ph: string; pwd?: boolean }> = [
    { k: 'sftpHost', titulo: 'Servidor SFTP', valor: sftpHost, ph: 'sftp.miempresa.com' },
    { k: 'sftpUser', titulo: 'Usuario', valor: sftpUser, ph: 'usuario' },
    { k: 'sftpPwd', titulo: 'Contraseña', valor: sftpPwd, ph: '••••••••', pwd: true },
    { k: 'sftpBaseDir', titulo: 'Directorio base', valor: sftpBaseDir, ph: '/srv/deploy' },
  ];

  const vars: Array<[string, string, string]> = [
    ['PTFSREVRESAP', sftpPwd || '{PTFSREVRESAP}', 'Secret con la contraseña SFTP · se inyecta desde el campo Contraseña'],
    ['APP_FILES_CNSMR', '4', 'Consumidores de la compuerta de archivos · default'],
    ['APP_FILES_SFTP_HOST', sftpHost || '{APP_FILES_SFTP_HOST}', 'Servidor SFTP del perfil DEFAULT'],
    ['APP_FILES_SFTP_PORT', '22', 'Puerto SFTP · default'],
    ['APP_FILES_SFTP_USER', sftpUser || '{APP_FILES_SFTP_USER}', 'Usuario del perfil DEFAULT'],
    ['APP_FILES_SFTP_BASE_DIR', sftpBaseDir || '{APP_FILES_SFTP_BASE_DIR}', 'Directorio base del perfil DEFAULT'],
    ['APP_FILES_SFTP_PROFILE1..4', '(vacío)', 'Perfiles adicionales de almacenamiento · default vacío'],
  ];

  return (
    <>
      <div className="rulebox">
        <b>Servidor de archivos</b>
        <p>
          Es un servidor <b>SFTP</b> —la caja <i>Files Managem</i> del diagrama del acto 1— que
          cumple dos funciones: aloja el <b>paquete de despliegue</b> que se descarga en el acto 3
          (16 imágenes <code>.zip</code>, los dos <code>compose*.yml</code> y los dos{' '}
          <code>.env</code>) y recibe los archivos que intercambia la plataforma a través de la{' '}
          <b>compuerta de archivos</b> del contenedor Application (<code>filegateway.properties</code>).
        </p>
        <div className="chips" style={{ marginTop: 8 }}>
          {campos.map((d) => (
            <label key={d.k} className="chip dato">
              <small>{d.titulo}</small>
              <input
                type={d.pwd ? 'password' : 'text'}
                value={d.valor}
                placeholder={d.ph}
                onChange={(e) => actualizarDato(d.k, e.target.value)}
                spellCheck={false}
              />
            </label>
          ))}
        </div>
      </div>
      <TablaDet head={['Variable .env', 'Valor', 'Descripción']} rows={vars} />
      <p className="mut" style={{ fontSize: '10.5px', marginTop: 12, lineHeight: 1.6 }}>
        Lo que escribas aquí se inyecta en las variables <code>APP_FILES_SFTP_*</code> del{' '}
        <code>.envPrivate</code> del acto 6.
      </p>
    </>
  );
}

/* ---------- Componente del acto 2 ---------- */

const VISTAS: Record<string, ComponentType> = {
  fqdn: VistaFqdn,
  subnets: VistaSubredes,
  ports: VistaPuertos,
  files: VistaArchivos,
};

/** Acto 2 · Requisitos de comunicación y servidor de archivos */
export function Acto2Red({ sel }: { sel?: SubArg }) {
  const clave = typeof sel === 'string' ? sel : 'fqdn';
  const Vista = VISTAS[clave] ?? VistaFqdn;
  return <Vista />;
}

/* ---------- Detalles del acto 2 ---------- */

export function DetalleFqdn() {
  const rows = [
    ['PRIVATE_HOST', 'IP o nombre del servidor privado', 'IG_21 §6.1'],
    ['PUBLIC_HOST', 'IP o nombre del servidor público', 'IG_21 §6.1'],
    ['PRIVATE_IP', 'IP del servidor privado', 'IG_21 §6.1'],
    ['PRIVATE_URL_REVERSE_PROXY', 'Dirección del reverse proxy del servidor privado', 'IG_21 §6.1'],
    ['PUBLIC_URL_REVERSE_PROXY', 'Dirección del reverse proxy del servidor público', 'IG_21 §6.1'],
    ['SSL_DIR', 'Directorio del servidor donde se almacenan los certificados SSL', 'IG_21 §5.2'],
    ['PROJECT_NAME', 'Identificador de cualquier índole, por ejemplo el tipo de ambiente', 'IG_21 §6.1'],
  ];
  return (
    <>
      <p style={{ margin: '0 0 10px' }}>
        El manual define los hosts admitiendo <b>IP o nombre</b>, y separa la dirección del reverse
        proxy de cada servidor. El directorio base de certificados definido por el operador se
        declara en <code>SSL_DIR</code> [2].
      </p>
      <TablaDet head={['Variable', 'Definición', 'Origen']} rows={rows} />
      <p style={{ margin: '12px 0 6px' }}><b>Conceptos de DNS y alias</b></p>
      <ul style={{ margin: 0, paddingLeft: 18 }}>
        <li>
          <b>Alias:</b> otro nombre que apunta al mismo destino.{' '}
          <code>servidorprivate.miempresa.com</code> y <code>srv-privado.miempresa.com</code>{' '}
          pueden resolver a la misma IP: dos nombres para un solo equipo.
        </li>
        <li>
          <b>Dónde se define:</b> en el DNS como registro CNAME, o en la red de Docker como{' '}
          <i>network alias</i>, que solo funciona dentro de esa red.
        </li>
        <li>
          <b>Por qué hace falta DNS:</b> para que un nombre sirva, alguien tiene que traducirlo a
          una IP. El DNS es la guía telefónica, no un archivo de configuración.
        </li>
      </ul>

      <p style={{ margin: '16px 0 6px' }}><b>TLS: el handshake ocurre antes de enviar un solo byte de datos</b></p>
      <p style={{ margin: '0 0 10px' }}>
        El servidor envía su certificado y la cadena; el cliente valida y luego el servidor
        demuestra poseer la clave privada.
      </p>
      <p style={{ margin: '0 0 6px' }}><b>Las tres validaciones del cliente:</b></p>
      <ul style={{ margin: '0 0 12px', paddingLeft: 18 }}>
        <li>Que la cadena de certificados llegue a una CA en la que el cliente confíe.</li>
        <li>Que el nombre usado en la URL esté cubierto por el campo SAN del certificado.</li>
        <li>Que el certificado esté vigente.</li>
      </ul>
      <p style={{ margin: '0 0 6px' }}><b>Implicación práctica:</b> si un contenedor llama a otro
        por IP en lugar de por el FQDN cubierto por el wildcard, la validación del SAN falla aunque
        el certificado sea válido. Por eso la regla de usar siempre el alias del host más el
        puerto.</p>
      <p style={{ margin: '12px 0 0' }}>
        El documento de arquitectura indica que la comunicación segura entre componentes y con
        sistemas externos se establece mediante <b>TLS 1.2</b>, pero no describe el handshake ni el
        modelo de certificados.
      </p>
    </>
  );
}

export function DetalleSubredes() {
  return (
    <>
      <p style={{ margin: '0 0 10px' }}>
        El rango <code>10.10.240.0/23</code> cubre <b>512 direcciones</b> (10.10.240.0 a
        10.10.241.255). El estándar asigna <b>85 subredes /30</b>, es decir <b>340 direcciones</b>,
        quedando <b>172 libres</b>.
      </p>
      <p style={{ margin: '0 0 6px' }}><b>Patrón de asignación:</b></p>
      <ul style={{ margin: '0 0 12px', paddingLeft: 18 }}>
        <li>
          <b>10.10.240.x</b> — los doce servicios base ocupan bloques de <b>48 direcciones por
          ambiente</b> (12 subredes /30 × 4), con desplazamiento constante de +48: A1 arranca en{' '}
          <code>.0</code>, A2 en <code>.48</code>, A3 en <code>.96</code>, A4 en <code>.144</code>{' '}
          y A5 en <code>.192</code>.
        </li>
        <li>
          <b>10.10.241.x</b> — los tres servicios de tableros usan bloques de <b>12 direcciones por
          ambiente</b> con desplazamiento +12.
        </li>
      </ul>
      <p style={{ margin: '12px 0 6px' }}><b>Notas:</b></p>
      <ul style={{ margin: 0, paddingLeft: 18 }}>
        <li>
          <code>DASHBOARD_CACHE_SENTINEL_SUBNET</code> en A1 = <code>10.10.241.184/30</code>, valor
          confirmado.
        </li>
        <li>
          <b>Alcance HA:</b> <code>DASHBOARD_CACHE_SENTINEL_SUBNET</code> y{' '}
          <code>DASHBOARD_DB_MANAGER_SUBNET</code> corresponden a componentes de alta disponibilidad,
          excluidos de la capacitación pero presentes en el estándar.
        </li>
      </ul>
    </>
  );
}

export function DetallePuertos() {
  const dup = [
    ['Cache', 'CACHE_PORT / CACHE_MASTER_PORT', '11318'],
    ['Dashboard cache', 'DASHBOARD_CACHE_PORT / DASHBOARD_CACHE_MASTER_PORT', '11342'],
    ['Dashboard DB', 'DASHBOARD_DB_PORT / DASHBOARD_DB_MASTER_PORT', '11341'],
  ];
  return (
    <>
      <p style={{ margin: '0 0 10px' }}>
        El estándar se define <b>antes</b> de configurar el <code>.env</code>: cada ambiente recibe
        un bloque de puertos propio para que varios despliegues puedan coexistir en la misma
        infraestructura sin colisiones.
      </p>
      <p style={{ margin: '0 0 6px' }}>
        <b>Patrón de asignación:</b> los ambientes 1 a 4 son consecutivos (prefijo 113, 114, 115,
        116); el ambiente 5 usa el prefijo 133.
      </p>
      <p style={{ margin: '12px 0 6px' }}><b>Pares que comparten puerto</b> (el maestro reutiliza el puerto del principal):</p>
      <TablaDet head={['Servicio', 'Variables', 'Puerto A1']} rows={dup} />
      <p style={{ margin: '12px 0 6px' }}><b>Observaciones:</b></p>
      <ul style={{ margin: 0, paddingLeft: 18 }}>
        <li>
          Las variables <code>*_SENTINEL_*</code>, <code>*_MASTER_PORT</code> y{' '}
          <code>DASHBOARD_DB_MANAGER_*</code> pertenecen a componentes de alta disponibilidad,
          excluidos del alcance de la capacitación, pero forman parte del estándar.
        </li>
        <li>
          <code>DB_EXPORTER_PORT</code> no aparece en los fragmentos del apartado 6 disponibles.
        </li>
      </ul>
    </>
  );
}

export function DetalleServArchivos() {
  return (
    <>
      <p style={{ margin: '0 0 10px' }}>
        El servidor de archivos es un <b>SFTP externo</b> a los servidores de contenedores. Cumple
        dos funciones: es el <b>origen del paquete de despliegue</b> (imágenes <code>.zip</code>,{' '}
        <code>compose*.yml</code> y <code>.env</code> que se descargan en el acto 3) y es el{' '}
        <b>destino de la compuerta de archivos</b> (<code>filegateway.properties</code>) del
        contenedor Application.
      </p>
      <p style={{ margin: '0 0 6px' }}><b>Variables relacionadas en el .env:</b></p>
      <ul style={{ margin: 0, paddingLeft: 18 }}>
        <li>
          Perfil <b>DEFAULT</b>: <code>APP_FILES_SFTP_HOST</code>, <code>PORT</code> (22),{' '}
          <code>USER</code>, <code>PWD</code> (secret <code>PTFSREVRESAP</code>) y{' '}
          <code>BASE_DIR</code>.
        </li>
        <li>
          Perfiles <b>1 a 4</b>: almacenamientos adicionales, cada uno con{' '}
          <code>HOST/PORT/USER/PWD/BASE_DIR</code>; quedan vacíos en ambientes no productivos.
        </li>
        <li>
          <code>APP_FILES_CNSMR</code>: consumidores de la compuerta de archivos (default 4).
        </li>
      </ul>
    </>
  );
}
