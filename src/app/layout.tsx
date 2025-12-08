import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TaxID.ai - Fature em Dólar",
  description: "Abra sua empresa nos EUA com IA. Sem honorários profissionais, apenas taxas obrigatórias do governo.",
  openGraph: {
    title: "TaxID.ai - Abra sua Empresa nos EUA",
    description: "Abra sua LLC ou Corp nos EUA sem custos de honorários.",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "TaxID.ai",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="font-inter antialiased">
        {children}
      </body>
    </html>
  );
}
