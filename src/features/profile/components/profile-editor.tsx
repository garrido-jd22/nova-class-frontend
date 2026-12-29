"use client";

import Link from "next/link";
import { Camera, ImagePlus, Trash2, UserRound } from "lucide-react";
import Alert from "@/components/ui/alert";
import Button from "@/components/ui/button";
import FormField from "@/components/ui/form-field";
import FormTextarea from "@/components/ui/form-textarea";
import PageHeader from "@/components/ui/page-header";
import { MAX_IMAGE_MB, PROFILE_LIMITS, SOCIAL_NETWORKS } from "@/config/profile";
import { isLearner } from "@/config/roles";
import { ROUTES } from "@/config/routes";
import { useProfileEditor } from "@/hooks/use-profile-editor";
import TeacherRequestCard from "@/features/teacher-requests/components/teacher-request-card";
import AppearanceSettings from "./appearance-settings";
import ImageUploadButton from "./image-upload-button";
import ProfileCover from "./profile-cover";
import ProfileSection from "./profile-section";
import RepeatableRows from "./repeatable-rows";

/** Mi perfil: imágenes, datos, trayectoria docente y redes. */
export default function ProfileEditor() {
    const editor = useProfileEditor();
    const { profile, fields, lists, errors } = editor;

    if (editor.loadError) return <Alert message={editor.loadError} />;
    if (!profile) return <div className="h-96 rounded-3xl bg-surface-muted animate-pulse" />;

    const isStudent = isLearner(profile.rol);

    return (
        <div className="space-y-6">
            <PageHeader
                title="Mi perfil"
                description={
                    isStudent
                        ? "Tu foto y tus datos se muestran a tus docentes."
                        : "Tu trayectoria se muestra a los estudiantes en tu perfil público y en tus cursos."
                }
                actions={
                    !isStudent && (
                        <Link
                            href={ROUTES.publicProfile(profile.id)}
                            className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-primary hover:underline"
                        >
                            <UserRound aria-hidden="true" className="w-4 h-4" /> Ver mi perfil público
                        </Link>
                    )
                }
            />

            <div className="pb-14 sm:pb-18">
                <ProfileCover
                    name={profile.nombre_completo}
                    photoUrl={profile.foto_url}
                    coverUrl={profile.portada_url}
                    coverActions={
                        <>
                            {profile.portada_url && (
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    onClick={() => editor.deleteImage("portada")}
                                    disabled={editor.imageBusy !== null}
                                    className="!bg-surface/90 backdrop-blur"
                                >
                                    <Trash2 aria-hidden="true" className="w-4 h-4" /> Quitar portada
                                </Button>
                            )}
                            <ImageUploadButton
                                label={profile.portada_url ? "Cambiar portada" : "Agregar portada"}
                                icon={<ImagePlus aria-hidden="true" className="w-4 h-4" />}
                                busy={editor.imageBusy === "portada"}
                                disabled={editor.imageBusy !== null}
                                onFile={(file) => editor.changeImage("portada", file)}
                            />
                        </>
                    }
                    photoAction={
                        <ImageUploadButton
                            iconOnly
                            label={profile.foto_url ? "Cambiar foto de perfil" : "Agregar foto de perfil"}
                            icon={<Camera aria-hidden="true" className="w-4 h-4" />}
                            busy={editor.imageBusy === "foto"}
                            disabled={editor.imageBusy !== null}
                            onFile={(file) => editor.changeImage("foto", file)}
                        />
                    }
                />
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13.5px] text-muted">
                <span>JPG, PNG o WebP de hasta {MAX_IMAGE_MB} MB. La portada se recorta a 3:1 y la foto a un cuadrado.</span>
                {profile.foto_url && (
                    <button
                        type="button"
                        onClick={() => editor.deleteImage("foto")}
                        disabled={editor.imageBusy !== null}
                        className="font-medium text-red-600 dark:text-red-400 hover:underline cursor-pointer disabled:opacity-60"
                    >
                        Quitar foto
                    </button>
                )}
            </div>

            <form noValidate onSubmit={editor.save} className="space-y-6">
                <ProfileSection title="Datos básicos">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <FormField
                            label="Nombres"
                            value={fields.nombres}
                            onChange={(event) => editor.setNombres(event.target.value)}
                            error={errors.nombres}
                            maxLength={120}
                            autoComplete="given-name"
                        />
                        <FormField
                            label="Apellidos"
                            value={fields.apellidos}
                            onChange={(event) => editor.setApellidos(event.target.value)}
                            maxLength={120}
                            autoComplete="family-name"
                        />
                        <FormField
                            label="Titular"
                            value={fields.titular}
                            onChange={(event) => editor.setTitular(event.target.value)}
                            maxLength={150}
                            placeholder="Ej. Docente de educación inclusiva"
                            hint="Una frase corta que aparece bajo tu nombre."
                        />
                        <FormField
                            label="Años de experiencia como docente"
                            value={fields.anios}
                            onChange={(event) => editor.setAnios(event.target.value)}
                            error={errors.anios}
                            inputMode="numeric"
                            maxLength={2}
                        />
                    </div>
                    <FormTextarea
                        label="Descripción"
                        value={fields.descripcion}
                        onChange={(event) => editor.setDescripcion(event.target.value)}
                        rows={5}
                        maxLength={3000}
                        hint="Cuéntales a tus estudiantes quién eres, cómo enseñas y en qué te has especializado."
                    />
                </ProfileSection>

                <ProfileSection title="Formación académica" description="Títulos de pregrado y posgrado.">
                    <RepeatableRows
                        rows={lists.formacion}
                        fields={[
                            { name: "titulo", label: "Título", placeholder: "Licenciatura en Educación Especial", span: 5 },
                            { name: "institucion", label: "Institución", placeholder: "Universidad…", span: 5 },
                            { name: "anio", label: "Año", type: "year", placeholder: "2015", span: 2 },
                        ]}
                        itemLabel="Título"
                        addLabel="Agregar título"
                        max={PROFILE_LIMITS.formacion}
                        errors={errors}
                        errorPrefix="formacion"
                        onAdd={() => editor.addRow("formacion")}
                        onRemove={(key) => editor.removeRow("formacion", key)}
                        onChange={(key, field, value) => editor.changeRow("formacion", key, field, value)}
                    />
                </ProfileSection>

                <ProfileSection title="Certificaciones" description="Cursos, diplomados y certificaciones profesionales.">
                    <RepeatableRows
                        rows={lists.certificaciones}
                        fields={[
                            { name: "nombre", label: "Nombre", placeholder: "Diseño Universal para el Aprendizaje", span: 5 },
                            { name: "entidad", label: "Entidad", placeholder: "CAST", span: 5 },
                            { name: "anio", label: "Año", type: "year", span: 2 },
                            { name: "url", label: "Enlace para verificarla (opcional)", type: "url", placeholder: "https://…", span: 12 },
                        ]}
                        itemLabel="Certificación"
                        addLabel="Agregar certificación"
                        max={PROFILE_LIMITS.certificaciones}
                        errors={errors}
                        errorPrefix="certificaciones"
                        onAdd={() => editor.addRow("certificaciones")}
                        onRemove={(key) => editor.removeRow("certificaciones", key)}
                        onChange={(key, field, value) => editor.changeRow("certificaciones", key, field, value)}
                    />
                </ProfileSection>

                <ProfileSection title="Experiencia docente" description="Deja vacío el año de fin si sigues en el cargo.">
                    <RepeatableRows
                        rows={lists.experiencia}
                        fields={[
                            { name: "cargo", label: "Cargo", placeholder: "Docente de apoyo pedagógico", span: 4 },
                            { name: "institucion", label: "Institución", placeholder: "Colegio…", span: 4 },
                            { name: "anio_inicio", label: "Desde", type: "year", span: 2 },
                            { name: "anio_fin", label: "Hasta", type: "year", placeholder: "Actual", span: 2 },
                            { name: "descripcion", label: "Qué hacías (opcional)", type: "textarea", span: 12 },
                        ]}
                        itemLabel="Experiencia"
                        addLabel="Agregar experiencia"
                        max={PROFILE_LIMITS.experiencia}
                        errors={errors}
                        errorPrefix="experiencia"
                        onAdd={() => editor.addRow("experiencia")}
                        onRemove={(key) => editor.removeRow("experiencia", key)}
                        onChange={(key, field, value) => editor.changeRow("experiencia", key, field, value)}
                    />
                </ProfileSection>

                <ProfileSection title="Redes sociales" description="Solo se muestran las que llenes.">
                    <div className="grid gap-4 sm:grid-cols-2">
                        {SOCIAL_NETWORKS.map((red) => (
                            <FormField
                                key={red.value}
                                label={red.label}
                                type="url"
                                inputMode="url"
                                value={editor.redes[red.value]}
                                onChange={(event) => editor.setRed(red.value, event.target.value)}
                                error={errors[`red-${red.value}`]}
                                placeholder={red.placeholder}
                                maxLength={500}
                            />
                        ))}
                    </div>
                </ProfileSection>

                <div className="sticky bottom-0 -mx-4 sm:mx-0 px-4 sm:px-5 py-3 sm:rounded-2xl bg-surface/95 backdrop-blur border-t sm:border border-border flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-end">
                    <Button type="submit" loading={editor.saving} className="w-full sm:w-auto">
                        Guardar perfil
                    </Button>
                </div>
            </form>

            {isStudent && <TeacherRequestCard />}
            {profile.rol === "administrador" && <AppearanceSettings />}
        </div>
    );
}
