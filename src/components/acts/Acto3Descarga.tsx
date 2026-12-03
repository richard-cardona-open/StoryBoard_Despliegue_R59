import { useState } from 'react';
import { FECHA, NAV, REPO } from '../../data/descarga';
import type { NavItem, RepoFile, SubArg } from '../../data/tipos';
import { rvStyle } from '../ui';

/* ---------- Autenticación: login + navegador de archivos ---------- */

function Login({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="dlwrap rv">
      <div className="dlbar">
        <span /><span /><span />
        <em>downloads.openintl.com/index.php</em>
      </div>
      <div className="dlhead">
        <div className="dllogo">Open</div>
        <div className="dlsub">Repositorio de descargas</div>
      </div>
      <div className="dllang">
        <span>Idioma:</span>
        <select className="dlsel" defaultValue="Español">
          <option>Español</option>
          <option>English</option>
        </select>
      </div>
      <div className="dlform">
        <div className="dlrow">
          <label>Usuario</label>
          <input className="dlinput" value="ftpcoopel" readOnly />
        </div>
        <div className="dlrow">
          <label>Contraseña</label>
          <input className="dlinput pw" type="password" value="xxxxxxxxxxxx" readOnly />
        </div>
        <button type="button" className="dlbtn" onClick={onEnter}>Iniciar</button>
        <div className="dlmsg">Credenciales entregadas por el administrador del repositorio.</div>
      </div>
    </div>
  );
}

function Browser() {
  const [current, setCurrent] = useState('root');
  const node = NAV[current] ?? NAV.root;

  return (
    <div className="dlwrap rv">
      <div className="dlbar">
        <span /><span /><span />
        <em>downloads.openintl.com/index.php</em>
      </div>
      <div className="dlhead">
        <div className="dllogo">Open</div>
      </div>
      <div className="dltools">
        <i className="ref" title="Refrescar">⟳</i>
        <i className="pow" title="Salir">⏻</i>
      </div>
      <div className="dlsearch">
        <input type="text" readOnly value={node.path} />
      </div>
      <div className="dlcrumb">
        Arbol de directorios: <b>{node.crumb}</b>
      </div>
      <table className="dltable">
        <thead>
          <tr>
            <th>Nombre</th><th>Tipo</th><th>Tamaño</th><th>Fecha</th>
          </tr>
        </thead>
        <tbody>
          {node.items.map((it, i) => (
            <FilaNav key={`${it.n}-${i}`} it={it} onGo={setCurrent} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FilaNav({ it, onGo }: { it: NavItem; onGo: (k: string) => void }) {
  const docCls = it.tipo === 'Archivo Zip' ? 'zip' : it.tipo === 'Archivo YML' ? 'yml' : 'env';
  return (
    <tr
      className={it.go ? 'clickable' : undefined}
      onClick={it.go ? () => onGo(it.go as string) : undefined}
    >
      <td>
        <div className="nm">
          {it.up || it.dir
            ? <span className={`folder${it.up ? ' up' : ''}`} />
            : <span className={`fdoc ${docCls}`} />}
          <span>{it.n}</span>
        </div>
      </td>
      <td>{it.up ? '' : it.dir ? 'Directorio' : it.tipo}</td>
      <td>{it.sz ?? ''}</td>
      <td>{it.up || it.dir ? '' : FECHA}</td>
    </tr>
  );
}

/** Acto 3 · vista de autenticación y navegación en el repositorio */
function VistaAuth() {
  const [inside, setInside] = useState(false);
  return inside ? <Browser /> : <Login onEnter={() => setInside(true)} />;
}

/* ---------- Descarga: inventario de archivos ---------- */

function VistaDownload() {
  return (
    <>
      <div className="dlpath">
        <b>8.00.000</b><i>/</i><b>Containers</b><i>/</i><b className="end">8.59.0</b>
      </div>
      <div className="portsum">
        <span><b>20</b> archivos</span>
        <span><b>16</b> imágenes .zip</span>
        <span><b>4</b> de configuración</span>
        <span><b>11</b> privado · <b>8</b> público · <b>1</b> HA</span>
      </div>
      <div className="flist2">
        {REPO.map((f: RepoFile, i) => {
          const cfg = !f.n.includes('.zip');
          const cls = f.srv === 'privado' ? 'p' : f.srv === 'público' ? 'u' : 'h';
          return (
            <div key={f.n} className={`frow2 rv${cfg ? ' cfgrow' : ''}`} style={rvStyle(i, 30)}>
              <span className={`fi ${cfg ? 'cfg' : 'zip'}`} />
              <span className="fn">{f.n}</span>
              <span className="fsz">{f.sz}</span>
              <span className={`fs ${cls}`}>{f.srv}</span>
            </div>
          );
        })}
      </div>
      <p className="mut" style={{ fontSize: '10.5px', marginTop: 10, lineHeight: 1.6 }}>
        Los cuatro archivos de configuración —<b>.envPrivate</b> y <b>composePrivateVM.yml</b> para
        el privado, <b>.envPublic</b> y <b>composePublicVM.yml</b> para el público— se descargan
        junto con las imágenes y se almacenan en el servidor que corresponde.{' '}
        <b>openintl_dashboarddbmanager.zip</b> corresponde al componente de alta disponibilidad,
        excluido del alcance.
      </p>
    </>
  );
}

/** Acto 3 · Descarga de imágenes */
export function Acto3Descarga({ sel }: { sel?: SubArg }) {
  return typeof sel === 'string' && sel === 'download' ? <VistaDownload /> : <VistaAuth />;
}

/* ---------- Detalles del acto 3 ---------- */

export function DetalleAuth() {
  return (
    <>
      <p style={{ margin: '0 0 10px' }}>
        El acceso al repositorio se hace con usuario y contraseña entregados por el administrador.
        La pantalla corresponde a <code>downloads.openintl.com/index.php</code>.
      </p>
      <p style={{ margin: '12px 0 6px' }}><b>Pantalla de acceso</b></p>
      <table className="tb">
        <tbody>
          <tr><td className="k">Cabecera</td><td>Logotipo de Open</td></tr>
          <tr><td className="k">Selector de idioma</td><td>Español / English</td></tr>
          <tr><td className="k">Usuario</td><td>ftpcoopel</td></tr>
          <tr><td className="k">Contraseña</td><td>campo enmascarado</td></tr>
          <tr><td className="k">Acción</td><td>botón Iniciar</td></tr>
        </tbody>
      </table>
      <p style={{ margin: '12px 0 6px' }}><b>Navegación posterior</b></p>
      <table className="tb">
        <tbody>
          <tr><td className="k">1</td><td>root /</td><td>Arriba.. · 8.00.000 · Custom · 7.08.022</td></tr>
          <tr><td className="k">2</td><td>root / 8.00.000</td><td>Arriba.. · Containers</td></tr>
          <tr><td className="k">3</td><td>root / 8.00.000 /Containers</td><td>Arriba.. · 8.59.1 · 8.59.0 · 8.58.6 · 8.58.0</td></tr>
          <tr><td className="k">4</td><td>root / 8.00.000 /Containers /8.59.0</td><td>16 imágenes .zip + 4 archivos de configuración</td></tr>
        </tbody>
      </table>
    </>
  );
}

export function DetalleDownload() {
  return (
    <>
      <p style={{ margin: '0 0 10px' }}>
        La ruta final del repositorio es <code>8.00.000 / Containers / 8.59.0</code>. Allí se
        listan las imágenes de cada servicio junto con los cuatro archivos de configuración.
      </p>
      <p style={{ margin: '12px 0 6px' }}><b>Inventario por servidor</b></p>
      <table className="tb">
        <tbody>
          <tr><td className="k">privado</td><td>9 imágenes .zip + .envPrivate + composePrivateVM.yml</td><td>11</td></tr>
          <tr><td className="k">público</td><td>6 imágenes .zip + .envPublic + composePublicVM.yml</td><td>8</td></tr>
          <tr><td className="k">alta disponibilidad</td><td>openintl_dashboarddbmanager.zip</td><td>1</td></tr>
        </tbody>
      </table>
      <p style={{ margin: '12px 0 6px' }}><b>Archivos de configuración</b></p>
      <table className="tb">
        <tbody>
          <tr><td className="k">.envPrivate</td><td>privado</td><td>Variables del servidor privado · se renombra a .env</td></tr>
          <tr><td className="k">composePrivateVM.yml</td><td>privado</td><td>Subir y bajar los servicios del servidor privado</td></tr>
          <tr><td className="k">.envPublic</td><td>público</td><td>Variables del servidor público · se renombra a .env</td></tr>
          <tr><td className="k">composePublicVM.yml</td><td>público</td><td>Subir y bajar los servicios del servidor público</td></tr>
        </tbody>
      </table>
    </>
  );
}
