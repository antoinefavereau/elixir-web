import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Élixir",
  description: "Site web de Élixir",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased min-h-screen flex flex-col">
        {children}
        <footer className="flex items-center justify-between p-4">
          <p className="text-sm">Élixir © 2026 - Tous droits réservés</p>
          <div className="flex items-center gap-2">
            <Link href="/privacy" className="text-sm">
              Politique de confidentialité
            </Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
