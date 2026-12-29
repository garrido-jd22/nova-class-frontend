import { ArrowRight, BookOpenCheck, ClipboardCheck, Compass, GraduationCap, Users, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { isLearner, ROLE_LABELS } from "@/config/roles";
import { ROUTES } from "@/config/routes";
import TeacherRequestCard from "@/features/teacher-requests/components/teacher-request-card";
import { requireUser } from "@/lib/server/session";
import type { UserRole } from "@/types/user.types";

interface Shortcut {
    href: string;
    title: string;
    description: string;
    icon: LucideIcon;
}

const INTRO: Record<UserRole, string> = {
    administrador: "Gestiona usuarios, revisa solicitudes de docentes, supervisa los cursos y elige el color de la plataforma desde tu perfil.",
    docente: "Crea y organiza tus cursos a tu manera: módulos, lecciones, videos y materiales.",
    estudiante: "Explora el catálogo, inscríbete en cursos y retoma tu avance donde lo dejaste.",
    padre: "Explora cursos pensados para acompañar a tus hijos e inscríbete cuando quieras.",
};

const CATALOG: Shortcut = {
    href: ROUTES.catalog,
    title: "Catálogo",
    description: "Cursos publicados para ti.",
    icon: Compass,
};
const LEARNING: Shortcut = {
    href: ROUTES.learning,
    title: "Mi aprendizaje",
    description: "Cursos en los que estás inscrito y tu avance.",
    icon: GraduationCap,
};
const MY_COURSES: Shortcut = {
    href: ROUTES.teacherCourses,
    title: "Mis cursos",
    description: "Crea, edita y publica tus cursos.",
    icon: BookOpenCheck,
};

const SHORTCUTS: Record<UserRole, Shortcut[]> = {
    administrador: [
        { href: ROUTES.adminRequests, title: "Solicitudes", description: "Aprueba o rechaza nuevos docentes.", icon: ClipboardCheck },
        { href: ROUTES.adminUsers, title: "Usuarios", description: "Roles y cuentas activas.", icon: Users },
        { ...MY_COURSES, title: "Cursos", description: "Todos los cursos de la plataforma." },
    ],
    docente: [MY_COURSES, LEARNING, CATALOG],
    estudiante: [LEARNING, CATALOG],
    padre: [LEARNING, CATALOG],
};

export default async function DashboardWelcome() {
    const user = await requireUser();

    return (
        <div className="space-y-6">
            <section className="relative overflow-hidden p-6 sm:p-9 rounded-[2rem] bg-gradient-to-br from-primary to-primary-hover text-primary-foreground shadow-card">
                <div aria-hidden="true" className="absolute -right-16 -top-20 w-72 h-72 rounded-full bg-white/10" />
                <div aria-hidden="true" className="absolute right-24 -bottom-24 w-56 h-56 rounded-full bg-white/10" />
                <div className="relative max-w-2xl">
                    <span className="inline-flex px-3 py-1 rounded-full bg-white/20 text-[13px] font-semibold">
                        {ROLE_LABELS[user.rol]}
                    </span>
                    <h1 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">Hola, {user.nombres}</h1>
                    <p className="mt-2 text-[15px] sm:text-[16px] text-white/90">{INTRO[user.rol]}</p>
                    <Link
                        href={SHORTCUTS[user.rol][0].href}
                        className="mt-6 inline-flex items-center gap-2 h-11 px-6 rounded-full bg-slate-950 text-white text-[15px] font-semibold hover:bg-slate-800 transition-colors"
                    >
                        Ir a {SHORTCUTS[user.rol][0].title.toLowerCase()} <ArrowRight aria-hidden="true" className="w-4 h-4" />
                    </Link>
                </div>
            </section>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {SHORTCUTS[user.rol].map(({ href, title, description, icon: Icon }) => (
                    <Link
                        key={href}
                        href={href}
                        className="group p-5 sm:p-6 rounded-3xl bg-surface shadow-card border border-border hover:border-primary transition-colors"
                    >
                        <div className="flex items-start justify-between gap-3">
                            <span className="w-12 h-12 rounded-2xl flex items-center justify-center bg-primary-soft text-primary-soft-foreground">
                                <Icon aria-hidden="true" className="w-6 h-6" strokeWidth={1.8} />
                            </span>
                            <ArrowRight aria-hidden="true" className="w-5 h-5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                        </div>
                        <h2 className="mt-4 text-[17px] font-semibold text-foreground group-hover:text-primary">{title}</h2>
                        <p className="mt-1 text-[14px] text-muted">{description}</p>
                    </Link>
                ))}
            </div>

            {isLearner(user.rol) && <TeacherRequestCard />}
        </div>
    );
}
