# Exfil Atlas

**Plan. Loot. Extract.** Aplicación comunitaria no oficial para Escape from Tarkov. Proyecto de fans para fans, sin relación con Battlestate Games.

La entrega de desarrollo v0.1.0 permite sincronizar y consultar misiones por modalidad desde Android. Incluye búsqueda en español e inglés, filtros y detalle. No registra progreso. Ver [estado técnico](docs/PROGRESS.md) antes de instalar.

## Ejecutar en Android

Usa Node 24, npm 11 y Git. Instala [Android Studio y el entorno de Expo](https://docs.expo.dev/get-started/set-up-your-environment/) con JDK 17, Android SDK, Platform Tools y un emulador o teléfono con depuración USB autorizada. Configura ANDROID_HOME y agrega platform-tools al PATH. Desde la raíz del proyecto ejecuta

```sh
cd apps/mobile
npm ci
adb devices
npm run android
```

El dispositivo debe aparecer como device. Expo genera el proyecto nativo, instala el development build y levanta Metro. Acepta las licencias del SDK en Android Studio si Gradle lo solicita. Para sesiones posteriores usa `npm start` y abre Exfil Atlas. Recompila si cambian plugins o dependencias nativas.

1. Elige PvP Zone, PvE Zone o PvP Season en la barra inferior. Pulsa Sincronizar con internet. Cada modalidad requiere su propia descarga.
2. Busca Private Club o Club Privado. Filtra por Skier y Customs. Abre el detalle y alterna ES/EN. El enlace a la wiki requiere internet.
3. Para comprobar arranque sin Metro instala una compilación local con `npx expo run:android --variant release`. Después de sincronizar, cierra la app, activa modo avión y abre de nuevo. Consulta la misma misión y comprueba que una sincronización fallida conserva el catálogo. Esta compilación local no es un artefacto de distribución.

## Controles desde apps/mobile

```sh
npm run lint
npm run typecheck
npm test
npm run test:offline
npm run bundle
```

`npm run test:live` usa la API pública desde una terminal POSIX. En PowerShell ejecuta `$env:LIVE_ATLAS="1"` seguido de `node tests/offline.mjs`. La suite de integración utiliza una base temporal de SQLite en Node. Consulta [pruebas](docs/TESTING.md), [contratos](docs/API_CONTRACTS.md), [fuentes](docs/DATA_SOURCES.md), [arquitectura](docs/ARCHITECTURE.md) y [hoja de ruta](docs/ROADMAP.md).

El código y los datos externos tienen procedencia distinta. Queda pendiente la elección de licencia del proyecto para su distribución pública.
