# Gestión de Tareas — Frontend

Interfaz en Angular para la gestión de tareas (crear, listar, editar, eliminar y cambiar de estado), desarrollada como prueba técnica de Desarrollador Full Stack. Consume la API REST del backend (repositorio separado).

Repo del backend (Node.js + Express + SQLite): `tecnica-periferita-backend`.

## Tecnologías utilizadas

- Angular 17.3.x (Angular CLI ^17.3.17)
- TypeScript ~5.4.2
- RxJS ~7.8.0
- Bootstrap ^5.3.8 + Bootstrap Icons ^1.13.1 (UI y componentes)
- SweetAlert2 ^11.26.25 (confirmaciones y mensajes de éxito/error)
- Karma + Jasmine (tests unitarios)

## Instalación

```bash
git clone <url-del-repo>
cd tecnica-periferita-frontend
npm install
```

Configurar la URL base de la API en `src/environments/environment.ts`:

```ts
export const environment = {
  apiUrl: 'http://localhost:3000/api'
};
```

Angular no usa archivos `.env` de forma nativa; `environment.ts` cumple ese mismo rol como configuración de entorno del build.

## Ejecución

```bash
npm start      # ng serve, http://localhost:4200
npm run build  # build de producción en dist/
npm test       # tests unitarios con Karma (requiere Chrome o CHROME_BIN configurado)
```

Requiere que el backend esté corriendo en `http://localhost:3000` (ver su propio README).

## Arquitectura

### Estructura de carpetas (frontend)

```
src/app/
  models/
    task.model.ts            # interfaces Task, Status, DTOs, ApiResponse<T>
  services/
    task.service.ts          # CRUD contra /api/tasks (HttpClient)
    status.service.ts        # GET /api/status
    alert.service.ts         # wrapper de SweetAlert2 (confirm/success/error)
  utils/
    http-error.util.ts       # mapea HttpErrorResponse a mensajes descriptivos
  components/
    task-list/               # smart: orquesta carga de tareas/estados y las acciones CRUD
    task-table/               # dumb: recibe [tasks] [statuses] por @Input, emite (edit)/(delete)
    task-form/                # smart: formulario reactivo (modal) para crear y editar
```

### Estructura de carpetas (backend)

Ver el README del repo `tecnica-periferita-backend`.

### Cómo se comunican

Este frontend consume la API REST del backend vía `HttpClient`, apuntando a `environment.apiUrl` (`http://localhost:3000/api` por defecto). Los errores HTTP se normalizan en `mapHttpError` y se le muestran al usuario diferenciados por tipo (sin conexión/timeout, `404`, `500`, o el mensaje descriptivo que devuelve el backend en un `400`).

## Decisiones técnicas

- **Separación smart/dumb**: `task-list` concentra el estado (tareas, estados, loading) y las llamadas a servicios; `task-table` es puramente presentacional, solo recibe datos por `@Input()` y emite eventos por `@Output()` — reutilizable si se necesitara otra vista de tareas.
- **Un único modal (`task-form`) para crear y editar**: evita duplicar el formulario reactivo y sus validaciones; un modo interno (`create`/`edit`) decide si se llama a `create()` o `update()` del servicio.
- **SweetAlert2** para confirmaciones (antes de editar o eliminar) y feedback de éxito/error: mejor experiencia que `alert()`/`confirm()` nativos del navegador.
- **`mapHttpError` centralizado** (`utils/http-error.util.ts`): evita duplicar la lógica de diferenciación de errores HTTP entre `TaskService` y `StatusService`.
- **Bootstrap + Bootstrap Icons**: UI responsive con componentes ya resueltos (modal, spinners, tabla) sin escribir CSS custom extenso.

## Funcionalidades implementadas

- Listado de tareas con el nombre del estado (no el id crudo)
- Crear tarea (modal, formulario reactivo con validaciones de campos)
- Editar tarea (mismo modal, precargado con los datos actuales)
- Cambiar el estado de una tarea (a través del formulario de edición)
- Eliminar tarea (soft delete en backend)
- Manejo de errores HTTP diferenciado (sin conexión/timeout, `404`, `500`, `400`)
- Tipado fuerte con interfaces TypeScript (`Task`, `Status`, DTOs, `ApiResponse<T>`)
- Indicadores de loading (spinner en la tabla al listar, spinner en el botón al guardar)
- Mensajes de confirmación antes de eliminar y antes de guardar una edición (punto extra)
- Mensajes de éxito/error amigables vía SweetAlert2 (punto extra)
- UI responsive con Bootstrap (punto extra)
- Tests unitarios de servicios: `TaskService` y `StatusService` (punto extra)

## Posibles mejoras futuras

- Tests unitarios de componentes (`task-form`, `task-table`, `task-list`)
- Control rápido de cambio de estado directamente desde la fila de la tabla, sin abrir el modal completo
- Filtros y búsqueda en el listado de tareas
- Paginación del listado
- Reemplazar `environment.ts` estático por variables de entorno reales inyectadas en build time
