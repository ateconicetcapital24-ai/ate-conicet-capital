import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ATE CONICET Capital | Organización y derechos",
  description: "Sitio institucional de la Junta Interna de ATE CONICET Capital. Información gremial, formación, acción social y afiliación."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
