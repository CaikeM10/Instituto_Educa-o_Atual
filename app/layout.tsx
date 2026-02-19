import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.institutodeeducacaoatual.com.br"),

  title: {
    default: "Instituto de Educação Atual | Processo Seletivo 2026",
    template: "%s | Instituto de Educação Atual",
  },

  description:
    "O Instituto de Educação Atual é referência em processos seletivos para professores e diretores. Inscrições abertas para o Processo Seletivo 2026 com transparência, seriedade e compromisso com a educação pública.",

  keywords: [
    "processo seletivo professores",
    "processo seletivo diretores",
    "instituto de educação atual",
    "processo seletivo 2026",
    "educação pública",
    "seleção de professores",
    "seleção de diretores escolares",
    "consultoria educacional",
  ],

  authors: [{ name: "Instituto de Educação Atual" }],
  creator: "Instituto de Educação Atual",
  publisher: "Instituto de Educação Atual",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://www.institutodeeducacaoatual.com.br",
    siteName: "Instituto de Educação Atual",
    title: "Processo Seletivo 2026 | Instituto de Educação Atual",
    description:
      "Inscrições abertas para o Processo Seletivo 2026. Seleção de professores e diretores com transparência e excelência educacional.",
    images: [
      {
        url: "/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Instituto de Educação Atual - Processo Seletivo 2026",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Instituto de Educação Atual | Processo Seletivo 2026",
    description:
      "Inscrições abertas para o Processo Seletivo 2026. Professores e diretores para redes municipais.",
    images: ["/og-image.webp"],
  },

  icons: {
    icon: "/logo_1fvc.png",
    shortcut: "/logo_1fvc.png",
    apple: "/logo_1fvc.png.",
  },
};

export const viewport: Viewport = {
  themeColor: "#6d28d9",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased`}
      >
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              name: "Instituto de Educação Atual",
              url: "https://www.institutodeeducacaoatual.com.br",
              logo: "https://www.institutodeeducacaoatual.com.br/logo_1.png",
              description:
                "O Instituto de Educação Atual é referência em processos seletivos para professores e diretores, atuando com transparência, seriedade e compromisso com a educação pública.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Rua Furtado Jales, 228 - Sala 01 - Centro",
                addressLocality: "Buriti dos Montes",
                addressRegion: "PI",
                postalCode: "64345-000",
                addressCountry: "BR",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+55-86-8145-2770",
                contactType: "customer service",
                areaServed: "BR",
                availableLanguage: ["Portuguese"],
              },
              sameAs: ["https://instagram.com/institutodeeducacaoatual"],
            }),
          }}
        />
      </body>
    </html>
  );
}
