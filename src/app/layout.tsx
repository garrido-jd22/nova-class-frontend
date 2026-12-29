import type { Metadata } from "next";
import PlatformConfigProvider from "@/components/providers/platform-config-provider";
import InlineScript from "@/components/ui/inline-script";
import Toaster from "@/components/ui/toaster";
import { SITE } from "@/config/site";
import { inter } from "@/lib/fonts";
import { getPlatformConfig } from "@/lib/server/platform-config";
import { sidebarInitScript } from "@/lib/services/sidebar.service";
import { themeInitScript } from "@/lib/services/theme.service";
import "./globals.css";

export const metadata: Metadata = {
    title: {
        default: `${SITE.name} | ${SITE.tagline}`,
        template: `%s | ${SITE.name}`,
    },
    description: SITE.description,
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
    const config = await getPlatformConfig();
    return (
        <html
            lang="es"
            data-color={config.color}
            data-scroll-behavior="smooth"
            className={`${inter.variable} h-full antialiased motion-safe:scroll-smooth`}
            suppressHydrationWarning
        >
            <head>
                <InlineScript html={`${themeInitScript};${sidebarInitScript}`} />
            </head>
            <body className="min-h-full font-sans">
                <PlatformConfigProvider value={config}>
                    {children}
                    <Toaster />
                </PlatformConfigProvider>
            </body>
        </html>
    );
}
