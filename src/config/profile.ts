import type { SocialNetwork } from "@/types/profile.types";

export const SOCIAL_NETWORKS: readonly { value: SocialNetwork; label: string; placeholder: string }[] = [
    { value: "linkedin", label: "LinkedIn", placeholder: "https://www.linkedin.com/in/tu-usuario" },
    { value: "x", label: "X (Twitter)", placeholder: "https://x.com/tu-usuario" },
    { value: "facebook", label: "Facebook", placeholder: "https://www.facebook.com/tu-usuario" },
    { value: "instagram", label: "Instagram", placeholder: "https://www.instagram.com/tu-usuario" },
    { value: "youtube", label: "YouTube", placeholder: "https://www.youtube.com/@tu-canal" },
    { value: "tiktok", label: "TikTok", placeholder: "https://www.tiktok.com/@tu-usuario" },
    { value: "sitio_web", label: "Sitio web", placeholder: "https://tu-sitio.com" },
];

export const SOCIAL_LABELS = Object.fromEntries(SOCIAL_NETWORKS.map((red) => [red.value, red.label])) as Record<
    SocialNetwork,
    string
>;

/** Igual que `MEGAS_MAXIMOS_IMAGEN` del backend. */
export const MAX_IMAGE_MB = 5;
export const IMAGE_ACCEPT = "image/jpeg,image/png,image/webp";

/** Límites de las listas del perfil (iguales que el backend). */
export const PROFILE_LIMITS = { formacion: 20, certificaciones: 30, experiencia: 20 } as const;
