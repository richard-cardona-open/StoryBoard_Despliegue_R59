import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { HOSTS, PORTS, SUBNETS, calcularSubredes, esRangoValido } from '../data/red';
import type { Host } from '../data/tipos';

/** Datos ejemplo editables que alimentan el árbol, el .env y el servidor de archivos */
export type DatoEjemploK =
  | 'instancia'
  | 'proyecto'
  | 'esquema'
  | 'dominio'
  | 'ipBd'
  | 'puertoBd'
  | 'sftpHost'
  | 'sftpUser'
  | 'sftpPwd'
  | 'sftpBaseDir';

interface HostsCtx {
  /** Estado compartido de los hosts (editable en el acto 2) */
  hosts: Host[];
  /** Actualiza una fila de nombre editable; la primera alimenta las URLs de otros actos */
  actualizarNombre: (k: Host['k'], fila: number, valor: string) => void;
  /** Actualiza la IP del host (alimenta PRIVATE_HOST/PUBLIC_HOST del .env) */
  actualizarIp: (k: Host['k'], valor: string) => void;
  /** FQDN efectivo del servidor privado (primer nombre antes de " / ") */
  fqdnPriv: string;
  /** FQDN efectivo del servidor público */
  fqdnPub: string;
  /** Alias externo del servidor público (segundo nombre) */
  aliasExt: string;
  /** IP del servidor privado (editable en el acto 2) */
  ipPriv: string;
  /** IP del servidor público (editable en el acto 2) */
  ipPub: string;
  /** Datos ejemplo editables del acto 5 */
  instancia: string;
  proyecto: string;
  esquema: string;
  dominio: string;
  /** IP del servidor de base de datos (acto 5) → DB_HOST */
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
  /** Actualiza un dato ejemplo del acto 5 */
  actualizarDato: (k: DatoEjemploK, valor: string) => void;
  /** Ambiente seleccionado (0..4 = A1..A5) para puertos y subredes */
  ambiente: number;
  setAmbiente: (i: number) => void;
  /** Rango base editable de las subredes (acto 2 · subredes) */
  rangoBase: string;
  setRangoBase: (v: string) => void;
  /** Puerto estándar de una variable .env para el ambiente seleccionado */
  puerto: (nombre: string) => string | null;
  /** Subred estándar de una variable .env para el ambiente seleccionado */
  subred: (nombre: string) => string | null;
}

const Ctx = createContext<HostsCtx | null>(null);

const iniciales = (): Host[] =>
  HOSTS.map((h) => ({ ...h, nombres: h.nombres.map((n) => [...n] as [string, string]) }));

/**
 * Normalización al escribir los datos ejemplo:
 * instancia/proyecto/esquema siempre en mayúsculas y dominio siempre en minúsculas.
 */
const normalizarDato = (k: DatoEjemploK, valor: string): string => {
  if (k === 'instancia' || k === 'proyecto' || k === 'esquema') return valor.toUpperCase();
  if (k === 'dominio') return valor.toLowerCase();
  return valor;
};

export function HostsProvider({ children }: { children: ReactNode }) {
  const [hosts, setHosts] = useState<Host[]>(iniciales);
  const [datos, setDatos] = useState<Record<DatoEjemploK, string>>({
    instancia: 'SFO80I01',
    proyecto: 'SFO80I01',
    esquema: 'OPEN',
    dominio: 'empresa.com',
    ipBd: '10.0.2.15',
    puertoBd: '1521',
    sftpHost: '',
    sftpUser: '',
    sftpPwd: '',
    sftpBaseDir: '',
  });
  const [ambiente, setAmbiente] = useState(0);
  const [rangoBase, setRangoBase] = useState('10.10.240.0/23');

  const subredes = useMemo(
    () => (esRangoValido(rangoBase) ? calcularSubredes(rangoBase) : SUBNETS),
    [rangoBase],
  );

  const actualizarNombre = (k: Host['k'], fila: number, valor: string) => {
    const v = valor.toLowerCase();
    setHosts((prev) =>
      prev.map((h) => {
        if (h.k !== k) return h;
        const nombres = h.nombres.map((n, i) =>
          i === fila ? ([n[0], v] as [string, string]) : n,
        );
        const fqdn = fila === 0 ? v.split('/')[0].trim() || h.fqdn : h.fqdn;
        return { ...h, nombres, fqdn };
      }),
    );
  };

  const actualizarDato = (k: DatoEjemploK, valor: string) =>
    setDatos((prev) => ({ ...prev, [k]: normalizarDato(k, valor) }));

  const actualizarIp = (k: Host['k'], valor: string) =>
    setHosts((prev) => prev.map((h) => (h.k === k ? { ...h, ip: valor } : h)));

  const priv = hosts.find((h) => h.k === 'priv');
  const pub = hosts.find((h) => h.k === 'pub');
  const fqdnPriv = priv?.fqdn ?? '';
  const fqdnPub = pub?.fqdn ?? '';
  const aliasExt = pub?.nombres[1]?.[1] ?? '';

  const puerto = (nombre: string): string | null => {
    const f = PORTS.find((p) => p[2] === nombre);
    return f ? String(f[3][ambiente]) : null;
  };

  const subred = (nombre: string): string | null => {
    const f = subredes.find((s) => s[2] === nombre);
    return f ? f[3][ambiente] : null;
  };

  return (
    <Ctx.Provider
      value={{
        hosts,
        actualizarNombre,
        actualizarIp,
        fqdnPriv,
        fqdnPub,
        aliasExt,
        ipPriv: priv?.ip ?? '',
        ipPub: pub?.ip ?? '',
        instancia: datos.instancia,
        proyecto: datos.proyecto,
        esquema: datos.esquema,
        dominio: datos.dominio,
        ipBd: datos.ipBd,
        puertoBd: datos.puertoBd,
        sftpHost: datos.sftpHost,
        sftpUser: datos.sftpUser,
        sftpPwd: datos.sftpPwd,
        sftpBaseDir: datos.sftpBaseDir,
        actualizarDato,
        ambiente,
        setAmbiente,
        rangoBase,
        setRangoBase,
        puerto,
        subred,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useHosts(): HostsCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useHosts debe usarse dentro de HostsProvider');
  return ctx;
}
