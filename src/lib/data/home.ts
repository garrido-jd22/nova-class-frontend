import { Award, BookOpenCheck, GraduationCap, LayoutDashboard, Presentation, Users } from "lucide-react";
import type { AudienceItem, FeatureItem, ImageItem, StepItem } from "@/interfaces/home.interface";

/** Textos de la landing. Cuando exista el panel de administración, parte de esto vendrá de la API. */

/** Ilustraciones propias en /public/images/landing (SVG, se ven nítidas en cualquier pantalla). */
export const HERO_IMAGE: ImageItem = {
    src: "/images/landing/clase-virtual.svg",
    alt: "Clase virtual en NovaClass: una docente explica en video, los estudiantes participan y se ve el temario y el progreso del curso.",
    width: 1200,
    height: 680,
};

export const HERO_FEATURES: readonly FeatureItem[] = [
    {
        id: "cursos-a-medida",
        icon: LayoutDashboard,
        title: "Cursos a tu medida",
        description: "El docente decide cómo presentar cada clase",
    },
    {
        id: "evaluaciones",
        icon: BookOpenCheck,
        title: "Evaluaciones dinámicas",
        description: "Quiz, exámenes y tareas con calificación",
    },
    {
        id: "comunidad",
        icon: Users,
        title: "Aprendizaje en comunidad",
        description: "Comentarios, preguntas y respuestas por clase",
    },
    {
        id: "certificados",
        icon: Award,
        title: "Certificados",
        description: "Al cumplir las condiciones del curso",
    },
];

export const STEPS: readonly StepItem[] = [
    {
        id: "crea",
        title: "El docente crea su curso",
        description: "Organiza módulos y clases, carga videos y materiales, y define quién puede tomarlo.",
    },
    {
        id: "evalua",
        title: "Define cómo se evalúa",
        description: "Agrega tareas, quiz y exámenes, y las condiciones para aprobar el curso.",
    },
    {
        id: "aprende",
        title: "Los participantes aprenden",
        description: "Avanzan a su ritmo, ven su progreso y resuelven dudas con el docente y sus compañeros.",
    },
    {
        id: "certifica",
        title: "Obtienen su certificado",
        description: "Al cumplir las condiciones, descargan un certificado del curso.",
    },
];

export const AUDIENCES: readonly AudienceItem[] = [
    {
        id: "docentes",
        icon: Presentation,
        title: "Docentes",
        description: "Diseñan y publican cursos gratuitos, y también pueden tomar cursos de otros docentes.",
        points: [
            "Cursos 100% configurables",
            "Elige si tu curso es para docentes, estudiantes o ambos",
            "Construye en equipo con co-docentes",
        ],
        image: {
            src: "/images/landing/docentes.svg",
            alt: "Docente organizando los módulos y lecciones de su curso.",
            width: 640,
            height: 400,
        },
    },
    {
        id: "estudiantes",
        icon: GraduationCap,
        title: "Estudiantes",
        description: "Exploran el catálogo, se inscriben y avanzan en los cursos abiertos para ellos.",
        points: ["Cursos gratuitos y públicos", "Progreso y calificaciones en un solo lugar", "Certificado al aprobar"],
        image: {
            src: "/images/landing/estudiantes.svg",
            alt: "Estudiantes siguiendo una clase en línea desde el portátil y el celular.",
            width: 640,
            height: 400,
        },
    },
];
