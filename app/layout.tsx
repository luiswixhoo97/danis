import type { Metadata, Viewport } from "next";
import { Montserrat, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeScript } from "./components/theme-script";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://conectiva.example"),
  title: {
    default: "Conectiva — Transformamos tu infraestructura en ventaja competitiva",
    template: "%s · Conectiva",
  },
  description:
    "Servicios de IT, desarrollo de software, ciberseguridad y consultoría tecnológica para comercios y empresas que quieren crecer sin fricción.",
  keywords: [
    "servicios IT",
    "desarrollo de software",
    "ciberseguridad",
    "consultoría tecnológica",
    "Conectiva",
  ],
  openGraph: {
    title: "Conectiva — Servicios IT y Desarrollo de Software",
    description:
      "Diseñamos, implementamos y operamos la tecnología que tu negocio necesita para crecer.",
    type: "website",
    locale: "es_LA",
  },
};

export const viewport: Viewport = {
  themeColor: "#0F172A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      data-theme="dark"
      className={`${montserrat.variable} ${jetbrainsMono.variable} h-full overflow-x-hidden antialiased`}
    >
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-full flex flex-col font-sans text-ink-50 overflow-x-hidden touch-pan-y">
        {children}
      </body>
    </html>
  );
}
