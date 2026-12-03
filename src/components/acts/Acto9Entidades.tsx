import { useEffect, useState } from 'react';
import { ENTIDADES, IDS } from '../../data/entidades';
import type { Entidad, SubArg } from '../../data/tipos';
import { rvStyle, TablaDet } from '../ui';
import { useHosts } from '../HostsContext';

/* ---------- Acto 9 · Entidades de configuración ---------- */

/** Hosts por defecto en los datos de GE_PARAMETER (se sustituyen por los editables del acto 2) */
const HOST_PRIV_DEFAULT = 'stagin-sfprivado.coopelesca.com';
const HOST_PUB_DEFAULT = 'stagex-sfpublico.coopelesca.com';

function TablaEntidad({ e, fqdnPriv, fqdnPub }: { e: Entidad; fqdnPriv: string; fqdnPub: string }) {
  // En GE_PARAMETER, las URLs usan los FQDN editables del acto 2 según su destino
  const filas =
    e.id === 'GE_PARAMETER'
      ? e.rows.map((r) => {
          if (r[2] === 'Servidor Privado') {
            return [r[0], r[1].split(HOST_PRIV_DEFAULT).join(fqdnPriv), r[2]];
          }
          if (r[2] === 'Servidor Público') {
            return [r[0], r[1].split(HOST_PUB_DEFAULT).join(fqdnPub), r[2]];
          }
          return r;
        })
      : e.rows;

  return (
    <div className="ent rv">
      <div className="enth">
        <b>{e.id}</b>
      </div>
      <TablaDet head={e.head} rows={filas} cls={e.cls} />
      {e.nota && <div className="entnote">{e.nota}</div>}
    </div>
  );
}

export function Acto9Entidades({ sel }: { sel?: SubArg }) {
  // La entidad activa la determina el subpaso elegido (botones 1-4)
  const inicial = typeof sel === 'number' ? sel : 2;
  const [tab] = useState(inicial);
  const { fqdnPriv, fqdnPub } = useHosts();

  return (
    <>
      <TablaEntidad key={tab} e={ENTIDADES[tab]} fqdnPriv={fqdnPriv} fqdnPub={fqdnPub} />
    </>
  );
}

export function DetalleEntidades({ sub }: { sub?: SubArg }) {
  // Detalle específico por entidad activa
  if (sub === 1) {
    const sql = [
      "update sa_tenant set documentation_route='/usr/local/tomcat/webapps/' where tenant_id=1;",
      'commit;',
    ];
    return (
      <>
        <p style={{ margin: '0 0 10px' }}>
          El ajuste de la ruta de documentación se hace con un <code>UPDATE</code> sobre{' '}
          <code>sa_tenant</code>, cerrado con <code>commit</code>.
        </p>
        <pre style={{ background: '#060d18', border: '1px solid #16263d', borderRadius: 8, padding: 10 }}>
          {sql.join('\n')}
        </pre>
      </>
    );
  }

  if (sub === 0 || sub === 3) {
    // GE_HOST y GE_PARAMETER no tienen comandos SQL de referencia
    return null;
  }

  const sql = [
    'TRUNCATE TABLE GE_WEBSITES;',
    "Insert into GE_WEBSITES (WEBSITE_ID,USERNAME,SERVER,DIRECTORY_PATH,DISTRI_GROUP_ID,LAST_SYNC,MONITORING) values (1,'application','application','/usr/local/tomcat/webapps/html',13,to_date('09-OCT-26','DD-MON-RR'),'N');",
    "Insert into GE_WEBSITES (WEBSITE_ID,USERNAME,SERVER,DIRECTORY_PATH,DISTRI_GROUP_ID,LAST_SYNC,MONITORING) values (2,'notifications','application','/home/node/app/',17,to_date('28-AUG-26','DD-MON-RR'),'N');",
    "Insert into GE_WEBSITES (WEBSITE_ID,USERNAME,SERVER,DIRECTORY_PATH,DISTRI_GROUP_ID,LAST_SYNC,MONITORING) values (3,'chat','chat','/home/node/app/',16,to_date('13-OCT-26','DD-MON-RR'),'N');",
    "Insert into GE_WEBSITES (WEBSITE_ID,USERNAME,SERVER,DIRECTORY_PATH,DISTRI_GROUP_ID,LAST_SYNC,MONITORING) values (5,'osck','osck','/opt/karaf',15,to_date('13-OCT-26','DD-MON-RR'),'N');",
    "Insert into GE_WEBSITES (WEBSITE_ID,USERNAME,SERVER,DIRECTORY_PATH,DISTRI_GROUP_ID,LAST_SYNC,MONITORING) values (6,'eportal','eportal','/usr/local/tomcat/webapps',14,to_date('13-OCT-26','DD-MON-RR'),'N');",
    "Insert into GE_WEBSITES (WEBSITE_ID,USERNAME,SERVER,DIRECTORY_PATH,DISTRI_GROUP_ID,LAST_SYNC,MONITORING) values (7,'gtrc','gtrc','/usr/local/tomcat/webapps/html',25,to_date('13-OCT-26','DD-MON-RR'),'N');",
    "Insert into GE_WEBSITES (WEBSITE_ID,USERNAME,SERVER,DIRECTORY_PATH,DISTRI_GROUP_ID,LAST_SYNC,MONITORING) values (8,'maven','application','/usr/share/.m2',28,to_date('09-OCT-26','DD-MON-RR'),'N');",
    "Insert into GE_WEBSITES (WEBSITE_ID,USERNAME,SERVER,DIRECTORY_PATH,DISTRI_GROUP_ID,LAST_SYNC,MONITORING) values (9,'dashboard','dashboard','/opt/venv/lib/python3.12/site-packages/superset',29,to_date('09-OCT-26','DD-MON-RR'),'N');",
    'commit;',
  ];
  return (
    <>
      <p style={{ margin: '0 0 10px' }}>
        El llenado de la tabla se hace con un <code>TRUNCATE</code> seguido de ocho{' '}
        <code>INSERT</code> individuales — los siete servicios más Maven, subservicio de
        Aplicación — cerrados con <code>commit</code>.
      </p>
      <pre style={{ background: '#060d18', border: '1px solid #16263d', borderRadius: 8, padding: 10 }}>
        {sql.join('\n')}
      </pre>
    </>
  );
}

/* ---------- Acto 10 · Sincronización ---------- */

export function Acto10Sync({ sel }: { sel?: SubArg }) {
  const hi = typeof sel === 'number' ? sel : -1;
  const [auto, setAuto] = useState<number | null>(null);

  // Secuencia automática de resaltado (como el setTimeout del original)
  useEffect(() => {
    if (typeof sel === 'number') return;
    const timers = IDS.map((_, i) => setTimeout(() => setAuto(i), 300 + i * 230));
    return () => timers.forEach(clearTimeout);
  }, [sel]);

  return (
    <>
      <div className="idgrid">
        {IDS.map((x, i) => (
          <div
            key={x[0]}
            className={`idc rv${hi === i || auto === i ? ' on' : ''}`}
            style={rvStyle(i, 90)}
            onClick={() => setAuto(i)}
          >
            <b>{x[0]}</b>
            <small>{x[1]}</small>
          </div>
        ))}
      </div>
      <pre>
        {[
          ['ST_BOSyncWebsite.SetWaitTime(10, 1800);', 'mut'],
          ['ST_BOSyncWebsite.InitSyncWebsite(idServicio, nuErrorCode, sbErrorMessage);', 'cmd'],
          ["dbms_output.put_Line('Synchronizing Websites');", ''],
          ["dbms_output.put_Line('Websites synchronized successfully');", 'ok'],
        ].map((l, i) => (
          <div key={i} className={`${l[1]} rv`.trim()} style={rvStyle(i + 8, 110)}>{l[0]}</div>
        ))}
      </pre>
      <p className="mut" style={{ fontSize: '10.5px', marginTop: 10, lineHeight: 1.6 }}>
        Ocho ejecuciones: los siete identificadores más el 8 (Maven). Haz clic en un identificador
        para resaltarlo.
      </p>
    </>
  );
}

export function DetalleSync() {
  const rows = [
    ['1', 'Aplicación', 'privado'],
    ['2', 'Notificaciones', 'público'],
    ['3', 'Chat', 'público'],
    ['5', 'Integraciones', 'público'],
    ['6', 'Portal', 'público'],
    ['7', 'Gestión de órdenes', 'público'],
    ['8', 'Maven', 'privado · subservicio de Aplicación'],
    ['9', 'Tableros inteligentes', 'privado'],
  ];
  return (
    <>
      <p style={{ margin: '0 0 10px' }}>
        La sincronización almacena los artefactos que componen cada servicio. Se ejecuta{' '}
        <b>una vez por cada identificador</b>, sustituyendo <code>idServicio</code> en el bloque.
      </p>
      <TablaDet head={['idServicio', 'Servicio', 'Servidor']} rows={rows} />
      <p style={{ margin: '10px 0 6px' }}><b>Parámetros del bloque:</b></p>
      <ul style={{ margin: 0, paddingLeft: 18 }}>
        <li><code>SetWaitTime(10, 1800)</code> → espera de 10 a 1800 segundos antes de abortar</li>
        <li><code>InitSyncWebsite(idServicio, ...)</code> → envía la orden de sincronización</li>
        <li><code>nuErrorCode = 0</code> → sincronización exitosa; cualquier otro valor es error</li>
      </ul>
      <p style={{ margin: '10px 0 0' }}>
        Al terminar, la columna <code>LAST_SYNC</code> de <code>GE_WEBSITES</code> queda actualizada
        con la fecha de la corrida.
      </p>
    </>
  );
}
