import type { CertDir, CertFile, FilaPuerto, FilaSubred, Host } from './tipos';

/** Hosts y sus contenedores publicados por puerto (acto 2 · FQDN y alias) */
export const HOSTS: Host[] = [
  { k: 'priv', t: 'Servidor privado', fqdn: 'privateserver.openintl.com',
    alias: 'privateserver.openintl.com', ip: '10.0.1.20',
    nombres: [['ALIAS o FQDN interno', 'privateserver.openintl.com']],
    conts: [
      { n: 'cache', p: 11318 }, { n: 'queuesapp', p: 11319 }, { n: 'application', p: 11320 },
      { n: 'searchengine', p: 11334 }, { n: 'queuesint', p: 11326 },
      { n: 'dashboardcache', p: 11342 }, { n: 'dashboarddb', p: 11341 }, { n: 'dashboard', p: 11340 },
    ] },
  { k: 'pub', t: 'Servidor público', fqdn: 'publicserver.openintl.com',
    alias: 'publicserver-external.openintl.com', ip: '10.0.1.21',
    nombres: [
      ['ALIAS o FQDN interno', 'publicserver.openintl.com'],
      ['ALIAS Externo', 'publicserver-external.openintl.com'],
    ],
    conts: [
      { n: 'portal', p: 11321 }, { n: 'ordersmanagement', p: 11322 },
      { n: 'integration', p: 11327 }, { n: 'chat', p: 11325 }, { n: 'notifications', p: 11332 },
    ] },
];

/** Subdirectorios de certificados (acto 2 · certificados) */
export const CERTDIRS: CertDir[] = [
  { d: '00_CA', s: 'CA', f: ['CA.crt'] },
  { d: '01_Cache', s: 'privado', f: ['miempresa.crt', 'miempresa.key'] },
  { d: '02_QueuesApp', s: 'privado', f: ['miempresa.crt', 'miempresa.key'] },
  { d: '03_Application', s: 'privado', f: ['miempresa.crt', 'miempresa.key'] },
  { d: '04_SearchEngine', s: 'privado', f: ['miempresa.crt', 'miempresa.key'] },
  { d: '05_LogsCollectorPri', s: 'privado', f: ['miempresa.crt', 'miempresa.key', 'CA.crt'] },
  { d: '06_QueuesInt', s: 'privado', f: ['miempresa.crt', 'miempresa.key'] },
  { d: '07_DashboardCache', s: 'privado', f: ['miempresa.crt', 'miempresa.key'] },
  { d: '08_DashboardDB', s: 'privado', f: ['miempresa.crt', 'miempresa.key'] },
  { d: '09_Dashboard', s: 'privado', f: ['miempresa.crt', 'miempresa.key'] },
  { d: '10_Portal', s: 'público', f: ['miempresa.crt', 'miempresa.key'] },
  { d: '11_OrdersMgt', s: 'público', f: ['miempresa.crt', 'miempresa.key'] },
  { d: '12_Integration', s: 'público', f: ['miempresa.crt', 'miempresa.key'] },
  { d: '13_Chat', s: 'público', f: ['miempresa.crt', 'miempresa.key'] },
  { d: '14_Notifications', s: 'público', f: ['miempresa.crt', 'miempresa.key'] },
  { d: '15_LogsCollectorPub', s: 'público', f: ['miempresa.crt', 'miempresa.key', 'CA.crt'] },
];

/** Archivos de certificado y su función (acto 2 · certificados) */
export const CERTFILES: CertFile[] = [
  { f: 'miempresa.crt', t: 'Certificado hoja', pub: true,
    d: 'Es público. Declara "yo soy *.miempresa.com" y viene firmado por la entidad certificadora. Se copia en cada uno de los 15 subdirectorios de servicio.' },
  { f: 'miempresa.key', t: 'Clave privada', pub: false,
    d: 'Es el secreto que demuestra que el certificado realmente es tuyo. Nunca se comparte ni se publica. Acompaña al certificado hoja en cada uno de los 15 subdirectorios.' },
  { f: 'CA.crt', t: 'Certificado de la CA intermedia', pub: true,
    d: 'Es público. Corresponde a la entidad que firmó el certificado. Solo se ubica en 00_CA, 05_LogsCollectorPri y 15_LogsCollectorPub.' },
];


/** Estándar de puertos por servicio y ambiente (acto 2 · puertos) */
export const PORTS: FilaPuerto[] = [
  ['priv', 'DB exporter', 'DB_EXPORTER_PORT', [11323, 11423, 11523, 11623, 13323]],
  ['priv', 'Cache', 'CACHE_PORT', [11318, 11418, 11518, 11618, 13318]],
  ['priv', 'Cache', 'CACHE_METRICS_PORT', [11315, 11415, 11515, 11615, 13315]],
  ['priv', 'Cache', 'CACHE_MASTER_PORT', [11318, 11418, 11518, 11618, 13318]],
  ['priv', 'Cache', 'CACHE_SENTINEL_PORT', [11352, 11452, 11552, 11652, 13352]],
  ['priv', 'Cache', 'CACHE_SENTINEL_METRICS_PORT', [11353, 11453, 11553, 11653, 13353]],
  ['priv', 'Queues App', 'QUEUESAPP_PORT', [11319, 11419, 11519, 11619, 13319]],
  ['priv', 'Queues App', 'QUEUESAPP_CONSOLE_PORT', [11317, 11417, 11517, 11617, 13317]],
  ['priv', 'Queues App', 'QUEUESAPP_METRICS_PORT', [11314, 11414, 11514, 11614, 13314]],
  ['priv', 'Queues App', 'QUEUESAPP_JMX_PORT', [11304, 11404, 11504, 11604, 13304]],
  ['priv', 'Application', 'APP_PORT', [11320, 11420, 11520, 11620, 13320]],
  ['priv', 'Application', 'APP_JMX_PORT', [11300, 11400, 11500, 11600, 13300]],
  ['priv', 'Application', 'APP_CUSTOM_PORT', [11350, 11450, 11550, 11650, 13350]],
  ['priv', 'Search Engine', 'SEARCH_PORT', [11334, 11434, 11534, 11634, 13334]],
  ['priv', 'Search Engine', 'SEARCH_JMX_PORT', [11306, 11406, 11506, 11606, 13306]],
  ['priv', 'Queues Int', 'QUEUESINT_PORT', [11326, 11426, 11526, 11626, 13326]],
  ['priv', 'Queues Int', 'QUEUESINT_CONSOLE_PORT', [11316, 11416, 11516, 11616, 13316]],
  ['priv', 'Queues Int', 'QUEUESINT_METRICS_PORT', [11313, 11413, 11513, 11613, 13313]],
  ['priv', 'Queues Int', 'QUEUESINT_JMX_PORT', [11305, 11405, 11505, 11605, 13305]],
  ['priv', 'Dashboard cache', 'DASHBOARD_CACHE_PORT', [11342, 11442, 11542, 11642, 13342]],
  ['priv', 'Dashboard cache', 'DASHBOARD_CACHE_METRICS_PORT', [11347, 11447, 11547, 11647, 13347]],
  ['priv', 'Dashboard cache', 'DASHBOARD_CACHE_MASTER_PORT', [11342, 11442, 11542, 11642, 13342]],
  ['priv', 'Dashboard cache', 'DASHBOARD_CACHE_SENTINEL_PORT', [11343, 11443, 11543, 11643, 13343]],
  ['priv', 'Dashboard cache', 'DASHBOARD_CACHE_SENTINEL_METRICS_PORT', [11354, 11454, 11554, 11654, 13354]],
  ['priv', 'Dashboard DB', 'DASHBOARD_DB_PORT', [11341, 11441, 11541, 11641, 13341]],
  ['priv', 'Dashboard DB', 'DASHBOARD_DB_METRICS_PORT', [11346, 11446, 11546, 11646, 13346]],
  ['priv', 'Dashboard DB', 'DASHBOARD_DB_MASTER_PORT', [11341, 11441, 11541, 11641, 13341]],
  ['priv', 'Dashboard DB', 'DASHBOARD_DB_MANAGER_PORT', [11355, 11455, 11555, 11655, 13355]],
  ['priv', 'Dashboard DB', 'DASHBOARD_DB_MANAGER_METRICS_PORT', [11356, 11456, 11556, 11656, 13356]],
  ['priv', 'Dashboard', 'DASHBOARD_PORT', [11340, 11440, 11540, 11640, 13340]],
  ['priv', 'Dashboard', 'DASHBOARD_METRICS_PORT', [11345, 11445, 11545, 11645, 13345]],
  ['pub', 'Portal', 'PORTAL_PORT', [11321, 11421, 11521, 11621, 13321]],
  ['pub', 'Portal', 'PORTAL_JMX_PORT', [11302, 11402, 11502, 11602, 13302]],
  ['pub', 'Orders Management', 'ORDERSMGT_PORT', [11322, 11422, 11522, 11622, 13322]],
  ['pub', 'Orders Management', 'ORDERSMGT_JMX_PORT', [11303, 11403, 11503, 11603, 13303]],
  ['pub', 'Integrations', 'INT_PORT', [11327, 11427, 11527, 11627, 13327]],
  ['pub', 'Integrations', 'INT_METRICS_PORT', [11331, 11431, 11531, 11631, 13331]],
  ['pub', 'Integrations', 'INT_JMX_PORT', [11301, 11401, 11501, 11601, 13301]],
  ['pub', 'Chat', 'CHAT_PORT', [11325, 11425, 11525, 11625, 13325]],
  ['pub', 'Notificaciones', 'NOTIF_PORT', [11332, 11432, 11532, 11632, 13332]],
  ['pub', 'Notificaciones', 'NOTIF_PORT_REST', [11333, 11433, 11533, 11633, 13333]],
];

/** Estándar de subredes /30 por servicio y ambiente (acto 2 · subredes) */
export const SUBNETS: FilaSubred[] = [
  ['priv', 'Cache', 'CACHE_SUBNET', ['10.10.240.0/30', '10.10.240.48/30', '10.10.240.96/30', '10.10.240.144/30', '10.10.240.192/30']],
  ['priv', 'Queues App', 'QUEUESAPP_SUBNET', ['10.10.240.4/30', '10.10.240.52/30', '10.10.240.100/30', '10.10.240.148/30', '10.10.240.196/30']],
  ['priv', 'Application', 'APP_SUBNET', ['10.10.240.8/30', '10.10.240.56/30', '10.10.240.104/30', '10.10.240.152/30', '10.10.240.200/30']],
  ['priv', 'Search Engine', 'SEARCH_SUBNET', ['10.10.240.12/30', '10.10.240.60/30', '10.10.240.108/30', '10.10.240.156/30', '10.10.240.204/30']],
  ['priv', 'Logs privado', 'LOGSPRIV_SUBNET', ['10.10.240.16/30', '10.10.240.64/30', '10.10.240.112/30', '10.10.240.160/30', '10.10.240.208/30']],
  ['priv', 'Queues Int', 'QUEUESINT_SUBNET', ['10.10.240.20/30', '10.10.240.68/30', '10.10.240.116/30', '10.10.240.164/30', '10.10.240.212/30']],
  ['priv', 'Dashboard cache', 'DASHBOARD_CACHE_SUBNET', ['10.10.241.0/30', '10.10.241.12/30', '10.10.241.24/30', '10.10.241.36/30', '10.10.241.48/30']],
  ['priv', 'Dashboard cache Sentinel', 'DASHBOARD_CACHE_SENTINEL_SUBNET', ['10.10.241.184/30', '10.10.241.180/30', '10.10.241.188/30', '10.10.241.192/30', '10.10.241.196/30']],
  ['priv', 'Dashboard DB', 'DASHBOARD_DB_SUBNET', ['10.10.241.4/30', '10.10.241.16/30', '10.10.241.28/30', '10.10.241.40/30', '10.10.241.52/30']],
  ['priv', 'Dashboard DB Manager', 'DASHBOARD_DB_MANAGER_SUBNET', ['10.10.241.208/30', '10.10.241.212/30', '10.10.241.216/30', '10.10.241.220/30', '10.10.241.224/30']],
  ['priv', 'Dashboard', 'DASHBOARD_SUBNET', ['10.10.241.8/30', '10.10.241.20/30', '10.10.241.32/30', '10.10.241.44/30', '10.10.241.56/30']],
  ['pub', 'Portal', 'PORTAL_SUBNET', ['10.10.240.24/30', '10.10.240.72/30', '10.10.240.120/30', '10.10.240.168/30', '10.10.240.216/30']],
  ['pub', 'Orders Management', 'ORDERSMGT_SUBNET', ['10.10.240.28/30', '10.10.240.76/30', '10.10.240.124/30', '10.10.240.172/30', '10.10.240.220/30']],
  ['pub', 'Integrations', 'INT_SUBNET', ['10.10.240.32/30', '10.10.240.80/30', '10.10.240.128/30', '10.10.240.176/30', '10.10.240.224/30']],
  ['pub', 'Chat', 'CHAT_SUBNET', ['10.10.240.36/30', '10.10.240.84/30', '10.10.240.132/30', '10.10.240.180/30', '10.10.240.228/30']],
  ['pub', 'Notificaciones', 'NOTIF_SUBNET', ['10.10.240.40/30', '10.10.240.88/30', '10.10.240.136/30', '10.10.240.184/30', '10.10.240.232/30']],
  ['pub', 'Logs público', 'LOGSPUB_SUBNET', ['10.10.240.44/30', '10.10.240.92/30', '10.10.240.140/30', '10.10.240.188/30', '10.10.240.236/30']],
];

/** Desplazamiento (último octeto) de cada subred dentro de su /24, por ambiente A1..A5.
 *  Los 12 servicios base avanzan de 4 en 4 dentro de bloques de 48 direcciones por ambiente;
 *  los 3 de tableros avanzan de 4 en 4 dentro de bloques de 12 en el segundo /24;
 *  sentinel y manager (HA) ocupan bloques propios al final del segundo /24. */
const OFFSETS_SUBRED: Record<string, (e: number) => number> = {
  CACHE_SUBNET: (e) => e * 48,
  QUEUESAPP_SUBNET: (e) => 4 + e * 48,
  APP_SUBNET: (e) => 8 + e * 48,
  SEARCH_SUBNET: (e) => 12 + e * 48,
  LOGSPRIV_SUBNET: (e) => 16 + e * 48,
  QUEUESINT_SUBNET: (e) => 20 + e * 48,
  PORTAL_SUBNET: (e) => 24 + e * 48,
  ORDERSMGT_SUBNET: (e) => 28 + e * 48,
  INT_SUBNET: (e) => 32 + e * 48,
  CHAT_SUBNET: (e) => 36 + e * 48,
  NOTIF_SUBNET: (e) => 40 + e * 48,
  LOGSPUB_SUBNET: (e) => 44 + e * 48,
  DASHBOARD_CACHE_SUBNET: (e) => e * 12,
  DASHBOARD_DB_SUBNET: (e) => 4 + e * 12,
  DASHBOARD_SUBNET: (e) => 8 + e * 12,
  DASHBOARD_CACHE_SENTINEL_SUBNET: (e) => [184, 180, 188, 192, 196][e],
  DASHBOARD_DB_MANAGER_SUBNET: (e) => 208 + e * 4,
};

/** ¿El texto es un rango CIDR válido? */
export function esRangoValido(base: string): boolean {
  return /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})(\/\d{1,2})?$/.test(base.trim());
}

/** Recalcula todas las subredes /30 desde un rango base editable (p. ej. 10.10.240.0/23).
 *  Cada subred consume 4 direcciones (máscara /30) y varía de 4 en 4. */
export function calcularSubredes(base: string): FilaSubred[] {
  if (!esRangoValido(base)) return SUBNETS;
  const m = base.trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})(\/\d{1,2})?$/)!;
  const oct = m.slice(1, 5).map((x) => Math.min(255, Math.max(0, Number.parseInt(x, 10))));
  const c2 = (oct[2] + 1) % 256;
  return SUBNETS.map(([sv, nom, v, vals]) => {
    const f = OFFSETS_SUBRED[v];
    if (!f) return [sv, nom, v, vals] as FilaSubred;
    const c3 = v.startsWith('DASHBOARD') ? c2 : oct[2];
    return [sv, nom, v, [0, 1, 2, 3, 4].map((e) => `${oct[0]}.${oct[1]}.${c3}.${f(e)}/30`)] as FilaSubred;
  });
}
