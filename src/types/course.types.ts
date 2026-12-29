/** Quién ve el curso en el catálogo (igual que el backend). */
export type CourseAudience = "docentes" | "estudiantes" | "todos";
export type CourseStatus = "borrador" | "publicado";
/** libre: cualquier orden. secuencial: cada lección se abre al completar la anterior. */
export type RouteMode = "libre" | "secuencial";
/** Rol de quien edita dentro del curso. */
export type CourseRole = "propietario" | "co_docente" | "administrador";

/** Tipo de pregunta de un cuestionario (`TipoPregunta`). */
export type QuestionType = "opcion_unica" | "opcion_multiple" | "verdadero_falso";

/** Tipo de elemento del contenido (`TipoLeccion`). */
export type LessonType = "leccion" | "cuestionario" | "examen_escrito";

/** Estado de la entrega de un examen escrito (`EstadoEntrega`). */
export type SubmissionStatus = "pendiente" | "aprobada" | "rechazada";
