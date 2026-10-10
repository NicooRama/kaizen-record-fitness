# Plan de modernización del frontend (client/)

Objetivo: rehacer `client/` desde cero con el stack de **stockear** y los diseños del proyecto
claude.ai/design **"Rediseño app de entrenamiento"** (`f6ac9b2f-…`). El front viejo no necesita
seguir funcionando.

Fuente de los diseños (leer con `DesignSync get_file`):
- Resúmenes con notas y opciones: `Rediseño Ejercicios`, `Rediseño Rutinas`,
  `Rediseño Entrenamientos`, `Rediseño Estáticos` (`.dc.html`).
- Pantallas (con variante `device=desktop|mobile`): `Listado`, `Filtros`, `Detalle`,
  `Formulario` (ejercicios) · `Rutinas Listado`, `Rutina Detalle`, `Rutina Datos`,
  `Rutina Dias` · `Entrenamientos Listado`, `Entrenamiento Nuevo`, `Entrenamiento Registro`,
  `Entrenamiento Detalle` · `Estaticos`.
- Los diseños usan **`@consus/react-ui` 5.0.10** (marca naranja `--consus-brand-*`, Roboto)
  vía `window.ConsusUI.*`: los componentes del diseño son los mismos que se importan en código.

## Estado (rama `frontend-redesign`)

- [x] Fase 0 — `client/` viejo movido a `client-legacy/`.
- [x] Fase 1 — esqueleto con el stack de stockear (tsc, build, jest y eslint en verde).
- [x] Fase 2 — shell (`AppSidebar`), auth sin redux, `RequireAuth`, statics (servicio + hooks), utils compartidos.
- [x] 3.1 — Autenticación (authapi, mismas claves de `localStorage` que el front viejo).
- [x] 3.2 — Ejercicios: listado 1a, filtros 2a, detalle 3b, formulario 4b.
- [x] (backend) campos opcionales: `sets[].weight`, `exercise.unit` / `tempo`, `day.restBetweenExercises` / `restBetweenRounds` (rutina y entrenamiento).
- [x] 3.3 — Rutinas: listado 4a, detalle 3a, formulario 2a + 1a/1c (drag & drop con `@dnd-kit`).
- [x] 3.4 — Entrenamientos: listado 3a (con vista previa), nuevo 4a, detalle 2a, registro 1a con autoguardado.
- [x] 3.6 — Estáticos (1a): tipos con conteo, agregar con aviso de duplicados, eliminar con "Deshacer", renombrar tipo, tipo nuevo.
- [x] 3.7 — Inicio (`Rediseño Home` 1a "Continuar y crear").
- [x] F4.1 — PWA: instalable, offline (ver + registrar con cola) y actualización automática.
- [x] F4 — títulos de página, sesión vencida, bugs de borrado, code-splitting, Node 22 en Docker/Vercel, `client-legacy/` borrado.
- [ ] 3.5 Corridas (en pausa por ahora).

Decisiones de F4:
- Títulos con `<title>` nativo de React 19 (`PageTitle`): "Rutinas · Kaizen Fitness", con el nombre de la entidad en los detalles. Se sacó `react-helmet-async`.
- Sesión vencida: un 401 a un pedido con token cierra la sesión, borra el caché y lleva a /ingresar con "Tu sesión venció"; al entrar vuelve a la pantalla donde estaba. La cola de días sin enviar se conserva (un 401 los deja en la cola) y se manda al volver a entrar.
- Al restaurar el caché del dispositivo se invalida todo: con `staleTime: Infinity` no se volvía a pedir nunca.
- Borrados: el detalle se saca del caché recién cuando la pantalla deja de usarlo (`removeQueryWhenUnused`), así no se vuelve a pedir; si el borrado falla, el modal se cierra y avisa.
- Code-splitting por pantalla (`lazyPage` + `Suspense`): el bundle inicial bajó de 1.846 kB a 471 kB. Si una pestaña vieja pide un archivo de una versión anterior (`vite:preloadError`), recarga una vez.
- Deploy: Docker con `node:22-alpine` (Vite 8 pide Node ≥ 20.19) y `engines.node: 22.x` en el `package.json` raíz para Vercel. En Vercel hay que cargar `ADMIN_USER_IDS` como variable de entorno.

Decisiones de PWA:
- Service worker de `vite-plugin-pwa` (`generateSW`): precachea la app; `autoUpdate` con `skipWaiting`/`clientsClaim` sin recargar la página: la versión nueva se ve en la próxima apertura o recarga.
- Datos offline: el caché de React Query se persiste en IndexedDB (`kaizen-fitness-cache`, 7 días, `PERSIST_BUSTER` para invalidarlo si cambia la API). Se borra al cerrar sesión.
- Registro offline: cada guardado de un día pasa por una cola en IndexedDB (`kaizen-fitness-outbox`, `trainings/dayOutbox.ts`): última versión por día, envíos en serie, timeout de 10 s. Sin señal queda "guardado en este dispositivo" y se manda al volver la conexión, al volver a la app o cada 30 s. Si el server lo rechaza (4xx/5xx) se descarta y avisa. Los entrenamientos que llegan del server se muestran con los días pendientes encima.
- Las demás mutaciones (crear, editar, borrar) no tienen cola: sin conexión fallan con su mensaje de error.
- "Instalar app" en el menú (sección App) solo si no está instalada y el navegador lo permite; en iPhone, `/instalar` explica Compartir → Agregar a inicio.
- Íconos: `logo192/512` (any) + `maskable-192/512` y `apple-touch-icon` generados del logo sobre blanco.

Decisiones de inicio:
- "Continuar" = el entrenamiento modificado más recientemente (esté en curso o no); muestra la semana del próximo día a registrar. Si la semana está completa, el botón es "Empezar semana N" (agrega la semana y abre su primer día).
- Cada día de la semana es un acceso directo a su registro.
- "Modificados recientemente": los 4 siguientes; "Ver todos" lleva al listado.
- "Rutinas usadas": las 3 últimas rutinas usadas que siguen existiendo; abren el formulario con la rutina elegida (`/entrenamientos/nuevo?rutina=<id>`) y el nombre propuesto.
- "Inicio" es el primer ítem de "Seguimiento" en el menú.

Decisiones de estáticos:
- Las escrituras aceptan la API key (scripts) o un usuario logueado en `ADMIN_USER_IDS` (server). Antes exigían solo la API key y el front nunca la mandaba: no se podía guardar nada.
- `GET /me` devuelve `isAdmin`; el menú "Backoffice" y la ruta /estaticos son solo para admins.
- Renombrar un tipo actualiza la copia del tipo que guarda cada valor.
- Eliminar: el valor desaparece al toque y el DELETE sale a los 6 s (o al salir); "Deshacer" solo cancela. Avisa cuántos ejercicios lo usan (lo conservan).

Decisiones de entrenamientos:
- Sin duración fija: "Semana X" y el avance de la semana actual. "En curso" = a la última semana le falta algún día y se usó en los últimos 30 días.
- Autoguardado del registro con `PATCH /trainings/:id/days/:dayIndex` (guarda un solo día). "Terminar día" guarda lo pendiente y vuelve al entrenamiento.
- "La última vez": el último día anterior del mismo entrenamiento; en la semana 1, el último registro de un entrenamiento anterior (historial del ejercicio).
- "+ Semana" usa la copia de la rutina guardada en el entrenamiento.
- Server: `date` en el día de entrenamiento (faltaba en el schema y se perdía) y `dayDate` en el historial del ejercicio.

Decisiones de rutinas:
- Objetivo: un solo valor (chips + "Otro" con texto libre).
- Unidad por ejercicio (reps / seg / min); la cantidad acepta `10`, `8-12` o `F`/`10F` y el `type` de cada serie se deriva al guardar.
- El nombre del día no se carga: sale de los grupos musculares de sus ejercicios.
- Editar una rutina del sistema crea una copia propia (`baseId`).
- Los estáticos se mandan reducidos a `{_id, name, type}` (el Joi del server rechaza `order`, `description` y timestamps).

Desvíos respecto del diseño en ejercicios:
- Orden "Último entreno" → "Más nuevos" (el listado no tiene la fecha del último entreno; haría falta un endpoint).
- Sin `MobileNavBar` todavía: en móvil la navegación es el drawer del `AppSidebar` y el alta es un `Fab`.
- "Ver todo" de las sesiones queda para el módulo de entrenamientos (historial por ejercicio).
- Se agregó la lista "Claves" (`howTo.shouldDo`), que el diseño no muestra pero existe en los datos.

## Stack objetivo (igual a stockear/client)

| Área | Hoy (fitness) | Nuevo (stockear) |
|---|---|---|
| React | 18 | **19** |
| Build | Vite 4, CRA residual (`react-scripts`) | **Vite 8**, `@vitejs/plugin-react` 6, `vite-plugin-pwa` 1 |
| TS | 4.5 / 5.0 | **~5.9** |
| Estilos | styled-components 5 + theme.ts | **Tailwind 4** (`@tailwindcss/vite`) + tokens `--consus-*` |
| UI kit | `@consus/react-ui` 3 + copias en `shared/lib` | **`@consus/react-ui` 5** |
| Forms | formik + react-hook-form + `@consus/react-forms` 3 | **`@consus/react-forms` 5** + react-hook-form 7 + yup 1 (con el shim de stockear) |
| Data | react-query 3 | **`@tanstack/react-query` 5** |
| Router | react-router-dom 5 | **react-router-dom 7** |
| Estado global | redux + thunk + reselect | **se elimina** |
| HTTP | axios 0.24 | **axios 1** |
| Otros | toastify 8, error-boundary 3 | toastify 11, error-boundary 6, `react-helmet-async`, `clsx` |
| Gráficos | recharts 2 + @nivo/line | **recharts 3** (sale nivo) |
| Drag & drop | — | **`react-dnd` 16** (reordenar con ⋮⋮ en rutinas) |
| Tests / Lint / SB | jest 29, eslint 8, SB 10.1 | jest 30 + RTL 16, eslint 10 flat, Storybook 10.5 |

## Decisiones de diseño tomadas (cambiar acá si preferís otra opción)

| Pantalla | Opción elegida | Alternativa en el diseño |
|---|---|---|
| Ejercicios · listado | **1a** grilla de tarjetas (marcada "Principal") | 1b lista agrupada por músculo ("Backup") |
| Ejercicios · filtros | **2a** panel lateral (`Drawer`) todo a la vista, con conteos por chip | 2b acordeón con resumen |
| Ejercicios · detalle | **3b** dos columnas; en móvil pestañas Progreso / Técnica / Info | 3a progreso arriba, técnica al costado |
| Ejercicios · formulario | **4b** una pantalla con secciones numeradas (recomendada en el diseño) | 4a wizard de 4 pasos |
| Rutinas · días | **1a** pestañas por día + catálogo lateral (hoja inferior en móvil) + **1c** días en rondas | — |
| Resto | Opción única del diseño | — |

## Cambios de datos que piden los diseños (backend)

El front nuevo depende de esto. Conviene hacerlo **justo antes del módulo que lo usa**, con el
skill `/consus-backend-module` como guía de convenciones del server:

1. **Rutina**
   - `goal`: pasa a elegirse con chips (Hipertrofia, Fuerza, Resistencia, Pérdida de grasa,
     Movilidad, Otro). Definir si queda un solo valor (`string`) o varios (`string[]`).
   - `ExerciseSet`: agregar **`weight`** (kg objetivo) y **`tempo`**; **unidad por ejercicio**
     (reps / tiempo) en `RoutineExercise`.
   - Día en rondas: además de `roundsQuantity`, agregar **descanso entre ejercicios** y
     **descanso entre rondas**.
2. **Entrenamiento**: `nextSet` (aumentar / mantener / bajar) ya existe → solo cambia la UI.
   El listado muestra "semana actual y avance": calcular en el front o exponerlo en el endpoint.
3. **Ejercicio**: el detalle muestra récord, gráfico de carga y las últimas 5 sesiones con la
   mejor serie resaltada → reutilizar el endpoint de historial de ejercicio por entrenamiento
   (`TrainingExerciseHistory`) y calcular en el front; agregar endpoint solo si es pesado.
   Los conteos por chip de los filtros se pueden calcular en el front (~233 ejercicios).

---

## Fase 0 — Preparación
1. Crear la rama `redesign/frontend`.
2. Mover `client/` a `client-legacy/` (solo como referencia de servicios, interfaces y utils de
   entrenamiento). Se borra al final.

## Fase 1 — Esqueleto (skill `/init-frontend`)
1. Armar `client/` con `/init-frontend` (modelo stockear): `core/` (axios, config, messages),
   `KaizenSidebar` (`AppSidebar`) con secciones vacías, `App.tsx` (QueryClient, ErrorBoundary,
   ToastContainer), `routes.tsx` vacío, `shared/`, configs de jest/vite.
2. `vite.config.ts`: mantener `base: '/fitness/'` y el proxy `/fitness/api → :8090`; manifest de
   la PWA de **Kaizen Fitness** (hoy dice "Stockear"); shim de `@consus/react-forms`.
3. `index.css`: copiar el de stockear (Tailwind + estilos consus + `@theme inline`). La marca es
   naranja, igual al diseño: reutilizar el ramp y las correcciones de contraste de stockear.
   Fijar `data-theme="light"` hasta decidir si se soporta modo oscuro.
4. Copiar `eslint.config.js`, `tsconfig*`, `jest.config.ts`, `.storybook/`, `plopfile.js` y
   `plop-templates/`, adaptados.
5. ✅ Criterio: `dev`, `build`, `test` y `storybook` funcionan con una página vacía.

## Fase 2 — Core transversal
1. **Shell**: `AppSidebar` con *Inicio · Seguimiento (Entrenamientos, Corridas) · Información
   (Ejercicios, Rutinas) · Backoffice (Estáticos, solo admin)*. En móvil evaluar `MobileNavBar`.
2. **Shared**: `ErrorPage`, `GuardedRoute` (el de consus v5, ya es para RR7), `notifier.service`,
   `useHistory`, `useIsMobile`, hooks de query params, `dateformat.spanish`.
3. **Statics** (servicio + hooks): músculos, equipamiento, modalidades, acciones… Lo usan todos
   los módulos, por eso va primero (la pantalla de backoffice va en 3.6).
4. **Componentes de dominio** (cada uno con story): etiqueta de músculo (`Tag`/`Badge`), ícono de
   modalidad, miniatura/media del ejercicio (`SmartImage`, `VideoFrame`), indicador de
   decisión de peso (↑ = ↓), fila de serie `reps × kg`.

## Fase 3 — Módulos (un PR por módulo, en este orden)
Convención de stockear: `<modulo>.interface.ts · .service.ts · .hooks.ts · .messages.ts ·
.routes.tsx · .utils.ts · <Page>.tsx · components/<Comp>/{Comp.tsx, Comp.stories.tsx, __tests__/}`.
Las pantallas se arman con `/consus-patterns`: `PageContainer → PageHeaderBar → contenido →
StickyActionBar`.

### 3.1 Autenticación
- Ingresar, Registrarse, Activación, Recuperar/Cambiar contraseña, Salir, Términos. **No hay
  diseño** para estas pantallas: usar `FormFrame` + `Card` de consus.
- Sigue usando **authapi** (JWT propio); sin redux, con un contexto y `localStorage`.
- (Opcional, más adelante) pasar a Auth0 como stockear, con `/add-auth0-to-server` en el server.

### 3.2 Ejercicios
1. **Listado (1a)**: `SearchField`, filtros activos como `Tag` quitables, orden con
   `SegmentedControl`, grilla `AutoGrid` de tarjetas (imagen, acción, músculos, equipo en el
   pie), `NewEntityCard`, `EmptyState`, skeletons.
2. **Filtros (2a)**: `Drawer` lateral (hoja completa en móvil). Selección única (Modalidad,
   Acción) con `SegmentedControl`; selección múltiple con `ToggleChip` y su conteo. El pie
   muestra "Ver N resultados". Estado en query params.
3. **Detalle (3b)**: `Stat` de récord, gráfico de carga (recharts 3), últimas 5 sesiones con la
   mejor serie resaltada; técnica (pasos, qué hacer y qué no) e imágenes. Pestañas en móvil.
4. **Formulario (4b)**: una sola pantalla con `NumberedSection` + `StepsProgress` (datos básicos,
   info adicional, instrucciones, medias/video) y "Guardar" siempre en `StickyActionBar`.

### 3.3 Rutinas (antes: cambios de datos de rutina en el backend)
1. **Listado (4a)**: lista + vista previa a la derecha; filtro por tipo; cada fila muestra
   cantidad de días y ejercicios; acciones con nombre. En móvil, tarjetas que resumen los días.
2. **Detalle (3a)**: `Tabs` por día; lo necesario del día como etiquetas; filas alineadas con
   reps, kg y ritmo; la superserie se ve como un bloque; miniatura que abre la ficha del ejercicio.
3. **Formulario paso 1 · Datos (2a)**: Nombre, Objetivo (`ToggleChip`), Tipo (`RadioGroup` +
   `RadioCard` Diaria/Cíclica), Descripción (`RichInput`); `StepsProgress` de 2 pasos.
4. **Formulario paso 2 · Días (1a / 1c)**:
   - Pestañas por día; catálogo de ejercicios fijo a la derecha con búsqueda y filtro por grupo,
     que marca lo que ya está en el día. En móvil, "Agregar ejercicios" abre un `BottomSheet` con
     selección múltiple.
   - Agregar con un click, reordenar con ⋮⋮ (`react-dnd`); superserie = unir un ejercicio con el
     siguiente.
   - Tabla de series: una fila por serie (reps, kg, tempo) y unidad por ejercicio.
   - **Día en rondas (1c)**: matriz ejercicios × vueltas, cantidad de rondas, descanso entre
     ejercicios y entre rondas; sin superseries.

### 3.4 Entrenamientos (el módulo más complejo; se puede dividir en 3 PRs)
1. **Listado (3a)**: una sola búsqueda (nombre y rutina); cada fila muestra rutina, semana y
   avance; el seleccionado se previsualiza con el mismo componente del detalle.
2. **Nuevo (4a)**: rutinas como opciones compactas en grilla (`SelectableCard`), sin scroll
   horizontal; la elegida se previsualiza abajo. Si no hay rutinas: `EmptyState` con link para
   crear una (bug conocido).
3. **Registro de un día (1a)** — la pantalla principal, pensada primero para móvil:
   - Un ejercicio abierto a la vez (`Collapse`).
   - Cada serie: `reps × kg` con el valor de la última vez en gris; ↻ copia ese valor a un campo;
     las sugerencias (igual, −1, −2 reps) completan la serie entera.
     "Repetir Semana N completa" llena todas.
   - La decisión de peso pasa a un selector de 3 opciones (`SegmentedControl`), junto a las
     observaciones.
4. **Detalle (2a)**: tira horizontal de semanas con el estado de cada día, una semana por vez;
   series en formato `10 × 45`; la decisión de peso como ícono junto al ejercicio. Incluye el
   historial por ejercicio.

### 3.5 Corridas — **no hay diseño**
- Listado, formulario y detalle con gráficos (distancia, duración, ritmo) en recharts 3, con el
  mismo lenguaje visual que el resto (`Card`, `Stat`, `AutoGrid`). Pedir diseño si hace falta.

### 3.6 Backoffice · Estáticos (1a, solo admin)
- Lista compacta de tipos con su cantidad de valores, sin paginación; campo para agregar arriba
  (Enter agrega, avisa duplicados); valores en columnas; eliminar con ✕ y toast "Deshacer".
  En móvil, el tipo se elige con un `Select`.

### 3.7 Inicio (`Rediseño Home` 1a "Continuar y crear")
- El último entrenamiento modificado arriba, con su semana día por día y acceso directo al
  próximo día; abajo los modificados recientemente. Crear uno nuevo siempre a la vista, con
  atajos a las rutinas usadas (en móvil, franja compacta debajo de "Continuar").

## Fase 4 — Cierre
1. ~~PWA~~ (hecho, ver "Decisiones de PWA").
2. ~~Títulos de página~~ (con `<title>` nativo de React 19).
3. ~~Bugs de `todo-prod.md`~~: reintento infinito con token inválido, refetch del detalle después de borrar.
4. ~~Ajustar `Dockerfile` / `vercel.json` / scripts de la raíz~~ (Node 22; la carpeta de salida no cambió).
5. ~~Borrar `client-legacy/`~~.

## Orden de PRs
`F1 esqueleto → F2 shell + shared + statics → 3.1 auth → 3.2 ejercicios → (backend rutina) →
3.3 rutinas → 3.4a listado + nuevo → 3.4b registro → 3.4c detalle + historial → 3.5 corridas →
3.6 estáticos → 3.7 inicio → F4`

## Pendiente de definir
- Pantallas sin diseño: autenticación, corridas e inicio.
- `goal` de la rutina: ¿un solo valor o varios?
- ¿Modo oscuro? (consus v5 lo soporta sin costo extra si no se fija `data-theme`).
