import type { Metadata } from "next";
import { Newsreader, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const serif = Newsreader({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.denuardev.com"),
  title: "Denuar Ramos · Científico de datos y ML Engineer",
  description:
    "Portafolio de Denuar Andrés Ramos Lezama, científico de datos y ML engineer en Bogotá. Agentes de voz, RAG híbrido, visión por computador y modelos predictivos en producción.",
  openGraph: {
    title: "Denuar Ramos · Científico de datos y ML Engineer",
    description:
      "Agentes de voz, RAG híbrido y modelos predictivos que llegan a producción, y que se miden.",
    locale: "es_CO",
    type: "website",
  },
};

// Aplica el tema guardado antes del primer pintado para evitar parpadeo.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${serif.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
