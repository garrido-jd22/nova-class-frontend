"use client";

import Alert from "@/components/ui/alert";
import Button from "@/components/ui/button";
import FormField from "@/components/ui/form-field";
import FormSelect from "@/components/ui/form-select";
import FormTextarea from "@/components/ui/form-textarea";
import { AUDIENCE_OPTIONS, ROUTE_MODE_OPTIONS } from "@/config/courses";
import { useCourseInfoForm } from "@/hooks/use-course-info-form";
import type { CoursePayload } from "@/interfaces/course.interface";
import type { CourseAudience, RouteMode } from "@/types/course.types";

interface CourseInfoFormProps {
    initial: CoursePayload;
    submitLabel: string;
    onSubmit: (payload: CoursePayload) => Promise<void>;
    /** Aviso (toast) cuando se guarda. */
    successMessage: string;
}

/** Título, resumen, descripción, audiencia y modo de ruta del curso. */
export default function CourseInfoForm({ initial, submitLabel, onSubmit, successMessage }: CourseInfoFormProps) {
    const { values, titleError, formError, submitting, setField, handleSubmit } = useCourseInfoForm(
        initial,
        onSubmit,
        successMessage
    );

    return (
        <form noValidate onSubmit={handleSubmit} className="space-y-5">
            {formError && <Alert message={formError} />}
            <FormField
                label="Título del curso"
                value={values.titulo}
                onChange={(event) => setField("titulo", event.target.value)}
                error={titleError}
                maxLength={150}
                placeholder="Ej. Diseño Universal para el Aprendizaje en el aula"
            />
            <FormField
                label="Resumen"
                value={values.resumen}
                onChange={(event) => setField("resumen", event.target.value)}
                maxLength={300}
                hint="Una o dos frases. Se muestra en el catálogo."
            />
            <FormTextarea
                label="Descripción"
                value={values.descripcion}
                onChange={(event) => setField("descripcion", event.target.value)}
                maxLength={10000}
                rows={6}
                hint="Objetivos, a quién va dirigido y qué aprenderán."
            />
            <FormSelect
                label="¿Quién puede ver el curso?"
                value={values.audiencia}
                onChange={(event) => setField("audiencia", event.target.value as CourseAudience)}
                options={AUDIENCE_OPTIONS}
                hint="Define en qué catálogo aparece cuando lo publiques."
            />
            <FormSelect
                label="¿Cómo avanzan los estudiantes?"
                value={values.modo_ruta}
                onChange={(event) => setField("modo_ruta", event.target.value as RouteMode)}
                options={ROUTE_MODE_OPTIONS}
                hint="En la ruta secuencial las lecciones se desbloquean en orden."
            />
            <div className="flex justify-end">
                <Button type="submit" loading={submitting} className="w-full sm:w-auto">
                    {submitLabel}
                </Button>
            </div>
        </form>
    );
}
