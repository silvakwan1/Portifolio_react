import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { CONTACT_INFO } from "@/data/contact";
import { PROJECTS } from "@/data/projects";
import { SERVICES } from "@/data/services";
import { TECH_STACK } from "@/data/stack";

const spaceGrotesk = localFont({
  src: "./fonts/SpaceGrotesk.woff2",
  weight: "400 700",
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = localFont({
  src: "./fonts/PlusJakartaSans.woff2",
  weight: "400 700",
  variable: "--font-sans",
  display: "swap",
});

const siteTitle = "Kauan Silva | Desenvolvedor Full Stack — Aplicativos e Sistemas";
const siteDescription =
  "Desenvolvedor Full Stack especializado em aplicativos móveis, sistemas empresariais, plataformas web e APIs sob medida para empresas e empreendedores. Silva Software.";

export const viewport: Viewport = {
  themeColor: "#0B0B0D",
};

export const metadata: Metadata = {
  metadataBase: new URL(CONTACT_INFO.domain),
  applicationName: CONTACT_INFO.brandName,
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Kauan Silva",
    "Silva Software",
    "Desenvolvedor Full Stack",
    "desenvolvimento de aplicativos",
    "sistemas empresariais sob medida",
    "desenvolvimento web Next.js React",
    "criação de APIs REST",
    "consultoria de software",
    "React Native",
    "Laravel",
    "Node.js",
    "PostgreSQL",
  ],
  category: "technology",
  authors: [{ name: CONTACT_INFO.ownerName, url: CONTACT_INFO.domain }],
  creator: CONTACT_INFO.ownerName,
  publisher: CONTACT_INFO.brandName,
  alternates: {
    canonical: `${CONTACT_INFO.domain}/`,
    languages: {
      "pt-BR": `${CONTACT_INFO.domain}/`,
    },
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: `${CONTACT_INFO.domain}/`,
    siteName: "Silva Software — Kauan Silva",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Kauan Silva — Desenvolvedor Full Stack | Silva Software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${CONTACT_INFO.domain}/#person`,
      name: CONTACT_INFO.ownerName,
      jobTitle: CONTACT_INFO.roleTitle,
      url: `${CONTACT_INFO.domain}/`,
      image: `${CONTACT_INFO.domain}/og-image.png`,
      email: `mailto:${CONTACT_INFO.email}`,
      telephone: `+${CONTACT_INFO.whatsappNumber}`,
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "UDF — Centro Universitário do Distrito Federal",
      },
      knowsAbout: TECH_STACK.flatMap((category) => category.items),
      worksFor: { "@id": `${CONTACT_INFO.domain}/#organization` },
      sameAs: [CONTACT_INFO.linkedinUrl, CONTACT_INFO.githubUrl],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${CONTACT_INFO.domain}/#organization`,
      name: CONTACT_INFO.brandName,
      url: `${CONTACT_INFO.domain}/`,
      logo: `${CONTACT_INFO.domain}${CONTACT_INFO.logoPath}`,
      image: `${CONTACT_INFO.domain}/og-image.png`,
      description: siteDescription,
      email: CONTACT_INFO.email,
      telephone: `+${CONTACT_INFO.whatsappNumber}`,
      founder: { "@id": `${CONTACT_INFO.domain}/#person` },
      areaServed: {
        "@type": "Country",
        name: "Brazil",
      },
      availableLanguage: ["Portuguese"],
      sameAs: [CONTACT_INFO.linkedinUrl, CONTACT_INFO.githubUrl],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços de Desenvolvimento de Software",
        itemListElement: SERVICES.map((service, index) => ({
          "@type": "Offer",
          position: index + 1,
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${CONTACT_INFO.domain}/#website`,
      url: `${CONTACT_INFO.domain}/`,
      name: siteTitle,
      description: siteDescription,
      inLanguage: "pt-BR",
      publisher: { "@id": `${CONTACT_INFO.domain}/#organization` },
    },
    {
      "@type": "ItemList",
      "@id": `${CONTACT_INFO.domain}/#projects`,
      name: "Projetos de Kauan Silva",
      itemListElement: PROJECTS.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.title,
        description: project.description,
        url: project.liveUrl ?? project.repoUrl ?? `${CONTACT_INFO.domain}/#projetos`,
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${spaceGrotesk.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen bg-[var(--color-black)] text-[var(--color-white)] antialiased selection:bg-[var(--color-yellow)] selection:text-[var(--color-black)]">
        <a href="#conteudo-principal" className="skip-link">
          Pular para o conteúdo principal
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
