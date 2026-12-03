/** Tipos compartidos del storyboard de despliegue Smartflex 8.59 */

/** Fuente de la descripción de un contenedor */
export type Fuente = 'arq' | 'ig' | 'usr' | 'gap';

export interface FuenteInfo {
  cls: Fuente;
  txt: string;
}

export const FUENTES: Record<Fuente, FuenteInfo> = {
  arq: { cls: 'arq', txt: 'documento de arquitectura tecnológica' },
  ig: { cls: 'ig', txt: 'IG_21 · apartado 7' },
  usr: { cls: 'usr', txt: 'definición del usuario · descripción mínima' },
  gap: { cls: 'usr', txt: 'sin descripción en las fuentes' },
};

export interface Contenedor {
  /** nombre técnico del contenedor */
  c: string;
  /** nombre funcional del servicio */
  s: string;
  /** fuente de la descripción */
  src: Fuente;
  /** descripción funcional */
  d: string;
  /** imagen .zip */
  img: string;
  /** subdirectorio de certificado */
  cert: string;
}

export type ZonaKey = 'priv' | 'pub' | 'bd';

export interface Zona {
  k: ZonaKey;
  t: string;
  z: string;
  desc: string;
}

export interface HostCont {
  n: string;
  p: number;
}

export interface Host {
  k: 'priv' | 'pub';
  t: string;
  fqdn: string;
  alias: string;
  ip: string;
  conts: HostCont[];
  /** Filas de nombres de la tarjeta: [etiqueta, valor] */
  nombres: Array<[string, string]>;
}

export interface CertDir {
  d: string;
  s: string;
  f: string[];
}

export interface CertFile {
  f: string;
  t: string;
  pub: boolean;
  d: string;
}

/** [servidor, servicio, variable .env, puertos por ambiente A1..A5] */
export type FilaPuerto = ['priv' | 'pub', string, string, number[]];

/** [servidor, servicio, variable .env, subredes por ambiente A1..A5] */
export type FilaSubred = ['priv' | 'pub', string, string, string[]];

export type RepoTipo = 'Archivo Zip' | 'Archivo YML' | 'Archivo ENVPUB' | 'Archivo ENVPRI';

export interface RepoFile {
  n: string;
  sz: string;
  srv: 'privado' | 'público' | 'HA';
  t: RepoTipo;
}

export interface NavItem {
  n: string;
  up?: boolean;
  dir?: boolean;
  file?: boolean;
  tipo?: RepoTipo;
  sz?: string;
  go?: string;
}

export interface NavNode {
  path: string;
  crumb: string;
  items: NavItem[];
}

export interface Entidad {
  id: string;
  badge: 'd' | 'u';
  badgeTxt: string;
  head: string[];
  rows: string[][];
  cls: string[];
  nota: string;
}

/** Estado de documentación de un acto: doc=verde, par=ámbar, gap=rojo */
export type Status = 'doc' | 'par' | 'gap';

/** Argumento de subpaso: índice numérico o clave de vista */
export type SubArg = number | string;

export interface SubStep {
  l: string;
  a?: SubArg;
}

/** Línea de terminal: [texto, clase] */
export type TerminalLine = [string, string];

/** Fila de tabla de detalle: clases CSS opcionales por columna */
export type TablaRow = string[];

export interface TablaPropsData {
  head: string[];
  rows: TablaRow[];
  cls?: string[];
}
