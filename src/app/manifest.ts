import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Aryan Portfolio & Solutions Partner",
    short_name: "Aryan Portfolio",
    description: "Professional Flutter Developer, Full-Stack Engineer, and AI Integration Partner.",
    start_url: "/",
    display: "standalone",
    background_color: "#030303",
    theme_color: "#0d9488",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
