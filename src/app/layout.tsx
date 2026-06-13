import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Figurinhas Copa ⚽ | Crie Sua Figurinha Personalizada de Copa do Mundo",
  description: "Crie sua figurinha personalizada de Copa do Mundo com Inteligência Artificial. Preencha o formulário, veja a prévia e receba sua figurinha pronta para imprimir!",
  keywords: "figurinha, copa do mundo, futebol, personalizada, álbum, figurinha de futebol, FIFA, colecionador",
  openGraph: {
    title: "Figurinhas Copa ⚽ | Sua Figurinha Personalizada",
    description: "Transforme sua foto em uma figurinha oficial de Copa do Mundo com IA!",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
