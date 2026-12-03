# Storyboard · Despliegue Smartflex 8.59

Presentación interactiva de 11 actos sobre el despliegue de Smartflex 8.59 en contenedores Docker, migrada desde un único archivo HTML/CSS/JavaScript a una arquitectura React + TypeScript con Vite.

## Actos

1. Arquitectura de contenedores (servidores privado, público y base de datos)
2. FQDN, alias, certificados, TLS, subredes y puertos
3. Descarga de imágenes (portal del repositorio)
4. Carga de imágenes al Docker (`unzip` + `docker load`)
5. Archivos y certificados SSL/TLS
6. Configuración de variables `.env`
7. Subir servicios (`docker compose up -d`)
8. Validación de arranque (`docker ps`)
9. Entidades de configuración en base de datos (`GE_HOST`, `SA_TENANT`, `GE_WEBSITES`, `GE_PARAMETER`)
10. Ejecución de la sincronización (`ST_BOSyncWebsite`)
11. Licenciamiento y primer acceso

Cada acto incluye subpasos navegables, animaciones escalonadas y un panel de detalle documental. La leyenda de la barra lateral indica el estado de documentación: verde = documentado, ámbar = parcial, rojo = no documentado.

## Arquitectura

```
src/
├── App.tsx                    # Reproductor: navegación, autoplay, progreso, modo presentación
├── main.tsx                   # Punto de entrada
├── styles/
│   └── storyboard.css         # CSS portado del original (tema oscuro)
├── data/
│   ├── tipos.ts               # Tipos compartidos
│   ├── actos.ts               # Definición de los 11 actos (render + detalle)
│   ├── arquitectura.ts        # Contenedores y zonas (acto 1)
│   ├── red.ts                 # Hosts, certificados, TLS, puertos y subredes (acto 2)
│   ├── descarga.ts            # Repositorio y árbol de navegación (acto 3)
│   └── entidades.ts           # Entidades BD, identificadores y URL (actos 9-11)
└── components/
    ├── layout.tsx             # Rail de actos, subpasos y panel de detalle
    ├── ui.tsx                 # Primitivas: Pop, TablaDet, chips, animaciones
    └── acts/
        ├── Acto1Arquitectura.tsx
        ├── Acto2Red.tsx
        ├── Acto3Descarga.tsx
        ├── ActosProceso.tsx   # Actos 4-8
        ├── DetallesProceso.tsx
        ├── Acto9Entidades.tsx # Actos 9-10
        └── Acto11Licencia.tsx
```

## Requisitos

- Node.js 22 (se usó una instalación portable en `%LOCALAPPDATA%\Programs\nodejs-portable`; añádela al `PATH` si no está global)

## Comandos

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo (http://localhost:5173)
npm run build    # compilación de producción (tsc -b && vite build)
npm run preview  # previsualizar la compilación
npm run lint     # oxlint
```

## Referencia

El archivo `storyboard-original.html` se conserva en la raíz como referencia de la versión monolítica original.
