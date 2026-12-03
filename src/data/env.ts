import { PORTS } from './red';

/** Contexto de despliegue inyectado desde los actos 2 y 5 */
export interface CtxEnv {
  fqdnPriv: string;
  fqdnPub: string;
  aliasExt: string;
  /** IP del servidor privado (editable en el acto 2) → PRIVATE_HOST */
  ipPriv: string;
  /** IP del servidor público (editable en el acto 2) → PUBLIC_HOST */
  ipPub: string;
  instancia: string;
  proyecto: string;
  esquema: string;
  dominio: string;
  /** IP del servidor de BD (acto 5) → DB_HOST */
  ipBd: string;
  /** Puerto del listener de la BD (acto 5) → DB_PORT */
  puertoBd: string;
  /** Servidor SFTP (acto 2 · servidor de archivos) → APP_FILES_SFTP_HOST */
  sftpHost: string;
  /** Usuario SFTP → APP_FILES_SFTP_USER */
  sftpUser: string;
  /** Contraseña SFTP → APP_FILES_SFTP_PWD (secret PTFSREVRESAP) */
  sftpPwd: string;
  /** Directorio base SFTP → APP_FILES_SFTP_BASE_DIR */
  sftpBaseDir: string;
  /** índice del ambiente 0..4 (A1..A5) */
  ambiente: number;
  /** Subred calculada desde el rango base editable (acto 2 · subredes) */
  subred: (nombre: string) => string | null;
}

/** Valor de una variable: default fijo o resolvedor dinámico (null = placeholder) */
export type ValorEnv = string | ((c: CtxEnv) => string | null);

export interface VarEnv {
  /** nombre de la variable tal cual en el archivo */
  n: string;
  /** default de la plantilla o función que resuelve con el contexto; ausente = placeholder */
  v?: ValorEnv;
}

export interface SeccionEnv {
  t: string;
  vars: VarEnv[];
}

const domUs = (c: CtxEnv) => c.dominio.trim().replace(/\./g, '_') || 'dominio_com';
/** BUSINESS_GROUPS: dominio raíz sin extensión y en mayúsculas (empresa.com → EMPRESA) */
const businessGroups = (c: CtxEnv) => {
  const primera = c.dominio.trim().split('.')[0].trim().toUpperCase();
  return primera || null;
};
const wildcardCrt = (c: CtxEnv) => `wildcard_${domUs(c)}.crt`;
const wildcardKey = (c: CtxEnv) => `wildcard_${domUs(c)}.key`;
const caCrt = (c: CtxEnv) => `CA_${domUs(c)}.crt`;
const sslDir = (c: CtxEnv) =>
  `/app/open/kepler-deploy/smartflex-${c.instancia}/certs`;

/** Resuelve una variable de puerto del estándar del acto 2 para el ambiente elegido */
const puertoDe = (n: string) => (c: CtxEnv): string | null => {
  const f = PORTS.find((p) => p[2] === n);
  return f ? String(f[3][c.ambiente]) : null;
};

/** Resuelve una variable de subred con el rango base editable del contexto */
const subredDe = (n: string) => (c: CtxEnv): string | null => c.subred(n);

/** Plantilla .envPrivate (servidor privado) — defaults no productivos + inyección de actos 2 y 5 */
export const ENV_PRIV: SeccionEnv[] = [
  { t: 'Common', vars: [
    { n: 'IS_HA', v: 'N' },
    { n: 'IS_HA_MASTER', v: 'N' },
    { n: 'LANGUAGE', v: 'es' },
    { n: 'PROJECT_NAME', v: (c) => c.proyecto || null },
    { n: 'BUSINESS_GROUPS', v: businessGroups },
    { n: 'SSL_DIR', v: sslDir },
    { n: 'CA_CERT', v: caCrt },
    { n: 'PRIVATE_HOST', v: (c) => c.ipPriv || null },
    { n: 'PUBLIC_HOST', v: (c) => c.ipPub || null },
    { n: 'PRIVATE_IP', v: (c) => c.ipPriv || null },
    { n: 'PRIVATE_MASTER_IP', v: '' },
    { n: 'QUEUES_DATA_VOLUME_TYPE', v: '' },
    { n: 'SYNC_JMEMORY_MIN', v: '512m' },
    { n: 'SYNC_JMEMORY_MAX', v: '512m' },
    { n: 'PRIVATE_URL_REVERSE_PROXY', v: '' },
    { n: 'PUBLIC_URL_REVERSE_PROXY', v: '' },
  ] },
  { t: 'Secrets', vars: [
    { n: 'AMEHCS', v: (c) => c.esquema || null },
    { n: 'CNYSP', v: '#SYNCHRONIZER_USER$2002' },
    { n: 'REVRESPPAP', v: 'app_s3rv3r' },
    { n: 'MOTSUCREVRESPPAP', v: 'APP#_$3RVER_CUST0M_TMP#' },
    { n: 'IMRP', v: 'M0n1t0r3o' },
    { n: 'PTFSREVRESAP', v: (c) => c.sftpPwd || null },
    { n: 'PTFSREVRESAP1', v: '' },
    { n: 'PTFSREVRESAP2', v: '' },
    { n: 'PTFSREVRESAP3', v: '' },
    { n: 'PTFSREVRESAP4', v: '' },
    { n: 'PPAEUQUS', v: 'admin' },
    { n: 'PPAEUQAP', v: 'admin' },
    { n: 'TNIEUQAP', v: 'admin' },
    { n: 'TNIEUQUS', v: 'admin' },
    { n: 'BUPYEKWP', v: 'ch4ng3!t_SyNc2024' },
    { n: 'XOBPAMYEKIPA', v: 'pk.eyJ1IjoiZGVtb3N1c2EiLCJhIjoiY21jbTE0d2VyMGdpeDJqcHk1dnh6YnN5NSJ9.tuHb6URIjRU9fNA_WqGMNw' },
    { n: 'BDHSADU', v: (c) => c.instancia || null },
    { n: 'BDHSADN', v: (c) => `DashDB_${c.instancia}` },
    { n: 'BDHSADP', v: 'password0123' },
    { n: 'RGMPERP', v: '' },
    { n: 'DWPCEXEAD', v: 'ch4ng3!t_Ex3c2024' },
    { n: 'DWPFNOCAD', v: 'ch4ng3!t_C0nfig2024' },
    { n: 'DRAOBHSADMDAP', v: 'password0123_adm' },
    { n: 'DRAOBHSADP', v: 'BoV6k4hQjLvCOt7Ph212' },
    { n: 'BEWECIVRESP', v: 'ch4ng3!t_SyNc2024' },
    { n: 'DRAOBHSADAOC', v: '' },
    { n: 'DRAOBHSADAOS', v: '' },
  ] },
  { t: 'Logs', vars: [
    { n: 'LOGS_SIZE', v: '-1GB' },
    { n: 'LOGS_MAXDAYS', v: '-7' },
    { n: 'LOGS_MANAGEMENT_URL', v: 'http://10.60.70.114:3010/loki/api/v1/push' },
    { n: 'LOGS_MANAGEMENT_CA', v: caCrt },
  ] },
  { t: 'Database', vars: [
    { n: 'DB_PORT', v: (c) => c.puertoBd || null },
    { n: 'DB_HOST', v: (c) => c.ipBd || null },
    { n: 'DB_INSTANCE', v: (c) => c.instancia || null },
    { n: 'DB_TID', v: '1' },
  ] },
  { t: 'Cache', vars: [
    { n: 'CACHE_PORT', v: puertoDe('CACHE_PORT') },
    { n: 'CACHE_CERT', v: wildcardCrt },
    { n: 'CACHE_KEY', v: wildcardKey },
    { n: 'CACHE_METRICS_PORT', v: puertoDe('CACHE_METRICS_PORT') },
    { n: 'CACHE_MAXMEMORY', v: '720m' },
    { n: 'CACHE_MAX_CON', v: '1000' },
    { n: 'CACHE_MAX_WAIT_MILLIS', v: '45000' },
    { n: 'CACHE_MIN_IDLE', v: '100' },
    { n: 'CACHE_SUBNET', v: subredDe('CACHE_SUBNET') },
    { n: 'CACHE_CPU_LIMIT', v: '1' },
    { n: 'CACHE_MEM_LIMIT', v: '1024m' },
    { n: 'CACHE_MASTER_PORT', v: puertoDe('CACHE_MASTER_PORT') },
    { n: 'CACHE_SENTINEL_NODE_LIST', v: '' },
    { n: 'CACHE_SENTINEL_PORT', v: '' },
    { n: 'CACHE_SENTINEL_METRICS_PORT', v: '' },
    { n: 'CACHE_SENTINEL_SUBNET', v: '' },
    { n: 'CACHE_SENTINEL_QUORUM', v: '' },
    { n: 'CACHE_SENTINEL_CPU_LIMIT', v: '' },
    { n: 'CACHE_SENTINEL_MEM_LIMIT', v: '' },
  ] },
  { t: 'QueuesApp', vars: [
    { n: 'QUEUESAPP_URL', v: (c) => `${c.ipPriv}:${puertoDe('QUEUESAPP_PORT')(c)}` },
    { n: 'QUEUESAPP_PORT', v: puertoDe('QUEUESAPP_PORT') },
    { n: 'QUEUESAPP_CONSOLE_PORT', v: puertoDe('QUEUESAPP_CONSOLE_PORT') },
    { n: 'QUEUESAPP_METRICS_PORT', v: puertoDe('QUEUESAPP_METRICS_PORT') },
    { n: 'QUEUESAPP_JMX_PORT', v: puertoDe('QUEUESAPP_JMX_PORT') },
    { n: 'QUEUESAPP_CERT', v: wildcardCrt },
    { n: 'QUEUESAPP_KEY', v: wildcardKey },
    { n: 'QUEUESAPP_SUBNET', v: subredDe('QUEUESAPP_SUBNET') },
    { n: 'QUEUESAPP_JMEMORY_MIN', v: '716m' },
    { n: 'QUEUESAPP_JMEMORY_MAX', v: '716m' },
    { n: 'QUEUESAPP_CPU_LIMIT', v: '1' },
    { n: 'QUEUESAPP_MEM_LIMIT', v: '1024m' },
    { n: 'QUEUESAPP_DATA_SOURCE', v: '' },
  ] },
  { t: 'Application', vars: [
    { n: 'APP_WEBSITE_ID', v: '1' },
    { n: 'APP_WEBSITE_MAVEN_ID', v: '8' },
    { n: 'APP_PORT', v: puertoDe('APP_PORT') },
    { n: 'APP_CUSTOM_PORT', v: puertoDe('APP_CUSTOM_PORT') },
    { n: 'APP_JMX_PORT', v: puertoDe('APP_JMX_PORT') },
    { n: 'APP_URL', v: (c) => c.fqdnPriv || null },
    { n: 'APP_CERT', v: wildcardCrt },
    { n: 'APP_KEY', v: wildcardKey },
    { n: 'APP_JMEMORY_MIN', v: '2867m' },
    { n: 'APP_JMEMORY_MAX', v: '2867m' },
    { n: 'APP_CPU_LIMIT', v: '2' },
    { n: 'APP_MEM_LIMIT', v: '4352m' },
    { n: 'APP_SUBNET', v: subredDe('APP_SUBNET') },
    { n: 'APP_GRACE_PERIOD', v: '300' },
    { n: 'APP_IIS_URL', v: '' },
    { n: 'APP_MAIN', v: (c) => c.instancia || null },
    { n: 'APP_MAX_THREADS', v: '100' },
    { n: 'APP_MAX_POOL_SIZE', v: '300' },
    { n: 'APP_MIN_POOL_SIZE', v: '120' },
    { n: 'APP_INITIAL_POOL_SIZE', v: '150' },
    { n: 'APP_MAX_CONN_REUSE_TIME', v: '300' },
    { n: 'APP_BATCH_CNSMR', v: '8' },
    { n: 'APP_BATCH_PROCESSORS', v: '15' },
    { n: 'APP_BATCH_PARALLEL', v: '5' },
    { n: 'APP_BATCH_TIME_CHECK', v: '35' },
    { n: 'APP_NOTIF_SMTP_CNSMR', v: '2' },
    { n: 'APP_NOTIF_SMTP_REDELIVERY_DELAY', v: '1' },
    { n: 'APP_NOTIF_SMTP_MAX_REDELIVERIES', v: '1' },
    { n: 'APP_NOTIF_NEXMO_CNSMR', v: '2' },
    { n: 'APP_NOTIF_NEXMO_REDELIVERY_DELAY', v: '1' },
    { n: 'APP_NOTIF_NEXMO_MAX_REDELIVERIES', v: '1' },
    { n: 'APP_NOTIF_TWILIO_CNSMR', v: '2' },
    { n: 'APP_NOTIF_TWILIO_REDELIVERY_DELAY', v: '1' },
    { n: 'APP_NOTIF_TWILIO_MAX_REDELIVERIES', v: '1' },
    { n: 'APP_NOTIF_TWITTER_CNSMR', v: '2' },
    { n: 'APP_NOTIF_TWITTER_REDELIVERY_DELAY', v: '1' },
    { n: 'APP_NOTIF_TWITTER_MAX_REDELIVERIES', v: '1' },
    { n: 'APP_FILES_CNSMR', v: '4' },
    { n: 'APP_FILES_SFTP_HOST', v: (c) => c.sftpHost || null },
    { n: 'APP_FILES_SFTP_PORT', v: '22' },
    { n: 'APP_FILES_SFTP_USER', v: (c) => c.sftpUser || null },
    { n: 'APP_FILES_SFTP_BASE_DIR', v: (c) => c.sftpBaseDir || null },
    { n: 'APP_FILES_SFTP_PROFILE1', v: '' },
    { n: 'APP_FILES_SFTP_PROFILE1_HOST', v: '' },
    { n: 'APP_FILES_SFTP_PROFILE1_PORT', v: '' },
    { n: 'APP_FILES_SFTP_PROFILE1_USER', v: '' },
    { n: 'APP_FILES_SFTP_PROFILE1_BASE_DIR', v: '' },
    { n: 'APP_FILES_SFTP_PROFILE2', v: '' },
    { n: 'APP_FILES_SFTP_PROFILE2_HOST', v: '' },
    { n: 'APP_FILES_SFTP_PROFILE2_PORT', v: '' },
    { n: 'APP_FILES_SFTP_PROFILE2_USER', v: '' },
    { n: 'APP_FILES_SFTP_PROFILE2_BASE_DIR', v: '' },
    { n: 'APP_FILES_SFTP_PROFILE3', v: '' },
    { n: 'APP_FILES_SFTP_PROFILE3_HOST', v: '' },
    { n: 'APP_FILES_SFTP_PROFILE3_PORT', v: '' },
    { n: 'APP_FILES_SFTP_PROFILE3_USER', v: '' },
    { n: 'APP_FILES_SFTP_PROFILE3_BASE_DIR', v: '' },
    { n: 'APP_FILES_SFTP_PROFILE4', v: '' },
    { n: 'APP_FILES_SFTP_PROFILE4_HOST', v: '' },
    { n: 'APP_FILES_SFTP_PROFILE4_PORT', v: '' },
    { n: 'APP_FILES_SFTP_PROFILE4_USER', v: '' },
    { n: 'APP_FILES_SFTP_PROFILE4_BASE_DIR', v: '' },
    { n: 'APP_INTER_COMM_THREAD', v: '20' },
    { n: 'APP_NO_PRIO_MIN_CNSMR', v: '2' },
    { n: 'APP_NO_PRIO_MAX_CNSMR', v: '5' },
    { n: 'APP_PRIO_PROCES', v: '5' },
    { n: 'APP_ROUTER_POOL', v: '10' },
    { n: 'APP_ROUTER_MAX_POOL', v: '200' },
    { n: 'APP_ROUTER_MAX_QUEUE', v: '10' },
    { n: 'APP_ROUTER_DEFULT_CNSMR', v: '20' },
    { n: 'APP_ROUTER_DEFULT_TIMEOUT', v: '3000' },
    { n: 'APP_ROUTER_AMI_CNSMR', v: '20' },
    { n: 'APP_ROUTER_AMI_TIMEOUT', v: '3000' },
    { n: 'APP_ROUTER_MDM_CNSMR', v: '20' },
    { n: 'APP_ROUTER_MDM_TIMEOUT', v: '3000' },
    { n: 'APP_ROUTER_INTEGRATION_CNSMR', v: '20' },
    { n: 'APP_ROUTER_INTEGRATION_TIMEOUT', v: '3000' },
    { n: 'APP_WORK_CNSMR', v: '5' },
    { n: 'APP_WORK_MAX_CNSMR', v: '10' },
    { n: 'APP_WORK_MAX_DELAY', v: '20736000' },
    { n: 'APP_WORK_MAX_CLONE', v: '100' },
    { n: 'APP_WORK_MAX_RETRY_TIME', v: '60' },
    { n: 'APP_WORK_LOCK_TIME', v: '10' },
    { n: 'APP_CUSTOM_REQUEST_URL', v: (c) => `${c.fqdnPriv}:${puertoDe('APP_CUSTOM_PORT')(c)}` },
  ] },
  { t: 'SearchEngine', vars: [
    { n: 'SEARCH_PORT', v: puertoDe('SEARCH_PORT') },
    { n: 'SEARCH_JMX_PORT', v: puertoDe('SEARCH_JMX_PORT') },
    { n: 'SEARCH_URL', v: (c) => `${c.fqdnPriv}:${puertoDe('SEARCH_PORT')(c)}` },
    { n: 'SEARCH_KEY', v: wildcardKey },
    { n: 'SEARCH_CERT', v: wildcardCrt },
    { n: 'SEARCH_SUBNET', v: subredDe('SEARCH_SUBNET') },
    { n: 'SEARCH_CPU_LIMIT', v: '1' },
    { n: 'SEARCH_MEM_LIMIT', v: '1024m' },
    { n: 'SEARCH_JMEMORY_MIN', v: '720m' },
    { n: 'SEARCH_JMEMORY_MAX', v: '720m' },
  ] },
  { t: 'LogsCollectorPriv', vars: [
    { n: 'LOGSPRIV_SUBNET', v: subredDe('LOGSPRIV_SUBNET') },
    { n: 'LOGSPRIV_CPU_LIMIT', v: '1' },
    { n: 'LOGSPRIV_MEM_LIMIT', v: '256m' },
    { n: 'LOGSCOLLECTOR_CERT', v: wildcardCrt },
    { n: 'LOGSCOLLECTOR_KEY', v: wildcardKey },
  ] },
  { t: 'QueuesInt', vars: [
    { n: 'QUEUESINT_PORT', v: puertoDe('QUEUESINT_PORT') },
    { n: 'QUEUESINT_CONSOLE_PORT', v: puertoDe('QUEUESINT_CONSOLE_PORT') },
    { n: 'QUEUESINT_METRICS_PORT', v: puertoDe('QUEUESINT_METRICS_PORT') },
    { n: 'QUEUESINT_JMX_PORT', v: puertoDe('QUEUESINT_JMX_PORT') },
    { n: 'QUEUESINT_CERT', v: wildcardCrt },
    { n: 'QUEUESINT_KEY', v: wildcardKey },
    { n: 'QUEUESINT_SUBNET', v: subredDe('QUEUESINT_SUBNET') },
    { n: 'QUEUESINT_JMEMORY_MIN', v: '720m' },
    { n: 'QUEUESINT_JMEMORY_MAX', v: '720m' },
    { n: 'QUEUESINT_CPU_LIMIT', v: '1' },
    { n: 'QUEUESINT_MEM_LIMIT', v: '1024m' },
    { n: 'QUEUESINT_URL', v: (c) => `${c.ipPriv}:${puertoDe('QUEUESINT_PORT')(c)}` },
    { n: 'QUEUESINT_DATA_SOURCE', v: '' },
  ] },
  { t: 'DashboardCache', vars: [
    { n: 'DASHBOARD_CACHE_PORT', v: puertoDe('DASHBOARD_CACHE_PORT') },
    { n: 'DASHBOARD_CACHE_METRICS_PORT', v: puertoDe('DASHBOARD_CACHE_METRICS_PORT') },
    { n: 'DASHBOARD_CACHE_MAXMEMORY', v: '360m' },
    { n: 'DASHBOARD_CACHE_CERT', v: wildcardCrt },
    { n: 'DASHBOARD_CACHE_KEY', v: wildcardKey },
    { n: 'DASHBOARD_CACHE_SUBNET', v: subredDe('DASHBOARD_CACHE_SUBNET') },
    { n: 'DASHBOARD_CACHE_CPU_LIMIT', v: '1' },
    { n: 'DASHBOARD_CACHE_MEM_LIMIT', v: '512m' },
    { n: 'DASHBOARD_CACHE_MASTER_PORT', v: '' },
    { n: 'DASHBOARD_CACHE_SENTINEL_PORT', v: '' },
    { n: 'DASHBOARD_CACHE_SENTINEL_METRICS_PORT', v: '' },
    { n: 'DASHBOARD_CACHE_SENTINEL_SUBNET', v: '' },
    { n: 'DASHBOARD_CACHE_SENTINEL_QUORUM', v: '' },
    { n: 'DASHBOARDCACHE_SENTINEL_CPU_LIMIT', v: '' },
    { n: 'DASHBOARDCACHE_SENTINEL_MEM_LIMIT', v: '' },
  ] },
  { t: 'DashboardDB', vars: [
    { n: 'DASHBOARD_DB_PORT', v: puertoDe('DASHBOARD_DB_PORT') },
    { n: 'DASHBOARD_DB_METRICS_PORT', v: puertoDe('DASHBOARD_DB_METRICS_PORT') },
    { n: 'DASHBOARD_DB_CERT', v: wildcardCrt },
    { n: 'DASHBOARD_DB_KEY', v: wildcardKey },
    { n: 'DASHBOARD_DB_SUBNET', v: subredDe('DASHBOARD_DB_SUBNET') },
    { n: 'DASHBOARD_DB_CPU_LIMIT', v: '0.5' },
    { n: 'DASHBOARD_DB_MEM_LIMIT', v: '256m' },
    { n: 'DASHBOARD_DB_MASTER_PORT', v: '' },
    { n: 'DASHBOARD_DB_NODES', v: (c) => `0:${c.ipPriv}:${puertoDe('DASHBOARD_DB_PORT')(c)}` },
    { n: 'DASHBOARD_DB_MANAGER_PORT', v: '' },
    { n: 'DASHBOARD_DB_MANAGER_METRICS_PORT', v: '' },
    { n: 'DASHBOARD_DB_MANAGER_CERT', v: wildcardCrt },
    { n: 'DASHBOARD_DB_MANAGER_KEY', v: wildcardKey },
    { n: 'DASHBOARD_DB_MANAGER_SUBNET', v: subredDe('DASHBOARD_DB_MANAGER_SUBNET') },
    { n: 'DASHBOARD_DB_MANAGER_CPU_LIMIT', v: '1' },
    { n: 'DASHBOARD_DB_MANAGER_MEM_LIMIT', v: '128m' },
  ] },
  { t: 'Dashboard', vars: [
    { n: 'DASHBOARD_URL', v: (c) => `${c.fqdnPriv}:${puertoDe('DASHBOARD_PORT')(c)}` },
    { n: 'DASHBOARD_PORT', v: puertoDe('DASHBOARD_PORT') },
    { n: 'DASHBOARD_METRICS_PORT', v: puertoDe('DASHBOARD_METRICS_PORT') },
    { n: 'DASHBOARD_DB_HOSTS', v: (c) => c.ipPriv || null },
    { n: 'DASHBOARD_CACHE_NODES', v: (c) => `${c.ipPriv}:${puertoDe('DASHBOARD_CACHE_PORT')(c)}` },
    { n: 'DASHBOARD_DECIMAL_CHR', v: ',' },
    { n: 'DASHBOARD_THOUSANDS_CHR', v: '.' },
    { n: 'DASHBOARD_CURRENCY_PREFIX', v: '$' },
    { n: 'DASHBOARD_CURRENCY_SUFIX', v: 'CRC' },
    { n: 'DASHBOARD_GROUPING_NUMBER', v: '3' },
    { n: 'DASHBOARD_GRACE_PERIOD', v: '300' },
    { n: 'DASHBOARD_WORKER_AMOUNT', v: '5' },
    { n: 'DASHBOARD_WORKER_CONNECTIONS_AMOUNT', v: '4' },
    { n: 'KSHSAD', v: 'G4LwiYCLtwO1c5my/FBceJHWoDKg/eHncZiMaOoxz/XPnGM5kPwe5967' },
    { n: 'DASHBOARD_WEBSITE_ID', v: '9' },
    { n: 'DASHBOARD_REVERSE_PROXY_PREFIX', v: '' },
    { n: 'DASHBOARD_CERT', v: wildcardCrt },
    { n: 'DASHBOARD_KEY', v: wildcardKey },
    { n: 'DASHBOARD_SUBNET', v: subredDe('DASHBOARD_SUBNET') },
    { n: 'DASHBOARD_CPU_LIMIT', v: '2' },
    { n: 'DASHBOARD_MEM_LIMIT', v: '3072m' },
  ] },
];

/** Plantilla .envPublic (servidor público) — defaults no productivos + inyección de actos 2 y 5 */
export const ENV_PUB: SeccionEnv[] = [
  { t: 'Common', vars: [
    { n: 'IS_HA', v: 'N' },
    { n: 'IS_HA_MASTER', v: 'N' },
    { n: 'LANGUAGE', v: 'es' },
    { n: 'PROJECT_NAME', v: (c) => c.proyecto || null },
    { n: 'BUSINESS_GROUPS', v: businessGroups },
    { n: 'SSL_DIR', v: sslDir },
    { n: 'CA_CERT', v: caCrt },
    { n: 'CA_OPEN', v: '' },
    { n: 'PRIVATE_HOST', v: (c) => c.ipPriv || null },
    { n: 'PUBLIC_HOST', v: (c) => c.ipPub || null },
    { n: 'PUBLIC_URL_REVERSE_PROXY', v: '' },
    { n: 'AMEHCS', v: (c) => c.esquema || null },
    { n: 'CNYSP', v: '#SYNCHRONIZER_USER$2002' },
    { n: 'REVRESPPAP', v: 'app_s3rv3r' },
    { n: 'IMRP', v: 'M0n1t0r3o' },
    { n: 'SYNC_JMEMORY_MIN', v: '512m' },
    { n: 'SYNC_JMEMORY_MAX', v: '512m' },
  ] },
  { t: 'Logs', vars: [
    { n: 'LOGS_MAXDAYS', v: '-7' },
    { n: 'LOGS_SIZE', v: '-1GB' },
    { n: 'LOGS_MANAGEMENT_URL', v: 'http://10.60.70.113:3010/loki/api/v1/push' },
    { n: 'LOGS_MANAGEMENT_CA', v: caCrt },
    { n: 'LOGSCOLLECTOR_CERT', v: wildcardCrt },
    { n: 'LOGSCOLLECTOR_KEY', v: wildcardKey },
  ] },
  { t: 'Secrets', vars: [
    { n: 'LATROPAOC', v: '' },
    { n: 'LATROPAOS', v: '' },
    { n: 'TGMDROAOC', v: '' },
    { n: 'TGMDROAOS', v: '' },
    { n: 'TNIAOC', v: '' },
    { n: 'TNIAOS', v: '' },
    { n: 'TAHCAOC', v: '' },
    { n: 'TAHCAOS', v: '' },
    { n: 'FITONAOC', v: '' },
    { n: 'FITONAOS', v: '' },
    { n: 'BUPYEKWP', v: 'ch4ng3!t_SyNc2024' },
  ] },
  { t: 'Database', vars: [
    { n: 'DB_HOST', v: (c) => c.ipBd || null },
    { n: 'DB_PORT', v: (c) => c.puertoBd || null },
    { n: 'DB_INSTANCE', v: (c) => c.instancia || null },
    { n: 'DB_TID', v: '1' },
  ] },
  { t: '01_Cache', vars: [
    { n: 'CACHE_PORT', v: puertoDe('CACHE_PORT') },
    { n: 'EHCACP', v: '' },
    { n: 'CACHE_SENTINEL_NODE_LIST', v: '' },
  ] },
  { t: '02_QueuesApp', vars: [
    { n: 'QUEUESAPP_URL', v: (c) => `${c.ipPriv}:${puertoDe('QUEUESAPP_PORT')(c)}` },
  ] },
  { t: '03_Application', vars: [
    { n: 'APP_URL', v: (c) => `${c.fqdnPriv}:${puertoDe('APP_PORT')(c)}` },
  ] },
  { t: '06_QueuesInt', vars: [
    { n: 'QUEUESINT_URL', v: (c) => `${c.ipPriv}:${puertoDe('QUEUESINT_PORT')(c)}` },
  ] },
  { t: '10_Portal', vars: [
    { n: 'PORTAL_WEBSITE_ID', v: '6' },
    { n: 'PORTAL_PORT', v: puertoDe('PORTAL_PORT') },
    { n: 'PORTAL_JMX_PORT', v: puertoDe('PORTAL_JMX_PORT') },
    { n: 'PORTAL_URL', v: (c) => `${c.fqdnPub}:${puertoDe('PORTAL_PORT')(c)}` },
    { n: 'PORTAL_CERT', v: wildcardCrt },
    { n: 'PORTAL_KEY', v: wildcardKey },
    { n: 'PORTAL_JMEMORY_MIN', v: '360m' },
    { n: 'PORTAL_JMEMORY_MAX', v: '360m' },
    { n: 'PORTAL_MAX_THREADS', v: '100' },
    { n: 'PORTAL_SUBNET', v: subredDe('PORTAL_SUBNET') },
    { n: 'PORTAL_CPU_LIMIT', v: '1' },
    { n: 'PORTAL_MEM_LIMIT', v: '1024m' },
    { n: 'PORTAL_GRACE_PERIOD', v: '300' },
  ] },
  { t: '11_OrderManagement', vars: [
    { n: 'ORDERSMGT_WEBSITE_ID', v: '7' },
    { n: 'ORDERSMGT_PORT', v: puertoDe('ORDERSMGT_PORT') },
    { n: 'ORDERSMGT_JMX_PORT', v: puertoDe('ORDERSMGT_JMX_PORT') },
    { n: 'ORDERSMGT_INT_URL', v: (c) => `${c.fqdnPub}:${puertoDe('ORDERSMGT_PORT')(c)}` },
    { n: 'ORDERSMGT_EXT_URL', v: (c) => `${c.aliasExt}:${puertoDe('ORDERSMGT_PORT')(c)}` },
    { n: 'ORDERSMGT_CERT', v: wildcardCrt },
    { n: 'ORDERSMGT_KEY', v: wildcardKey },
    { n: 'ORDERSMGT_JMEMORY_MIN', v: '720m' },
    { n: 'ORDERSMGT_JMEMORY_MAX', v: '720m' },
    { n: 'ORDERSMGT_SUBNET', v: subredDe('ORDERSMGT_SUBNET') },
    { n: 'ORDERSMGT_CPU_LIMIT', v: '1' },
    { n: 'ORDERSMGT_MEM_LIMIT', v: '1433m' },
    { n: 'ORDERSMGT_GRACE_PERIOD', v: '300' },
  ] },
  { t: '12_Integration', vars: [
    { n: 'INT_WEBSITE_ID', v: '5' },
    { n: 'INT_PORT', v: puertoDe('INT_PORT') },
    { n: 'INT_METRICS_PORT', v: puertoDe('INT_METRICS_PORT') },
    { n: 'INT_JMX_PORT', v: puertoDe('INT_JMX_PORT') },
    { n: 'INT_CERT', v: wildcardCrt },
    { n: 'INT_KEY', v: wildcardKey },
    { n: 'INT_JMEMORY_MIN', v: '1024m' },
    { n: 'INT_JMEMORY_MAX', v: '1024m' },
    { n: 'INT_BROKER_MAX_CONNE', v: '100' },
    { n: 'INT_BROKER_TIME_OUT', v: '2000' },
    { n: 'INT_BROKER_MQ_CNSMR', v: '10' },
    { n: 'INT_BROKER_ORA_CNSMR', v: '5' },
    { n: 'INT_FILE_CNSMR', v: '3' },
    { n: 'INT_FILE_REDELIVERY_DELAY', v: '6000' },
    { n: 'INT_FILE_MAX_REDELIVERIES', v: '3' },
    { n: 'INT_CAMEL_CNSMR', v: '1' },
    { n: 'INT_BULK_INTEGRATION_CNSMR', v: '1' },
    { n: 'INT_DB_MAX_POOL', v: '20' },
    { n: 'INT_DB_MIN_POOL', v: '10' },
    { n: 'INT_SUBNET', v: subredDe('INT_SUBNET') },
    { n: 'INT_CPU_LIMIT', v: '2' },
    { n: 'INT_MEM_LIMIT', v: '2048m' },
    { n: 'INT_GRACE_PERIOD', v: '300' },
  ] },
  { t: '13_Chat', vars: [
    { n: 'CHAT_WEBSITE_ID', v: '3' },
    { n: 'CHAT_PORT', v: puertoDe('CHAT_PORT') },
    { n: 'CHAT_CERT', v: wildcardCrt },
    { n: 'CHAT_KEY', v: wildcardKey },
    { n: 'CHAT_SUBNET', v: subredDe('CHAT_SUBNET') },
    { n: 'CHAT_CPU_LIMIT', v: '0.5' },
    { n: 'CHAT_MEM_LIMIT', v: '256m' },
    { n: 'CHAT_GRACE_PERIOD', v: '300' },
  ] },
  { t: '14_Notifications', vars: [
    { n: 'NOTIF_WEBSITE_ID', v: '2' },
    { n: 'NOTIF_PORT', v: puertoDe('NOTIF_PORT') },
    { n: 'NOTIF_PORT_REST', v: puertoDe('NOTIF_PORT_REST') },
    { n: 'NOTIF_CERT', v: wildcardCrt },
    { n: 'NOTIF_KEY', v: wildcardKey },
    { n: 'NOTIF_SUBNET', v: subredDe('NOTIF_SUBNET') },
    { n: 'NOTIF_CPU_LIMIT', v: '0.5' },
    { n: 'NOTIF_MEM_LIMIT', v: '256m' },
    { n: 'NOTIF_GRACE_PERIOD', v: '300' },
  ] },
  { t: '15_LogsCollectorPub', vars: [
    { n: 'LOGSPUB_SUBNET', v: subredDe('LOGSPUB_SUBNET') },
    { n: 'LOGSPUB_CPU_LIMIT', v: '1' },
    { n: 'LOGSPUB_MEM_LIMIT', v: '256m' },
  ] },
];

/** Clasificación de un valor para el coloreado: iny (inyectado) | def (default) | ph (placeholder) */
export function clasificar(v: ValorEnv | undefined, c: CtxEnv): { txt: string; cls: 'iny' | 'def' | 'ph' } {
  if (v === undefined) return { txt: 'placeholder', cls: 'ph' };
  if (typeof v === 'string') return { txt: v, cls: 'def' };
  const r = v(c);
  if (r === null) return { txt: 'placeholder', cls: 'ph' };
  return { txt: r, cls: 'iny' };
}
