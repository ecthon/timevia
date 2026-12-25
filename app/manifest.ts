import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Timevia · Oliveira Barbearia",
    short_name: "Timevia",
    description: "Agendamento da Oliveira Barbearia",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f8f6",
    theme_color: "#0f766e",
    lang: "pt-BR",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
