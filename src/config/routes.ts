/** Lección que se abre primero en la vista previa. */
export const LESSON_PARAM = "leccion";

/** Rutas de la aplicación en un solo lugar, para no repetir strings en los componentes. */
export const ROUTES = {
    home: "/",
    login: "/iniciar-sesion",
    register: "/registro",
    forgotPassword: "/recuperar-contrasena",
    resetPassword: "/restablecer-contrasena",
    dashboard: "/panel",
    catalog: "/cursos",
    catalogCourse: (id: string) => `/cursos/${id}`,
    learning: "/aprendizaje",
    classroom: (id: string) => `/aprendizaje/${id}`,
    teacherCourses: "/docente/cursos",
    newCourse: "/docente/cursos/nuevo",
    teacherCourse: (id: string) => `/docente/cursos/${id}`,
    teacherCoursePreview: (id: string, lessonId?: string) =>
        `/docente/cursos/${id}/vista-previa${lessonId ? `?${LESSON_PARAM}=${encodeURIComponent(lessonId)}` : ""}`,
    teacherCourseReport: (id: string) => `/docente/cursos/${id}/reporte`,
    teacherCourseSubmissions: (id: string) => `/docente/cursos/${id}/entregas`,
    profile: "/perfil",
    publicProfile: (id: string) => `/perfiles/${id}`,
    certificate: (code: string) => `/certificados/${code}`,
    adminUsers: "/admin/usuarios",
    adminRequests: "/admin/solicitudes",
} as const;

/** Rutas que exigen sesión. El proxy redirige al inicio de sesión si no la hay. */
export const PROTECTED_PREFIXES = ["/panel", "/cursos", "/aprendizaje", "/docente", "/admin", "/perfil"] as const;

/** Rutas de autenticación: con sesión iniciada se redirige al panel. */
export const AUTH_ROUTES = [ROUTES.login, ROUTES.register] as const;

/** Parámetro con la ruta a la que volver después de iniciar sesión. */
export const NEXT_PARAM = "siguiente";
