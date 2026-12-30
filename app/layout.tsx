import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "ATE CONICET Capital | Junta Interna", description: "Sitio institucional de la Junta Interna de ATE CONICET Capital. Organización, derechos laborales, acción social, formación y contacto." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="es"><body>{children}</body></html>; }