import { NextResponse, type NextRequest } from "next/server";
import { API_PREFIX, SERVER_API_URL } from "@/config/api";
import { AUTH_ROUTES, NEXT_PARAM, PROTECTED_PREFIXES, ROUTES } from "@/config/routes";
import { ACCESS_COOKIE, REFRESH_COOKIE } from "@/config/session";

/**
 * Proxy (antes "middleware"): decide antes de renderizar.
 * - Rutas protegidas sin sesión → inicio de sesión.
 * - Token de acceso vencido pero con refresco → renueva con el backend sin que el usuario lo note.
 * - Con sesión, las páginas de inicio de sesión y registro → panel.
 * Es una verificación rápida; el permiso real lo valida siempre el backend.
 */
export async function proxy(request: NextRequest) {
    const { pathname, search } = request.nextUrl;
    const hasAccess = request.cookies.has(ACCESS_COOKIE);
    const refreshToken = request.cookies.get(REFRESH_COOKIE)?.value;

    const isProtected = PROTECTED_PREFIXES.some((prefix) => pathname.startsWith(prefix));
    const isAuthRoute = AUTH_ROUTES.some((route) => pathname === route);

    if (isAuthRoute && (hasAccess || refreshToken)) {
        return NextResponse.redirect(new URL(ROUTES.dashboard, request.url));
    }
    if (!isProtected || hasAccess) return NextResponse.next();

    if (refreshToken) {
        const renewed = await renewSession(request, refreshToken);
        if (renewed) return renewed;
    }

    const loginUrl = new URL(ROUTES.login, request.url);
    loginUrl.searchParams.set(NEXT_PARAM, `${pathname}${search}`);
    return NextResponse.redirect(loginUrl);
}

/** Pide tokens nuevos al backend y los aplica a la petición actual y a la respuesta. */
async function renewSession(request: NextRequest, refreshToken: string): Promise<NextResponse | null> {
    try {
        const backend = await fetch(`${SERVER_API_URL}${API_PREFIX}/autenticacion/renovar`, {
            method: "POST",
            headers: { Cookie: `${REFRESH_COOKIE}=${refreshToken}` },
            cache: "no-store",
        });
        if (!backend.ok) return null;

        const setCookies = backend.headers.getSetCookie();
        // Los Server Components de esta misma petición ya ven la cookie nueva.
        for (const header of setCookies) {
            const [pair] = header.split(";");
            const separator = pair.indexOf("=");
            request.cookies.set(pair.slice(0, separator).trim(), pair.slice(separator + 1).trim());
        }

        const response = NextResponse.next({ request: { headers: request.headers } });
        for (const header of setCookies) response.headers.append("Set-Cookie", header);
        return response;
    } catch {
        return null;
    }
}

export const config = {
    matcher: [
        "/panel/:path*",
        "/cursos/:path*",
        "/aprendizaje/:path*",
        "/docente/:path*",
        "/admin/:path*",
        "/perfil/:path*",
        "/perfiles/:path*",
        "/iniciar-sesion",
        "/registro",
    ],
};
