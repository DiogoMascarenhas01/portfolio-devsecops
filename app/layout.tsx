import type { Metadata } from "next";
import localFont from "next/font/local";
import { Providers } from "@/components/providers";
import { Header } from "@/components/header";
import { BootScreen } from "@/components/boot-screen";
import { site } from "@/data/site";
import "./globals.css";
const display = localFont({ variable: "--font-chakra", src: [
  { path: "./fonts/chakra-petch-latin-500-normal.woff2", weight: "500" },
  { path: "./fonts/chakra-petch-latin-600-normal.woff2", weight: "600" },
  { path: "./fonts/chakra-petch-latin-700-normal.woff2", weight: "700" },
] });
const sans = localFont({ variable: "--font-plex-sans", src: [
  { path: "./fonts/ibm-plex-sans-latin-400-normal.woff2", weight: "400" },
  { path: "./fonts/ibm-plex-sans-latin-500-normal.woff2", weight: "500" },
  { path: "./fonts/ibm-plex-sans-latin-600-normal.woff2", weight: "600" },
] });
const mono = localFont({ variable: "--font-plex-mono", src: [
  { path: "./fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400" },
  { path: "./fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500" },
] });
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Diogo Mascarenhas | DevSecOps", template: "%s | DIOGOSEC" },
  description: site.descricao,
  openGraph: { title: "Diogo Mascarenhas | DevSecOps", description: site.descricao, type: "website", locale: "pt_BR", images: ["/diogo-hd.jpg"] },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="antialiased">
        <Providers>
          <a href="#conteudo" className="sr-only z-[60] rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Ir para o conteúdo</a>
          <BootScreen />
          <Header />
          <main id="conteudo">{children}</main>
          <footer className="border-t px-5 py-10 text-center font-mono text-xs text-muted-foreground">
            <p>Forjado com código e café</p>
            <p className="mt-2"><a className="hover:text-primary" href={`mailto:${site.email}`}>{site.email}</a></p>
            <p className="mt-2">© 2026 DIOGOSEC</p>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
