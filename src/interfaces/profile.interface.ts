import type { CatalogCourse } from "@/interfaces/course.interface";
import type { SocialNetwork } from "@/types/profile.types";
import type { UserRole } from "@/types/user.types";

export interface Education {
    titulo: string;
    institucion: string;
    anio: number | null;
}

export interface Certification {
    nombre: string;
    entidad: string;
    anio: number | null;
    url: string | null;
}

export interface TeachingExperience {
    cargo: string;
    institucion: string;
    anio_inicio: number;
    /** `null` si sigue en el cargo. */
    anio_fin: number | null;
    descripcion: string;
}

export interface SocialLink {
    red: SocialNetwork;
    url: string;
}

/** Perfil completo que se envía al guardar (`SolicitudActualizarPerfil`). */
export interface ProfilePayload {
    nombres: string;
    apellidos: string;
    titular: string;
    descripcion: string;
    anios_experiencia: number | null;
    formacion: Education[];
    certificaciones: Certification[];
    experiencia: TeachingExperience[];
    redes: SocialLink[];
}

/** Perfil que ven los demás (`PerfilPublico`). */
export interface PublicProfile extends ProfilePayload {
    id: string;
    nombre_completo: string;
    rol: UserRole;
    foto_url: string | null;
    portada_url: string | null;
    formacion: (Education & { id: string })[];
    certificaciones: (Certification & { id: string })[];
    experiencia: (TeachingExperience & { id: string })[];
    cursos: CatalogCourse[];
}

/** Mi propio perfil, con el correo (`MiPerfil`). */
export interface MyProfile extends PublicProfile {
    correo: string;
}
