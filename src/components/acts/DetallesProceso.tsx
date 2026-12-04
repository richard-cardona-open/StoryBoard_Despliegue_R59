import { TablaDet } from '../ui';

/** Detalle acto 4 · carga de imágenes */
export function DetalleCarga() {
  const rows = [
    ['openintl_cache.zip', 'openintl/cache:us-XXXX'],
    ['openintl_queuesapp.zip', 'openintl/queuesapp:us-XXXX'],
    ['openintl_application.zip', 'openintl/application:us-XXXX'],
    ['openintl_searchengine.zip', 'openintl/searchengine:us-XXXX'],
    ['openintl_dashboard.zip', 'openintl/dashboard:us-XXXX'],
    ['openintl_portal.zip', 'openintl/portal:us-XXXX'],
    ['openintl_integration.zip', 'openintl/integration:us-XXXX'],
    ['openintl_chat.zip', 'openintl/chat:us-XXXX'],
    ['openintl_notifications.zip', 'openintl/notifications:us-XXXX'],
  ];
  return (
    <>
      <p style={{ margin: '0 0 10px' }}>
        La secuencia se repite <b>por cada archivo</b>: descomprimir el <code>.zip</code> para
        obtener el <code>.tar</code>, y cargar el <code>.tar</code> al motor Docker del servidor. La
        etiqueta <code>us-XXXX</code> es el identificador de compilación de la imagen.
      </p>
      <TablaDet head={['Archivo .zip', 'Imagen resultante']} rows={rows} />
      <p style={{ margin: '10px 0 0' }}>
        Verificación: <code>docker images</code> debe listar todas las imágenes cargadas con la
        misma etiqueta. Si falta alguna, el <code>up -d</code> fallará al crear ese contenedor.
      </p>
    </>
  );
}

/** Detalle acto 5 · archivos y certificados */
export function DetalleArchivos() {
  return (
    <>
      <p style={{ margin: '0 0 10px' }}>
        Con los datos ejemplo (INSTANCIA BD = SFO80I01, PROYECTO = SFO80I01, ESQUEMA = OPEN,
        dominio raíz = empresa.com) se arma la ruta base{' '}
        <code>/app/open/kepler-deploy/smartflex-SFO80I01/certs/SFO80I01/SFO80I01/INTEGRA</code>.
      </p>
      <TablaDet
        head={['Archivo', 'Propósito']}
        rows={[
          ['composePrivateVM.yml', 'Subir y bajar los servicios del servidor privado'],
          ['composePublicVM.yml', 'Subir y bajar los servicios del servidor público'],
          ['.env', 'Variables del servidor · una copia junto a cada compose'],
          ['CA_empresa_com.crt', 'Certificado de la CA que firmó el wildcard'],
          ['wildcard_empresa_com.crt / .key', 'Par wildcard *.empresa.com replicado por servicio'],
        ]}
      />
      <p style={{ margin: '12px 0 6px' }}><b>Subdirectorios de servicio bajo INTEGRA</b></p>
      <TablaDet
        head={['Servidor', 'Subdirectorios']}
        rows={[
          ['Privado', '00_CA · 01_Cache · 02_QueuesApp · 03_Application · 04_SearchEngine · 05_LogsCollectorPriv · 06_QueuesInt · 07_DashboardCache · 08_DashboardDB · 09_Dashboard'],
          ['Público', '00_CA · 10_Portal · 11_OrdersMgt · 12_Integration · 13_Chat · 14_Notifications · 15_LogsCollectorPub'],
        ]}
        cls={['', 'w']}
      />
      <p style={{ margin: '12px 0 6px' }}><b>Distribución de archivos</b></p>
      <TablaDet
        head={['Archivo', 'Ubicación', 'Copias']}
        rows={[
          ['wildcard_empresa_com.crt', 'Todos los subdirectorios de servicio', '15'],
          ['wildcard_empresa_com.key', 'Todos los subdirectorios de servicio', '15'],
          ['CA_empresa_com.crt', '00_CA · 05_LogsCollectorPriv', '2'],
        ]}
      />
      <p style={{ margin: '12px 0 0' }}>
        El wildcard <code>*.empresa.com</code> cubre un nivel de subdominio —los FQDN interno y
        externo—, por eso el mismo par de archivos se replica en cada subdirectorio de servicio.
      </p>
    </>
  );
}

/** Detalle acto 6 · variables .env */
export function DetalleEnv() {
  const rows = [
    ['Common', 'Genéricas y HA', 'IS_HA, IS_HA_MASTER, LANGUAGE, PROJECT_NAME, BUSINESS_GROUPS, SSL_DIR, CA_CERT, PRIVATE_HOST, PUBLIC_HOST, PRIVATE_IP, reverse proxies, SYNC_JMEMORY_*'],
    ['Secrets', 'Credenciales ofuscadas', 'Nombres invertidos: AMEHCS (esquema), REVRESPPAP (app server), CNYSP (synchronizer), PTFSREVRESAP* (SFTP), PPAEUQ*/TNIEUQ* (consolas de colas), BUPYEKWP (keystore), BDHSAD* (dashboard db), DRAOBHSAD* (dashboard), KSHSAD (secret key)'],
    ['Logs', 'Administrador de logs', 'LOGS_SIZE, LOGS_MAXDAYS, LOGS_MANAGEMENT_URL, LOGS_MANAGEMENT_CA'],
    ['Database', 'Conexión a Oracle', 'DB_PORT, DB_HOST, DB_INSTANCE, DB_TID'],
    ['Cache', 'Caché + HA + Sentinel', 'CACHE_PORT/CERT/KEY/METRICS_PORT, CACHE_MAXMEMORY, conexiones, CACHE_SUBNET, límites CPU/MEM; sentinel solo si IS_HA=Y'],
    ['QueuesApp', 'Colas de aplicación', 'QUEUESAPP_URL/PORT/CONSOLE/METRICS/JMX, CERT/KEY, SUBNET, JMEMORY, límites; DATA_SOURCE NFS si bind'],
    ['Application', '12 subgrupos', 'ge_websites (APP_WEBSITE_ID), container (puertos, cert, subred, límites, GRACE_PERIOD), config.js, context.xml, server.xml (pools), batchJobsExecutor, notification (SMTP/NEXMO/TWILIO/TWITTER), filegateway (default + perfiles 1-4), internalcommunication, routeBuilder, workflowEngine, customGateway'],
    ['SearchEngine', 'Búsqueda', 'SEARCH_URL/PORT/JMX, SEARCH_KEY, CERT/KEY, SUBNET, límites, JMEMORY'],
    ['LogsCollectorPriv', 'Logs del privado', 'LOGSPRIV_SUBNET, CPU/MEM, LOGSCOLLECTOR_CERT/KEY'],
    ['QueuesInt', 'Colas de integración', 'QUEUESINT_URL/PORT/CONSOLE/METRICS/JMX, CERT/KEY, SUBNET, JMEMORY, límites; DATA_SOURCE NFS si bind'],
    ['DashboardCache', 'Caché de tableros', 'DASHBOARD_CACHE_PORT/METRICS, MAXMEMORY, CERT/KEY, SUBNET, límites; HA y sentinel aparte'],
    ['DashboardDB', 'BD de tableros', 'DASHBOARD_DB_PORT/METRICS, CERT/KEY, SUBNET, límites; HA (MASTER_PORT) y MANAGER (NODES, puertos, subnet)'],
    ['Dashboard', 'Tableros inteligentes', 'DASHBOARD_URL/PORT/METRICS, DB_HOSTS, CACHE_NODES, formatos (decimal, miles, moneda), workers, KSHSAD, DASHBOARD_WEBSITE_ID, CERT/KEY, SUBNET, límites'],
    ['.envPublic', 'Servidor público', 'Solo URLs de servicios privados (QUEUESAPP_URL, APP_URL, QUEUESINT_URL en formato host:puerto), CLIENT_ID/SECRET OAuth por servicio (PORTAL, ORDERSMGT, INTEGRATION, CHAT, NOTIF) y configuración completa de los servicios públicos'],
  ];
  return (
    <>
      <p style={{ margin: '0 0 10px' }}>
        El archivo <code>.envPrivate</code> se aloja en el servidor privado, en la misma ruta del
        compose, y <b>se renombra a <code>.env</code></b>. El <code>.envPublic</code> hace lo
        propio en el público. El formato de cada línea es <code>variable = valor</code>; las
        plantillas traen placeholders <code>{'{NOMBRE}'}</code> que se llenan según el ambiente.
      </p>
      <TablaDet head={['Sección', 'Nombre', 'Contenido']} rows={rows} cls={['k', '', 'w']} />
      <p style={{ margin: '10px 0 0' }}>
        <b>Flujo de inyección:</b> los FQDN editables del acto 2 llenan las URLs compuestas y el
        estándar de puertos y subredes del mismo acto llena <code>*_PORT</code> y{' '}
        <code>*_SUBNET</code> según el ambiente (A1–A5); los datos del acto 3 llenan{' '}
        <code>SSL_DIR</code>, <code>CA_CERT</code> y los pares <code>*_CERT/*_KEY</code> con el
        wildcard del dominio. Orígenes especiales: <code>PRIVATE_IP</code> y{' '}
        <code>PRIVATE_HOST</code> vienen de la misma fuente (la IP editable del host privado);{' '}
        <code>LOGS_MANAGEMENT_CA</code> toma el nombre del <code>CA_*.crt</code> ubicado en{' '}
        <code>05_LogsCollectorPriv</code> (privado) o <code>15_LogsCollectorPub</code>{' '}
        (público); y <code>SEARCH_KEY</code> toma el <code>wildcard_*.key</code> del directorio{' '}
        <code>04_SearchEngine</code>. Las variables vacías en la plantilla son defaults vacíos
        (p. ej. sentinel de HA, perfiles SFTP adicionales, reverse proxies).
      </p>
    </>
  );
}

/** Detalle acto 7 · subir servicios */
export function DetalleCompose() {
  const rows = [
    ['proyecto', 'Identificador de cualquier índole. Ejemplo: tipo de ambiente', 'desarrollo'],
    ['instancia', 'Nombre de la instancia de base de datos', 'sf01'],
    ['esquema', 'Nombre del esquema de la base datos con el cual Smartflex fue instalado', 'smartflex'],
    ['priv', 'Valor fijo', 'priv'],
  ];
  return (
    <>
      <p style={{ margin: '0 0 10px' }}>
        El comando documentado es{' '}
        <code>docker compose -p nombreCompose -f composePrivateVM.yml up -d</code> [1][2]. El
        identificador <code>nombreCompose</code> permite diferenciar múltiples despliegues en un
        mismo servidor [2].
      </p>
      <TablaDet head={['Componente', 'Definición', 'Ejemplo']} rows={rows} />
      <p style={{ margin: '10px 0 0' }}>
        Resultado: <code>desarrollo_sf01_smartflex_priv</code>. Para identificar los múltiples{' '}
        <code>nombreCompose</code>, ejecutar <code>docker compose ls</code> [2].
      </p>
      <p style={{ margin: '10px 0 0' }}>
        El apartado 7.3.3 documenta además una variante con <code>--profile ha</code> para el
        servidor privado maestro [1], que corresponde al alcance de alta disponibilidad excluido de
        esta capacitación.
      </p>
    </>
  );
}

/** Detalle acto 8 · validación de arranque */
export function DetallePs() {
  return (
    <>
      <p style={{ margin: '0 0 10px' }}>
        El comando se ejecuta en cada servidor. El resultado esperado son <b>9 contenedores</b> en
        el privado y <b>6</b> en el público, todos en estado <code>up (healthy)</code>.
      </p>
      <p style={{ margin: '0 0 6px' }}>
        <b>El prefijo</b> es el <code>nombreCompose</code> sin la cadena <code>priv</code> o{' '}
        <code>pub</code>.
      </p>
      <p style={{ margin: '0 0 6px' }}><b>Si un contenedor no está healthy:</b></p>
      <ul style={{ margin: 0, paddingLeft: 18 }}>
        <li>
          <code>up (health: starting)</code> → esperar; el healthcheck aún no ha terminado
        </li>
        <li>
          <code>restarting</code> → revisar <code>docker logs</code>; suele ser variable de{' '}
          <code>.env</code> mal configurada o certificado ausente
        </li>
        <li>
          <code>exited</code> → la imagen no arrancó; verificar que la subred o el puerto no choquen
          con otro despliegue
        </li>
      </ul>
      <p style={{ margin: '10px 0 0' }}>
        No continuar con la sincronización (acto 10) hasta que los 15 contenedores estén en <code>up (healthy)</code>.
      </p>
    </>
  );
}
