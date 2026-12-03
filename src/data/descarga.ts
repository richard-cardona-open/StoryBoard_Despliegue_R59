import type { NavNode, RepoFile, RepoTipo } from './tipos';

/** Inventario del repositorio de descargas (acto 3) */
export const REPO: RepoFile[] = [
  { n: 'openintl_searchengine.zip', sz: '1337 MB', srv: 'privado', t: 'Archivo Zip' },
  { n: 'openintl_queuesint.zip', sz: '390 MB', srv: 'privado', t: 'Archivo Zip' },
  { n: 'openintl_queuesapp.zip', sz: '391 MB', srv: 'privado', t: 'Archivo Zip' },
  { n: 'openintl_portal.zip', sz: '855 MB', srv: 'público', t: 'Archivo Zip' },
  { n: 'openintl_ordersmanagement.zip', sz: '782 MB', srv: 'público', t: 'Archivo Zip' },
  { n: 'openintl_notifications.zip', sz: '494 MB', srv: 'público', t: 'Archivo Zip' },
  { n: 'openintl_logscollectorpub.zip', sz: '204 MB', srv: 'público', t: 'Archivo Zip' },
  { n: 'openintl_logscollectorpriv.zip', sz: '204 MB', srv: 'privado', t: 'Archivo Zip' },
  { n: 'openintl_integration.zip', sz: '709 MB', srv: 'público', t: 'Archivo Zip' },
  { n: 'openintl_dashboarddbmanager.zip', sz: '58 MB', srv: 'HA', t: 'Archivo Zip' },
  { n: 'openintl_dashboarddb.zip', sz: '451 MB', srv: 'privado', t: 'Archivo Zip' },
  { n: 'openintl_dashboardcache.zip', sz: '113 MB', srv: 'privado', t: 'Archivo Zip' },
  { n: 'openintl_dashboard.zip', sz: '1389 MB', srv: 'privado', t: 'Archivo Zip' },
  { n: 'openintl_chat.zip', sz: '567 MB', srv: 'público', t: 'Archivo Zip' },
  { n: 'openintl_cache.zip', sz: '113 MB', srv: 'privado', t: 'Archivo Zip' },
  { n: 'openintl_application.zip', sz: '1071 MB', srv: 'privado', t: 'Archivo Zip' },
  { n: 'composePublicVM.yml', sz: '0 MB', srv: 'público', t: 'Archivo YML' },
  { n: 'composePrivateVM.yml', sz: '0 MB', srv: 'privado', t: 'Archivo YML' },
  { n: '.envPublic', sz: '0 MB', srv: 'público', t: 'Archivo ENVPUB' },
  { n: '.envPrivate', sz: '0 MB', srv: 'privado', t: 'Archivo ENVPRI' },
];

export const FECHA = '2026-10-30';

/** Árbol de navegación del portal de descargas (acto 3 · autenticación) */
export const NAV: Record<string, NavNode> = {
  root: {
    path: '/',
    crumb: 'root /',
    items: [
      { n: 'Arriba..', up: true, go: 'root' },
      { n: '8.00.000', dir: true, go: '8.00.000' },
      { n: 'Custom', dir: true },
      { n: '7.08.022', dir: true },
    ],
  },
  '8.00.000': {
    path: '/8.00.000',
    crumb: 'root / 8.00.000',
    items: [
      { n: 'Arriba..', up: true, go: 'root' },
      { n: 'Containers', dir: true, go: '8.00.000/Containers' },
    ],
  },
  '8.00.000/Containers': {
    path: '/8.00.000/Containers',
    crumb: 'root / 8.00.000 /Containers',
    items: [
      { n: 'Arriba..', up: true, go: '8.00.000' },
      { n: '8.59.1', dir: true },
      { n: '8.59.0', dir: true, go: '8.00.000/Containers/8.59.0' },
      { n: '8.58.6', dir: true },
      { n: '8.58.0', dir: true },
    ],
  },
  '8.00.000/Containers/8.59.0': {
    path: '/8.00.000/Containers/8.59.0',
    crumb: 'root / 8.00.000 /Containers /8.59.0',
    items: [
      { n: 'Arriba..', up: true, go: '8.00.000/Containers' },
      ...REPO.map((f) => ({ n: f.n, file: true, tipo: f.t as RepoTipo, sz: f.sz })),
    ],
  },
};
