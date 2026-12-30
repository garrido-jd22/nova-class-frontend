# NovaClass · Frontend

Plataforma de educación online enfocada en la neuropedagogía de la práctica docente inclusiva. Construida con **Next.js 16** (App Router), **React 19**, **TypeScript**, **Tailwind CSS v4**, **lucide-react** y la fuente **Inter** (local).

## Requisitos

- Node.js 20.9 o superior y npm.

## Instalación

```bash
npm install
cp .env.example .env.local   # en Windows: copy .env.example .env.local
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

| Comando | Para qué sirve |
|---|---|
| `npm run dev` | Servidor de desarrollo con recarga en caliente. |
| `npm run build` | Build de producción. |
| `npm run start` | Sirve el build de producción (ejecuta antes `npm run build`). |
| `npm run lint` | Revisa el código con ESLint. |

## Variables de entorno

| Variable | Ejemplo | Uso |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000` | URL del backend vista desde el navegador. En Vercel: `/api`. |
| `BACKEND_URL` | `https://novaclass-api.onrender.com` | Solo producción. Destino del reenvío `/api/*` (`next.config.ts`) y URL que usa el servidor de Next (`SERVER_API_URL`). |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | `1234-abc.apps.googleusercontent.com` | Opcional. ID de cliente OAuth (Aplicación web) de Google. Si está, el inicio de sesión y el registro muestran el botón de Google. Debe ser el mismo que `GOOGLE_CLIENT_ID` del backend. Al cambiarlo hay que volver a desplegar. |

## Despliegue en Vercel

Con `NEXT_PUBLIC_API_URL=/api` y `BACKEND_URL` apuntando a Render, el navegador solo habla con el dominio de Vercel y Vercel reenvía `/api/*` al backend: las cookies httpOnly de sesión funcionan sin configurar dominios. El código de servidor (`lib/server/*`, `proxy.ts`) usa `SERVER_API_URL`, porque no puede llamar a una ruta relativa. El paso a paso completo (Neon, Render, R2 y Vercel) está en `DESPLIEGUE.md` del backend.

## Estructura

```text
src/
├── app/                      Rutas (App Router)
│   ├── layout.tsx            Layout raíz: fuente Inter, tema sin parpadeo, metadata
│   ├── globals.css           Paleta (tokens de color) y animaciones
│   ├── not-found.tsx         Página 404
│   ├── (public)/             Landing con header y footer
│   ├── (auth)/               Iniciar sesión, registro, recuperar y restablecer contraseña
│   └── (platform)/           Área con sesión
│       ├── panel/            Inicio según el rol (y solicitud para ser docente)
│       ├── cursos/           Catálogo y presentación de cada curso
│       ├── docente/cursos/   Mis cursos, nuevo curso, editor, vista previa, reporte y entregas
│       └── admin/            Usuarios y solicitudes de docente
├── proxy.ts                  Protege rutas y renueva la sesión antes de renderizar
├── components/
│   ├── ui/                   Piezas genéricas: botones, campos, Dialog, Alert, PageHeader, Pagination...
│   └── layout/               Header, menú mobile y footer de la landing
├── features/                 Componentes por sección: home, auth, platform, admin, catalog,
│                             courses (constructor y reproductor), learning, submissions
│                             (exámenes escritos), notifications (campana) y teacher-requests
├── hooks/                    Lógica de estado: formularios, editor de cursos, catálogo, listados...
├── lib/
│   ├── services/             api, auth, password, users, teacher-requests, courses, catalog, theme
│   ├── server/session.ts     Usuario actual en el servidor (getCurrentUser, requireUser)
│   ├── validation/           Validaciones de formularios (mismas reglas que el backend)
│   ├── youtube.ts            Detecta el id de un enlace de YouTube y arma el reproductor
│   ├── data/                 Textos de la landing
│   └── fonts.ts              Inter local
├── config/                   site, routes, navigation, api, roles, courses, teacher-requests
├── interfaces/               *.interface.ts
└── types/                    *.types.ts
```

## Convenciones

- **Server Components por defecto.** `"use client"` solo donde hay interacción (formularios, editor, menús).
- **Responsive primero:** todo se diseña para 360 px y crece con `sm`, `md`, `lg` y `xl`. En móvil el menú de la plataforma es desplegable, las tablas se vuelven tarjetas y los diálogos ocupan la pantalla completa.
- **Imágenes de la landing** en `public/images/landing` (ilustraciones SVG propias; puedes reemplazarlas por fotos con el mismo nombre o cambiar la ruta en `lib/data/home.ts`).
- **Colores solo por tokens.** Los componentes usan clases como `bg-surface`, `text-muted` o `bg-primary`, definidas en `globals.css` para el tema claro y el oscuro. Cambiar la paleta es editar ese archivo.
- **Rutas y textos centralizados** en `config/` y `lib/data/`; añadir una sección del menú no requiere tocar componentes.
- **Llamadas a la API** desde el navegador siempre a través de `lib/services/api.service.ts`, que añade la URL, las cookies de sesión y convierte los errores del backend en `ApiError`. Desde el servidor, con `lib/server/api.ts` (`serverGet`), que reenvía la cookie de sesión y devuelve los datos o el error sin lanzar excepciones.

## Rendimiento (buenas prácticas de Vercel)

El proyecto sigue la skill `vercel-react-best-practices` (en `.agents/skills/`). En concreto:

- **Sin cascadas de carga:** las vistas que solo muestran datos (detalle del curso en el catálogo, perfil público, certificado, Mi aprendizaje, Mis cursos, preguntas pendientes y reporte) se arman en el servidor dentro de `<Suspense>`. La página llega con los datos en el primer HTML, en vez de esperar a que el navegador baje el JavaScript y luego pida los datos. Lo que no depende de otra cosa se pide a la vez (`Promise.all` o dos `<Suspense>` hermanos).
- **Menos JavaScript al cargar:** el formulario de contenido, el editor de preguntas, el cuestionario y el examen escrito se cargan con `next/dynamic` solo cuando hacen falta. El editor los adelanta al pasar el cursor o el foco por los módulos, y el aula los adelanta si el curso tiene ese tipo de contenido.
- **Solo lo interactivo es cliente:** por ejemplo, en el certificado solo los botones de copiar e imprimir (`certificate-actions.tsx`).
- **Detalles:** `useEffectEvent` en los hooks de clic afuera y tecla Esc, un `Map` para buscar la entrega de cada examen, condicionales con ternario cuando el valor puede ser `0`, y fechas con zona horaria fija (`America/Bogota`) para que se vean igual desde el servidor y el navegador.

## Sesión

- El backend guarda la sesión en cookies httpOnly; el JavaScript del navegador nunca ve los tokens.
- `proxy.ts` redirige a `/iniciar-sesion` si no hay sesión, renueva el token de acceso vencido y saca de las páginas de login a quien ya inició sesión.
- **Registro con código:** al crear la cuenta el backend envía un código de 5 dígitos al correo y el formulario pasa a pedirlo (el mismo `otp-form.tsx`, con "Confirmar y crear cuenta"). La cuenta solo se crea al confirmar el código.
- **Contraseña segura:** mínimo 8 caracteres, mayúscula, minúscula, número y carácter especial (`lib/validation/password.ts`). `password-strength.tsx` muestra *Mala*, *Buena* (cumple todo) o *Excelente* (cumple todo y tiene 12 o más caracteres) y la lista de requisitos, en el registro y al restablecer la contraseña.
- Si el backend bloquea el inicio de sesión por intentos fallidos (respuesta 202), el formulario pasa a pedir el código de 5 dígitos enviado al correo (`otp-form.tsx`), con reenvío y cuenta regresiva.
- En el servidor, `requireUser(["administrador"])` exige sesión y rol; en el navegador, `api.service.ts` renueva la sesión una vez si recibe 401.
- El permiso real siempre lo valida el backend.
- El primer administrador se crea en el backend con `ADMIN_CORREO` y `ADMIN_CONTRASENA`.

- **Cerrar sesión** (`use-logout.ts`): el backend revoca la sesión y borra las cookies; si no responde, una server action las borra desde Next. Al final se recarga la página completa para no dejar en memoria pantallas del usuario anterior.

## Perfil y certificados

- **Navegación:** el área con sesión tiene un menú lateral a la izquierda (`sidebar-nav.tsx`) con las secciones del rol y, abajo, la tarjeta del usuario y el tema. En móvil y tablet se abre como panel deslizante (`mobile-sidebar.tsx`, en un portal para que el desenfoque del header no lo recorte). Arriba solo quedan la campana y el menú de usuario. En escritorio el botón de la barra superior oculta o muestra el menú lateral con una transición; la preferencia se guarda (`sidebar.service.ts`) y se aplica antes del primer pintado para que no parpadee. La opción activa lleva el fondo en el botón, sin recuadro en el ícono.
- El menú de usuario es un popover con la foto, el correo, el rol, los enlaces al perfil y Cerrar sesión. En móvil solo se ve la foto.
- **Solicitar ser docente** aparece en el panel y también en Mi perfil para estudiantes y padres.
- `/perfil` (`profile-editor.tsx`): foto, portada, datos básicos, formación, certificaciones, experiencia docente y redes sociales. Si se pega un enlace sin `https://`, se completa solo.
- `/perfiles/[id]`: perfil público del docente, con su trayectoria y sus cursos. Se llega desde el nombre del docente en el catálogo y en el aula.
- `/certificados/[codigo]`: página pública (sin sesión) para ver y verificar un certificado. "Descargar PDF" abre la impresión del navegador en una hoja A4 horizontal.

## Comunidad

- Debajo de cada lección (aula y vista previa) está la conversación (`lesson-discussion.tsx`): comentarios y preguntas, respuestas en un hilo, editar y borrar lo propio, y destacar la respuesta correcta.
- En **Mis cursos**, el docente ve las preguntas sin responder; "Responder" abre la vista previa directo en esa lección (`?leccion=`).

## Campana de notificaciones

- `notifications-menu.tsx` (barra superior): número sin leer, popover con los avisos y "Marcar leídas". Al tocar un aviso se marca leído y lleva a su página. Se actualiza cada minuto mientras la pestaña está visible y al volver a ella (`use-notifications.ts`).
- Qué recibe cada rol lo decide el backend (ver su README): el administrador, solo solicitudes para ser docente; estudiantes y padres, cursos nuevos, contenido nuevo, recordatorios y la revisión de sus exámenes; los docentes, eso mismo y los avisos de sus cursos.

## Notificaciones (toasts)

- Para confirmar una acción o avisar de un error que no pertenece a un campo: `toast.success("…")`, `toast.error("…")` o `toast.info("…")` desde `@/lib/stores/toast.store`. Salen arriba y al centro con fondo de color (verde éxito, rojo error, color principal aviso), entran con un pequeño rebote y salen hacia arriba. Una barra marca el tiempo que les queda; se cierran solas (los errores duran más) y se pausan al pasar el mouse.
- Los errores de un campo y los de carga de una página siguen en línea, junto a lo que falló.

## Rol padre o madre

- En el registro se elige "Quiero aprender" o "Soy padre o madre". Los padres usan la plataforma igual que los estudiantes (`isLearner` en `config/roles.ts`): catálogo, Mi aprendizaje, certificados y solicitud para ser docentes.

## Reportes

- En el editor de un curso publicado, el botón **Reporte** abre `/docente/cursos/[id]/reporte`: resumen, alertas tempranas (estudiantes inactivos y preguntas difíciles), avance por lección, cuestionarios y estudiantes.

## Apariencia (administrador)

- En **Mi perfil**, el administrador tiene la sección *Apariencia de la plataforma* para elegir el color principal, con vista previa. El nombre (NovaClass) y el lema son fijos, en `config/site.ts`.
- En el servidor el color se lee con `getPlatformConfig()` (`lib/server/platform-config.ts`, en caché con la etiqueta `platform-config`); en el cliente, con `usePlatformConfig()`. Guardar refresca la caché al instante. Si se cambia por Swagger, la web lo toma en máximo una hora, o al guardar de nuevo desde el perfil.
- El color se aplica con `data-color` en `<html>`; los tonos claro y oscuro de cada paleta están en `globals.css`. Para agregar una paleta: el valor en `ColorMarca` del backend, el tipo `BrandColor`, `config/brand-colors.ts` y su bloque en `globals.css`.

## Estilo visual

- Fondo gris suave con un brillo muy leve del color principal, tarjetas blancas con sombra ligera (`shadow-card`, definida en `globals.css`) y bordes redondeados. El panel abre con una tarjeta de bienvenida en el color principal.

## Tema claro / oscuro

El botón (en el menú lateral y en el header de la landing) alterna el tema y lo guarda en `localStorage`. Si el usuario nunca eligió, se usa el del sistema. Un script inline lo aplica antes del primer pintado, así que no hay parpadeo, y el cambio se sincroniza entre pestañas.

## Cursos

- **Estudiante:** ve el catálogo según la audiencia de cada curso, se inscribe, avanza en el aula (`/aprendizaje/[id]`) marcando lecciones o aprobando sus cuestionarios, y sigue su progreso en **Mi aprendizaje**. Desde el panel puede pedir el rol de docente.
- **Docente:** crea cursos en borrador, les pone una portada (pestaña Información; sin portada se muestran las iniciales, `course-cover.tsx`), los organiza en módulos con tres tipos de contenido (`config/lesson-types.ts`): **lección** (texto, video de YouTube, materiales PDF y videos subidos, y enlaces), **cuestionario** y **examen escrito**. Elige si la ruta es libre o secuencial, reordena, ve la vista previa tal como la verá el estudiante, agrega co-docentes y publica. Los botones de cada elemento miden 40 px y tienen borde para verse bien.
- **Cuestionarios:** son un elemento propio del módulo. Al crearlo se abre el editor de preguntas (opción única, múltiple o verdadero/falso) y se ven los resultados (`quiz-editor.tsx`). Un cuestionario sin preguntas se marca en el editor y no deja publicar. En el aula, el estudiante lo responde y recibe la nota al instante (`lesson-quiz.tsx`); al aprobar, se completa solo.
- **Exámenes escritos:** el docente escribe las instrucciones y decide si los archivos son obligatorios u opcionales. En el aula (`written-exam.tsx`) el estudiante escribe su respuesta y adjunta hasta 5 archivos PDF o Word; ve si está en revisión, aprobada o desaprobada y el comentario del docente, y puede volver a entregar si se desaprobó. El docente revisa en **Entregas** (`/docente/cursos/[id]/entregas`): lee la respuesta, descarga los archivos (pide una URL firmada con la sesión y la descarga; igual en local y con R2) y aprueba o desaprueba con un comentario.
- **Materiales PDF y videos:** al editar una lección (`lesson-files-manager.tsx`) el docente sube PDF y videos MP4/WebM con barra de progreso; el archivo va directo al almacenamiento (Cloudflare R2 en producción) con una URL firmada y luego se confirma (`lesson-files.service.ts`). Una lección nueva queda abierta para subirle archivos enseguida. En el aula se ven sin salir de NovaClass: el video con el reproductor del navegador (`lesson-video.tsx`, pide la URL al dar play y la renueva si vence) y el PDF en el visor del navegador (`pdf-viewer.tsx`). Si el navegador no trae visor de PDF (muchos celulares Android), se usa **pdf.js** (`pdf-canvas-viewer.tsx`), que se descarga solo en ese caso y dibuja cada página al acercarse a la vista.
- **Administrador:** aprueba o rechaza solicitudes de docente y puede editar o borrar cualquier curso.
