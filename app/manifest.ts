import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Skill Arena", short_name: "Skill Arena", start_url: "/", display: "standalone", background_color: "#050b1f", theme_color: "#050b1f",
    icons: [192, 512].map(n => ({ src: `/icon-${n}.png`, sizes: `${n}x${n}`, type: "image/png" })) };
}
