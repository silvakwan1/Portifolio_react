import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Silva Software — Kauan Silva | Desenvolvedor Full Stack",
    short_name: "Silva Software",
    description:
      "Desenvolvimento de aplicativos móveis, sistemas empresariais, plataformas web, APIs e consultorias sob medida.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B0B0D",
    theme_color: "#0B0B0D",
    lang: "pt-BR",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
