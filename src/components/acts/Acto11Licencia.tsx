import { useState } from 'react';
import { useHosts } from '../HostsContext';
import type { SubArg } from '../../data/tipos';

type VistaActo11 = 'login' | 'modo' | 'licencia' | 'inicio';

const VISTAS_VALIDAS: VistaActo11[] = ['login', 'modo', 'licencia', 'inicio'];

/** Login de Smartflex (acto 11 · pantalla 1) */
function PantallaLogin({ onEnter }: { onEnter: () => void }) {
  const { fqdnPriv } = useHosts();
  const url = `${fqdnPriv}:11320/html/SACME/index.html#!login`;

  return (
    <div className="browser rv">
      <div className="bbr">
        <span /><span /><span />
        <em>{url}</em>
      </div>
      <div className="sfstage">
        <div className="sfcard">
          <div className="sflogo"><b>Smartflex</b><i>◆</i></div>
          <div className="sftitle">Iniciar sesión</div>
          <div className="sffield">
            <label><b>*</b> Usuario</label>
            <input className="sfinput" value="admisecs" readOnly />
            <span className="sficon">✕</span>
          </div>
          <div className="sffield">
            <label><b>*</b> Contraseña</label>
            <input className="sfinput" type="password" value="xxxxxxxxxxxx" readOnly />
            <span className="sficon">👁</span>
          </div>
          <button type="button" className="sfbtn" onClick={onEnter}>Ingresar</button>
          <span className="sfforgot">¿Olvidó su contraseña?</span>
        </div>
      </div>
    </div>
  );
}

/** Diálogo de modo de inicio (acto 11 · pantalla intermedia) */
function PantallaModo({
  onCancelar,
  onEvaluacion,
  onLicenciar,
}: {
  onCancelar: () => void;
  onEvaluacion: () => void;
  onLicenciar: () => void;
}) {
  const { fqdnPriv } = useHosts();
  const url = `${fqdnPriv}:11320/html/SACME/index.html#!login`;

  return (
    <div className="browser rv">
      <div className="bbr">
        <span /><span /><span />
        <em>{url}</em>
      </div>
      <div className="sfstage">
        <div className="sfcard">
          <div className="sflogo"><b>Smartflex</b><i>◆</i></div>
          <div className="sfmodal">
            <div className="sfmodalbar">
              <span className="sfcancel" onClick={onCancelar}>Cancelar</span>
              <b>Modo de inicio</b>
              <span />
            </div>
            <div className="sfmodalmsg">Seleccione un modo para iniciar el sistema.</div>
            <div className="sfmodalopts">
              <button type="button" className="sfmod" onClick={onEvaluacion}>
                <span className="ic">⏱</span>
                <span className="lb">Iniciar en modo evaluación.</span>
              </button>
              <button type="button" className="sfmod" onClick={onLicenciar}>
                <span className="ic">🔐</span>
                <span className="lb">Licenciamiento</span>
              </button>
            </div>
          </div>
          <span className="sfforgot">¿Olvidó su contraseña?</span>
          <div className="sfopenlogo">Open</div>
        </div>
      </div>
    </div>
  );
}

/** Diálogo de licenciamiento con código de 4 dígitos (acto 11 · pantalla 3) */
function PantallaLicencia({
  onCancelar,
  onAceptar,
}: {
  onCancelar: () => void;
  onAceptar: (licencia: string) => void;
}) {
  const { fqdnPriv } = useHosts();
  const url = `${fqdnPriv}:11320/html/SACME/index.html#!login`;
  const [valor, setValor] = useState('');
  const valida = valor.length === 4;

  return (
    <div className="browser rv">
      <div className="bbr">
        <span /><span /><span />
        <em>{url}</em>
      </div>
      <div className="sfstage">
        <div className="sfcard">
          <div className="sflogo"><b>Smartflex</b><i>◆</i></div>
          <div className="sfmodal">
            <div className="sfmodalbar">
              <span className="sfcancel" onClick={onCancelar}>Cancelar</span>
              <b>Licenciamiento</b>
              <span
                className={`sfaccept${valida ? ' ok' : ''}`}
                onClick={valida ? () => onAceptar(valor) : undefined}
              >
                Aceptar
              </span>
            </div>
            <div className="sfmodalsec">Información</div>
            <div className="sflicrow">
              <label><b>*</b> Licencia</label>
              <div className="sflic">
                <input
                  value={valor}
                  onChange={(e) => setValor(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="1234"
                  inputMode="numeric"
                  autoFocus
                  aria-label="Licencia"
                />
                {valor && (
                  <span className="clr" onClick={() => setValor('')} title="Limpiar">✕</span>
                )}
              </div>
            </div>
          </div>
          <span className="sfforgot">¿Olvidó su contraseña?</span>
          <div className="sfopenlogo">Open</div>
        </div>
      </div>
    </div>
  );
}

interface OpcionInicio {
  ic: string;
  lb: string;
  cls: string;
}

/** Opciones de la pantalla inicial de Smartflex */
const OPCIONES: OpcionInicio[] = [
  { ic: '🎧', lb: 'Soporte de operaciones', cls: 'green' },
  { ic: '🎧', lb: 'Soporte comercial', cls: 'blue' },
  { ic: '🛠️', lb: 'Herramientas del sistema', cls: 'red' },
  { ic: '🧰', lb: 'Utilidades compartidas', cls: 'orange' },
];

/** Pantalla inicial de Smartflex (acto 11 · pantalla final · primer acceso) */
function PantallaInicio({ modo }: { modo: 'licenciado' | 'evaluacion' }) {
  const { fqdnPriv } = useHosts();
  const url = `${fqdnPriv}:11320/html/SACME/index.html#option/`;

  return (
    <div className="browser rv done">
      <div className="bbr">
        <span /><span /><span />
        <em>{url}</em>
      </div>
      <div className="sfoptwrap">
        <div className="sfoptbar">
          <span className="sfoptuser">🏠</span>
          <b>Smartflex</b>
          <div className="sfoptlinks">
            <span>❓ Centro de ayuda</span>
            <span>Admin user 👤</span>
          </div>
        </div>
        <div className="sfoptgrid">
          {OPCIONES.map((o, i) => (
            <div className="sfopt rv" key={o.lb} style={{ animationDelay: `${i * 90}ms` }}>
              <span className={`tile ${o.cls}`}><i>{o.ic}</i></span>
              <small>{o.lb}</small>
            </div>
          ))}
        </div>
        <div className="sfoptbadge">
          <span className={modo === 'licenciado' ? undefined : 'ev'}>
            {modo === 'licenciado'
              ? '✔ Ambiente licenciado · primer acceso completado'
              : 'modo evaluación · licencia pendiente'}
          </span>
        </div>
      </div>
    </div>
  );
}

/** Acto 11 · Licenciamiento y primer acceso.
 * El subpaso activo determina la pantalla inicial (clic en un subpaso reinicia el flujo ahí). */
export function Acto11Licencia({ sel }: { sel?: SubArg }) {
  const inicial =
    typeof sel === 'string' && VISTAS_VALIDAS.includes(sel as VistaActo11)
      ? (sel as VistaActo11)
      : 'login';
  const [vista, setVista] = useState<VistaActo11>(inicial);
  const [modo, setModo] = useState<'licenciado' | 'evaluacion'>('licenciado');

  if (vista === 'login') return <PantallaLogin onEnter={() => setVista('modo')} />;
  if (vista === 'modo') {
    return (
      <PantallaModo
        onCancelar={() => setVista('login')}
        onEvaluacion={() => {
          setModo('evaluacion');
          setVista('inicio');
        }}
        onLicenciar={() => setVista('licencia')}
      />
    );
  }
  if (vista === 'licencia') {
    return (
      <PantallaLicencia
        onCancelar={() => setVista('modo')}
        onAceptar={() => {
          setModo('licenciado');
          setVista('inicio');
        }}
      />
    );
  }
  return <PantallaInicio modo={modo} />;
}

export function DetalleLicencia() {
  const { fqdnPriv } = useHosts();
  const urlLogin = `${fqdnPriv}:11320/html/SACME/index.html#!login`;
  return (
    <>
      <p style={{ margin: '0 0 10px' }}>
        El licenciamiento es el último paso y confirma que todo el despliegue quedó correcto: si la
        licencia se aplica sin error, los servicios están operativos y comunicándose.
      </p>
      <p style={{ margin: '12px 0 6px' }}><b>Pantalla de inicio de sesión</b></p>
      <table className="tb">
        <tbody>
          <tr><td className="k">URL</td><td>{urlLogin}</td></tr>
          <tr><td className="k">Logotipo</td><td>Smartflex</td></tr>
          <tr><td className="k">Título</td><td>Iniciar sesión</td></tr>
          <tr><td className="k">Usuario</td><td>admisecs</td></tr>
          <tr><td className="k">Contraseña</td><td>campo enmascarado con opción de mostrar</td></tr>
          <tr><td className="k">Acción</td><td>botón Ingresar</td></tr>
          <tr><td className="k">Enlace</td><td>¿Olvidó su contraseña?</td></tr>
        </tbody>
      </table>
      <p style={{ margin: '12px 0 6px' }}><b>Qué valida implícitamente el primer acceso:</b></p>
      <ul style={{ margin: 0, paddingLeft: 18 }}>
        <li>La URL responde → DNS, reverse proxy y certificado correctos</li>
        <li>El login funciona → Aplicación y base de datos conectadas</li>
        <li>El menú Licenciamiento aparece → sincronización de recursos completada</li>
        <li>La licencia se acepta → el ambiente queda habilitado para uso</li>
      </ul>
      <p style={{ margin: '12px 0 0' }}>
        Si algún paso anterior falló, el síntoma aparece aquí. Es el punto de control final del
        despliegue.
      </p>
    </>
  );
}
