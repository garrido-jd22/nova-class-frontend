/** Validaciones del constructor de cursos (mismas reglas que el backend). */
import { getYoutubeId } from "@/lib/youtube";

export function validateTitle(value: string): string | undefined {
    const length = value.trim().length;
    if (length < 3) return "Escribe un título de al menos 3 caracteres.";
    if (length > 150) return "El título admite máximo 150 caracteres.";
}

export function validateYoutubeUrl(value: string): string | undefined {
    if (value.trim() && !getYoutubeId(value)) return "Pega un enlace de YouTube (youtube.com o youtu.be).";
}

export function validateResourceUrl(value: string): string | undefined {
    if (!/^https?:\/\/\S+$/i.test(value.trim())) return "El enlace debe empezar por http:// o https://.";
}

export function validateDuration(value: string): string | undefined {
    if (!value.trim()) return;
    const minutes = Number(value);
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 600) return "Escribe minutos entre 1 y 600.";
}
