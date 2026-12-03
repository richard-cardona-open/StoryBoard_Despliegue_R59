import type { Entidad } from './tipos';

/** Entidades de configuración en base de datos (acto 9) */
export const ENTIDADES: Entidad[] = [
  { id: 'GE_HOST', badge: 'u', badgeTxt: 'ejemplo del usuario · no documentado',
    head: ['HOST_ID', 'HOST_NAME', 'HOST_PORT', 'HOST_INSTANCE', 'TYPE', 'HOST_DOMAIN'],
    rows: [['1', 'oracdesar02.coopelesca.com', '1521', 'CCPO80I01', 'B', '172.23.8.18']],
   cls: ['', '', '', '', '', ''],
   nota: '' },
  { id: 'SA_TENANT', badge: 'u', badgeTxt: 'ejemplo del usuario · no documentado',
    head: ['TENANT_ID', 'TENANT_NAME', 'SCHEMA_NAME', 'DOCUMENTATION_ROUTE', 'TIME_ZONE'],
    rows: [['1', 'CPO80I01', 'OPEN', '/usr/local/tomcat/webapps/', 'America/Costa_Rica']],
    cls: ['', '', '', 'w', ''],
    nota: '' },
  { id: 'GE_WEBSITES', badge: 'd', badgeTxt: 'documentado · 5.6.1 · rutas vigentes',
    head: ['WEBSITE_ID', 'USERNAME', 'SERVER', 'DIRECTORY_PATH', 'GROUP', 'LAST_SYNC'],
    rows: [
      ['1', 'application', 'application', '/usr/local/tomcat/webapps/html', '13', '17-NOV-26'],
      ['8', 'maven', 'application', '/usr/share/.m2', '28', '17-NOV-26'],
      ['9', 'dashboard', 'dashboard', '/opt/venv/lib/python3.12/site-packages/superset', '29', '12-NOV-26'],
      ['6', 'eportal', 'eportal', '/usr/local/tomcat/webapps', '14', '09-NOV-26'],
      ['7', 'gtrc', 'gtrc', '/usr/local/tomcat/webapps/html', '25', '09-NOV-26'],
      ['5', 'osck', 'osck', '/opt/karaf', '15', '09-NOV-26'],
      ['3', 'chat', 'chat', '/home/node/app/', '16', '09-NOV-26'],
      ['2', 'notifications', 'application', '/home/node/app/', '17', '13-NOV-26'],
    ],
    cls: ['', '', '', 'w', '', ''],
    nota: '' },
  { id: 'GE_PARAMETER', badge: 'u', badgeTxt: 'ejemplo del usuario · no documentado',
    head: ['PARAMETER_ID', 'VALUE', 'DESTINO'],
    rows: [
      ['BASE_URL_FOR_CONTENT', 'https://stagin-sfprivado.coopelesca.com:11320/', 'Servidor Privado'],
      ['WEB_URL', 'https://stagin-sfprivado.coopelesca.com:11320/html/SACME/index.html', 'Servidor Privado'],
      ['APP_SERVER_EXT_URL', 'https://stagin-sfprivado.coopelesca.com:11320/', 'Servidor Privado'],
      ['APP_SERVER_INT_URL', 'https://stagin-sfprivado.coopelesca.com:11320/', 'Servidor Privado'],
      ['URL_PORTAL', 'https://stagex-sfpublico.coopelesca.com:11321/', 'Servidor Público'],
      ['URL_OSCK_SERVER', 'https://stagex-sfpublico.coopelesca.com:11327/', 'Servidor Público'],
      ['URL_CONNECTION_NOTIF', 'https://stagex-sfpublico.coopelesca.com:11333/;http://172.23.154.2:11332', 'Servidor Público'],
      ['FW_FILE_ROOT_DIR', '/ArchivosOSF', 'Servidor Archivos'],
      ['PATH_PROCESS_SERVER', '/i05/sfpa0708/Ejecutores/OSS/Product/General/server/bin', 'Servidor BD'],
    ],
    cls: ['', 'w', ''],
    nota: '' },
];

/** Identificadores de sincronización (acto 10) */
export const IDS: Array<[number, string]> = [
  [1, 'Aplicación'], [2, 'Notificaciones'], [3, 'Chat'], [5, 'Integraciones'],
  [6, 'Portal'], [7, 'Gestión de órdenes'], [9, 'Tableros inteligentes'], [8, 'Maven'],
];
