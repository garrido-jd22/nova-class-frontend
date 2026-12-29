"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { MAX_IMAGE_MB, PROFILE_LIMITS, SOCIAL_NETWORKS } from "@/config/profile";
import type { MyProfile, ProfilePayload } from "@/interfaces/profile.interface";
import { ApiError } from "@/lib/services/api.service";
import { getMyProfile, removeProfileImage, updateMyProfile, uploadProfileImage } from "@/lib/services/profile.service";
import type { ProfileImageKind, SocialNetwork } from "@/types/profile.types";
import { toast } from "@/lib/stores/toast.store";

// Las filas guardan todo como texto mientras se editan; al guardar se convierten.
export interface EducationRow {
    key: number;
    titulo: string;
    institucion: string;
    anio: string;
}
export interface CertificationRow {
    key: number;
    nombre: string;
    entidad: string;
    anio: string;
    url: string;
}
export interface ExperienceRow {
    key: number;
    cargo: string;
    institucion: string;
    anio_inicio: string;
    anio_fin: string;
    descripcion: string;
}
export type ListName = "formacion" | "certificaciones" | "experiencia";
type RowOf<L extends ListName> = L extends "formacion"
    ? EducationRow
    : L extends "certificaciones"
      ? CertificationRow
      : ExperienceRow;

let nextKey = 0;
const key = () => nextKey++;
const BLANK: { [L in ListName]: () => RowOf<L> } = {
    formacion: () => ({ key: key(), titulo: "", institucion: "", anio: "" }),
    certificaciones: () => ({ key: key(), nombre: "", entidad: "", anio: "", url: "" }),
    experiencia: () => ({ key: key(), cargo: "", institucion: "", anio_inicio: "", anio_fin: "", descripcion: "" }),
};

const CURRENT_YEAR = new Date().getFullYear();
/** Completa "https://" cuando la persona pega solo el dominio (linkedin.com/in/…). */
const withScheme = (value: string) => {
    const trimmed = value.trim();
    return !trimmed || /^[a-z][a-z0-9+.-]*:/i.test(trimmed) ? trimmed : `https://${trimmed}`;
};
const isUrl = (value: string) => /^https?:\/\/[^\s/]+\.[^\s]+$/i.test(withScheme(value));
const yearError = (value: string, required = false): string | undefined => {
    if (!value.trim()) return required ? "Escribe el año." : undefined;
    const year = Number(value);
    if (!Number.isInteger(year) || year < 1950 || year > CURRENT_YEAR) return `Usa un año entre 1950 y ${CURRENT_YEAR}.`;
    return undefined;
};
const textError = (value: string, label: string) => (value.trim().length < 2 ? `Escribe ${label}.` : undefined);
const toYear = (value: string) => (value.trim() ? Number(value) : null);

/** Errores por fila (clave de la fila → mensaje) y de los campos sueltos. */
type Errors = Record<string, string>;

/** Editor de mi perfil: datos, trayectoria, redes e imágenes. */
export function useProfileEditor() {
    const router = useRouter();
    const [profile, setProfile] = useState<MyProfile | null>(null);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [nombres, setNombres] = useState("");
    const [apellidos, setApellidos] = useState("");
    const [titular, setTitular] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [anios, setAnios] = useState("");
    const [formacion, setFormacion] = useState<EducationRow[]>([]);
    const [certificaciones, setCertificaciones] = useState<CertificationRow[]>([]);
    const [experiencia, setExperiencia] = useState<ExperienceRow[]>([]);
    const [redes, setRedes] = useState<Record<SocialNetwork, string>>(
        () => Object.fromEntries(SOCIAL_NETWORKS.map((red) => [red.value, ""])) as Record<SocialNetwork, string>
    );
    const [errors, setErrors] = useState<Errors>({});
    const [saving, setSaving] = useState(false);
    const [imageBusy, setImageBusy] = useState<ProfileImageKind | null>(null);

    const fill = useCallback((data: MyProfile) => {
        setProfile(data);
        setNombres(data.nombres);
        setApellidos(data.apellidos);
        setTitular(data.titular);
        setDescripcion(data.descripcion);
        setAnios(data.anios_experiencia === null ? "" : String(data.anios_experiencia));
        setFormacion(data.formacion.map((f) => ({ key: key(), titulo: f.titulo, institucion: f.institucion, anio: f.anio ? String(f.anio) : "" })));
        setCertificaciones(
            data.certificaciones.map((c) => ({
                key: key(),
                nombre: c.nombre,
                entidad: c.entidad,
                anio: c.anio ? String(c.anio) : "",
                url: c.url ?? "",
            }))
        );
        setExperiencia(
            data.experiencia.map((e) => ({
                key: key(),
                cargo: e.cargo,
                institucion: e.institucion,
                anio_inicio: String(e.anio_inicio),
                anio_fin: e.anio_fin ? String(e.anio_fin) : "",
                descripcion: e.descripcion,
            }))
        );
        setRedes((prev) => {
            const next = { ...prev };
            for (const red of SOCIAL_NETWORKS) next[red.value] = data.redes.find((r) => r.red === red.value)?.url ?? "";
            return next;
        });
    }, []);

    useEffect(() => {
        let ignore = false;
        getMyProfile()
            .then((data) => !ignore && fill(data))
            .catch((err) => !ignore && setLoadError(err instanceof ApiError ? err.message : "No fue posible cargar tu perfil."));
        return () => {
            ignore = true;
        };
    }, [fill]);

    /** Aplica un cambio a una de las tres listas (los setters de estado son estables). */
    const updateList = useCallback(<R extends { key: number }>(list: ListName, change: (rows: R[]) => R[]) => {
        const apply = change as unknown as <T extends { key: number }>(rows: T[]) => T[];
        if (list === "formacion") setFormacion(apply);
        else if (list === "certificaciones") setCertificaciones(apply);
        else setExperiencia(apply);
    }, []);

    const addRow = useCallback(
        (list: ListName) =>
            updateList(list, (rows) => (rows.length >= PROFILE_LIMITS[list] ? rows : [...rows, BLANK[list]()])),
        [updateList]
    );
    const removeRow = useCallback(
        (list: ListName, rowKey: number) => updateList(list, (rows) => rows.filter((row) => row.key !== rowKey)),
        [updateList]
    );
    const changeRow = useCallback(
        (list: ListName, rowKey: number, field: string, value: string) => {
            updateList(list, (rows) => rows.map((row) => (row.key === rowKey ? { ...row, [field]: value } : row)));
            setErrors((prev) => {
                const errorKey = `${list}-${rowKey}`;
                if (!(errorKey in prev)) return prev;
                const next = { ...prev };
                delete next[errorKey];
                return next;
            });
        },
        [updateList]
    );

    const setRed = useCallback((red: SocialNetwork, url: string) => {
        setRedes((prev) => ({ ...prev, [red]: url }));
        setErrors((prev) => {
            if (!(`red-${red}` in prev)) return prev;
            const next = { ...prev };
            delete next[`red-${red}`];
            return next;
        });
    }, []);

    const validate = (): Errors => {
        const next: Errors = {};
        if (!nombres.trim()) next.nombres = "Escribe tu nombre.";
        if (anios.trim() && (!/^\d+$/.test(anios) || Number(anios) > 70)) next.anios = "Escribe un número entre 0 y 70.";
        for (const row of formacion) {
            const error = textError(row.titulo, "el título") ?? textError(row.institucion, "la institución") ?? yearError(row.anio);
            if (error) next[`formacion-${row.key}`] = error;
        }
        for (const row of certificaciones) {
            const error =
                textError(row.nombre, "el nombre") ??
                textError(row.entidad, "la entidad") ??
                yearError(row.anio) ??
                (row.url.trim() && !isUrl(row.url) ? "Revisa el enlace." : undefined);
            if (error) next[`certificaciones-${row.key}`] = error;
        }
        for (const row of experiencia) {
            let error =
                textError(row.cargo, "el cargo") ??
                textError(row.institucion, "la institución") ??
                yearError(row.anio_inicio, true) ??
                yearError(row.anio_fin);
            if (!error && row.anio_fin.trim() && Number(row.anio_fin) < Number(row.anio_inicio)) {
                error = "El año de fin no puede ser anterior al de inicio.";
            }
            if (error) next[`experiencia-${row.key}`] = error;
        }
        for (const red of SOCIAL_NETWORKS) {
            if (redes[red.value].trim() && !isUrl(redes[red.value])) next[`red-${red.value}`] = "Revisa el enlace, por ejemplo https://…";
        }
        return next;
    };

    const save = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const nextErrors = validate();
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length) {
            toast.error("Revisa los campos marcados.");
            return;
        }
        const payload: ProfilePayload = {
            nombres: nombres.trim(),
            apellidos: apellidos.trim(),
            titular: titular.trim(),
            descripcion: descripcion.trim(),
            anios_experiencia: anios.trim() ? Number(anios) : null,
            formacion: formacion.map((r) => ({ titulo: r.titulo.trim(), institucion: r.institucion.trim(), anio: toYear(r.anio) })),
            certificaciones: certificaciones.map((r) => ({
                nombre: r.nombre.trim(),
                entidad: r.entidad.trim(),
                anio: toYear(r.anio),
                url: withScheme(r.url) || null,
            })),
            experiencia: experiencia.map((r) => ({
                cargo: r.cargo.trim(),
                institucion: r.institucion.trim(),
                anio_inicio: Number(r.anio_inicio),
                anio_fin: toYear(r.anio_fin),
                descripcion: r.descripcion.trim(),
            })),
            redes: SOCIAL_NETWORKS.filter((red) => redes[red.value].trim()).map((red) => ({
                red: red.value,
                url: withScheme(redes[red.value]),
            })),
        };
        setSaving(true);
        try {
            fill(await updateMyProfile(payload));
            toast.success("Perfil guardado.");
            router.refresh();
        } catch (err) {
            toast.error(err instanceof ApiError ? err.message : "No fue posible guardar tu perfil.");
        } finally {
            setSaving(false);
        }
    };

    const changeImage = useCallback(
        async (kind: ProfileImageKind, file: File | null) => {
            if (!file) return;
            if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
                toast.error(`La imagen pesa más de ${MAX_IMAGE_MB} MB.`);
                return;
            }
            setImageBusy(kind);
            try {
                const updated = await uploadProfileImage(kind, file);
                setProfile(updated);
                toast.success(kind === "foto" ? "Foto de perfil actualizada." : "Portada actualizada.");
                router.refresh();
            } catch (err) {
                toast.error(err instanceof ApiError ? err.message : "No fue posible subir la imagen.");
            } finally {
                setImageBusy(null);
            }
        },
        [router]
    );

    const deleteImage = useCallback(
        async (kind: ProfileImageKind) => {
            setImageBusy(kind);
            try {
                setProfile(await removeProfileImage(kind));
                toast.success(kind === "foto" ? "Quitaste tu foto de perfil." : "Quitaste la portada.");
                router.refresh();
            } catch (err) {
                toast.error(err instanceof ApiError ? err.message : "No fue posible quitar la imagen.");
            } finally {
                setImageBusy(null);
            }
        },
        [router]
    );

    return {
        profile,
        loadError,
        fields: { nombres, apellidos, titular, descripcion, anios },
        setNombres,
        setApellidos,
        setTitular,
        setDescripcion,
        setAnios,
        lists: { formacion, certificaciones, experiencia },
        redes,
        errors,
        saving,
        imageBusy,
        addRow,
        removeRow,
        changeRow,
        setRed,
        save,
        changeImage,
        deleteImage,
    };
}
