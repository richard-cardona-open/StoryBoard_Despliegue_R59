import { createElement } from 'react';
import type { ComponentType } from 'react';
import type { Status, SubArg } from './tipos';
import { Acto1Arquitectura, DetalleArquitectura } from '../components/acts/Acto1Arquitectura';
import {
  Acto2Red,
  DetalleFqdn,
  DetalleServArchivos,
  DetallePuertos,
  DetalleSubredes,
} from '../components/acts/Acto2Red';
import { Acto3Descarga, DetalleAuth, DetalleDownload } from '../components/acts/Acto3Descarga';
import {
  DetalleArchivos,
  DetalleCarga,
  DetalleCompose,
  DetalleEnv,
  DetallePs,
} from '../components/acts/DetallesProceso';
import {
  Acto4Carga,
  Acto5Archivos,
  Acto6Env,
  Acto7Compose,
  Acto8Ps,
} from '../components/acts/ActosProceso';
import { Acto9Entidades, DetalleEntidades } from '../components/acts/Acto9Entidades';
import { Acto10Sync, DetalleSync } from '../components/acts/Acto9Entidades';
import { Acto11Licencia, DetalleLicencia } from '../components/acts/Acto11Licencia';

export interface SubStepDef {
  l: string;
  a?: SubArg;
}

export interface Acto {
  n: number;
  title: string;
  sec: string;
  status: Status;
  desc: string;
  subs: SubStepDef[];
  gap: string;
  Render: ComponentType<{ sel?: SubArg; onSel?: (a?: SubArg) => void }>;
  Detail: ComponentType<{ sub?: SubArg }>;
  def?: SubArg;
}

/** Detalle del acto 2: cambia según el subpaso activo */
function DetalleRed({ sub }: { sub?: SubArg }) {
  const C =
    sub === 'subnets' ? DetalleSubredes :
    sub === 'ports' ? DetallePuertos :
    sub === 'files' ? DetalleServArchivos : DetalleFqdn;
  return createElement(C);
}

/** Detalle del acto 3: cambia según el subpaso activo */
function DetalleDescarga({ sub }: { sub?: SubArg }) {
  return createElement(sub === 'download' ? DetalleDownload : DetalleAuth);
}

export const ACTS: Acto[] = [
  {
    n: 1, title: 'Arquitectura de contenedores', sec: '3.1 · 3.2 · 3.3 · 5.4.1', status: 'doc',
    desc: 'Toca un contenedor para ver su información y animar los flujos que genera; vuelve a tocarlo para detener la animación. Puedes activar varios contenedores a la vez.',
    subs: [],
    gap: '',
    Render: Acto1Arquitectura, Detail: DetalleArquitectura, def: 0,
  },
  {
    n: 2, title: 'Requisitos de comunicación y servidor de archivos', sec: '5.2 · 6.1 · red', status: 'doc',
    desc: 'Antes de tocar los compose se define el direccionamiento completo: alias y FQDN resolubles, certificados wildcard replicados por servicio, las subredes /30 por ambiente, el estándar de puertos y el servidor de archivos SFTP que aloja el paquete de despliegue.',
    subs: [
      { l: 'FQDN y alias', a: 'fqdn' },
      { l: 'Subredes', a: 'subnets' }, { l: 'Puertos', a: 'ports' },
      { l: 'Servidor de archivos', a: 'files' },
    ],
    gap: '',
    Render: Acto2Red, Detail: DetalleRed, def: 'fqdn',
  },
  {
    n: 3, title: 'Descarga de imágenes', sec: '4.1', status: 'doc',
    desc: 'Se inicia sesión en el repositorio y se navega por las carpetas hasta la ruta final, donde se descargan las imágenes y los archivos de configuración.',
    subs: [{ l: 'Autenticación', a: 'auth' }, { l: 'Descargar', a: 'download' }],
    gap: '',
    Render: Acto3Descarga, Detail: DetalleDescarga, def: 'auth',
  },
  {
    n: 4, title: 'Carga de imágenes al Docker', sec: '4.2', status: 'doc',
    desc: 'Por cada archivo: descomprimir el .zip para obtener el .tar y cargarlo al motor Docker del servidor.',
    subs: [{ l: 'unzip' }, { l: 'docker load' }, { l: 'Verificar' }],
    gap: '',
    Render: Acto4Carga, Detail: DetalleCarga,
  },
  {
    n: 5, title: 'Archivos y certificados SSL/TLS', sec: '5.1 · 5.2', status: 'doc',
    desc: 'Con los datos ejemplo se arma la estructura de directorios de certificados en los servidores privado y público: un subdirectorio por servicio con el par wildcard y la CA.',
    subs: [],
    gap: '',
    Render: Acto5Archivos, Detail: DetalleArchivos,
  },
  {
    n: 6, title: 'Configuración de variables .env', sec: '5.3 · 6', status: 'doc',
    desc: '.envPrivate se aloja en el privado y .envPublic en el público, ambos renombrados a .env en la misma ruta del compose.',
    subs: [{ l: '.envPrivate', a: 'priv' }, { l: '.envPublic', a: 'pub' }],
    gap: '',
    def: 'priv',
    Render: Acto6Env, Detail: DetalleEnv,
  },
  {
    n: 7, title: 'Subir servicios', sec: '5.4 · 7.3.3', status: 'doc',
    desc: 'Dos comandos, uno por servidor, con nombreCompose según la convención proyecto_instancia_esquema_priv / _pub.',
    subs: [{ l: 'Identificador' }, { l: 'up privado' }, { l: 'up público' }, { l: 'Verificar stack' }],
    gap: '',
    Render: Acto7Compose, Detail: DetalleCompose,
  },
  {
    n: 8, title: 'Validación de arranque', sec: '5.4.1', status: 'doc',
    desc: 'docker ps --format confirma nueve contenedores en el privado y seis en el público, todos en up (healthy).',
    subs: [{ l: 'docker ps' }, { l: 'Privado 9', a: 0 }, { l: 'Público 6', a: 1 }, { l: 'Todos healthy' }],
    gap: '',
    Render: Acto8Ps, Detail: DetallePs, def: 0,
  },
  {
    n: 9, title: 'Entidades de configuración en base de datos', sec: '5.6.1 · ejemplo', status: 'doc',
    desc: 'Cuatro entidades: GE_HOST, SA_TENANT, GE_WEBSITES y GE_PARAMETER. Haz clic en cada pestaña para ver su contenido.',
    subs: [{ l: 'GE_HOST', a: 0 }, { l: 'SA_TENANT', a: 1 }, { l: 'GE_WEBSITES', a: 2 }, { l: 'GE_PARAMETER', a: 3 }],
    gap: '',
    Render: Acto9Entidades, Detail: DetalleEntidades, def: 2,
  },
  {
    n: 10, title: 'Ejecución de la sincronización', sec: '5.6.2', status: 'doc',
    desc: 'Se envía la orden para alojar los componentes de los servicios con ST_BOSyncWebsite.InitSyncWebsite por cada idServicio.',
    subs: [{ l: 'SetWaitTime' }, { l: '8 ejecuciones' }, { l: 'Verificar LAST_SYNC' }],
    gap: '',
    Render: Acto10Sync, Detail: DetalleSync,
  },
  {
    n: 11, title: 'Licenciamiento y primer acceso', sec: 'procedimiento del usuario', status: 'doc',
    desc: 'Se abre la URL de Smartflex en el servidor privado, se inicia sesión con el usuario admisecs y se ingresa la licencia de 4 dígitos para habilitar el ambiente.',
    subs: [
      { l: 'Abrir URL', a: 'login' }, { l: 'Login', a: 'login' }, { l: 'Menú', a: 'modo' },
      { l: 'Licencia', a: 'licencia' }, { l: 'Acceso', a: 'inicio' },
    ],
    gap: '',
    Render: Acto11Licencia, Detail: DetalleLicencia, def: 'login',
  },
];
