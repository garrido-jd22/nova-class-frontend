import type { AccountType, UserRole } from "@/types/user.types";

/** Usuario tal como lo devuelve el backend (`UsuarioRespuesta`). */
export interface User {
    id: string;
    correo: string;
    nombres: string;
    apellidos: string;
    nombre_completo: string;
    rol: UserRole;
    activo: boolean;
    ultimo_acceso: string | null;
    fecha_creacion: string;
    foto_url: string | null;
}

/** Respuesta de registro, inicio y renovación de sesión. */
export interface SessionResponse {
    usuario: User;
    token_acceso: string;
    tipo_token: string;
    expira_en: string;
}

/** Inicio de sesión bloqueado por intentos fallidos: hay que escribir el código del correo (HTTP 202). */
export interface OtpChallenge {
    requiere_otp: true;
    id_desafio: string;
    /** Correo enmascarado al que se envió el código. */
    correo: string;
    mensaje: string;
    segundos_para_reenviar: number;
}

/** Registro recibido: falta el código que llegó al correo. */
export interface PendingRegistration {
    id_registro: string;
    correo: string;
    mensaje: string;
    segundos_para_reenviar: number;
}

export interface OtpResendResponse {
    mensaje: string;
    segundos_para_reenviar: number;
}

/** Página de usuarios del listado de administración. */
export interface UserPage {
    elementos: User[];
    total: number;
    pagina: number;
    tamano_pagina: number;
}

export interface LoginPayload {
    correo: string;
    contrasena: string;
}

export interface RegisterPayload extends LoginPayload {
    nombres: string;
    apellidos: string;
    tipo_cuenta?: AccountType;
}

export interface UpdateUserPayload {
    nombres?: string;
    apellidos?: string;
    rol?: UserRole;
    activo?: boolean;
}

/** Datos mínimos de una persona dentro de otros recursos (`UsuarioResumen`). */
export interface UserSummary {
    id: string;
    correo: string;
    nombre_completo: string;
    rol: UserRole;
    foto_url?: string | null;
}

export interface MessageResponse {
    mensaje: string;
}
