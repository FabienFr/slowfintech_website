import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permet un build de contrôle (Lighthouse) sans toucher au .next du serveur de développement
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
  // Mémoïsation automatique des composants (stable depuis Next 16)
  reactCompiler: true,
  async redirects() {
    return [
      { source: "/ambassadeurs", destination: "/tarifs", permanent: true },
      { source: "/etre-ambassadeurs", destination: "/tarifs", permanent: true },
    ];
  },
};

export default nextConfig;
