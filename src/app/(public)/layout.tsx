import Footer from "@/components/layout/footer/footer";
import Header from "@/components/layout/header/header";

/** Grupo de rutas públicas: comparte header y footer sin añadir nada a la URL. */
export default function PublicLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            <Header />
            <main>{children}</main>
            <Footer />
        </>
    );
}
