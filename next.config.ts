import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  images: {
    // Usar remotePatterns es la forma recomendada en Next.js 13+
    remotePatterns: [
      {
        protocol: "http", // El protocolo de tu servidor Laravel
        hostname: "localhost", // El hostname de tu servidor Laravel
        port: "8000", // El puerto de tu servidor Laravel
        pathname: "/storage/**", // La ruta específica donde Laravel sirve los archivos públicos
      },
    ],
    // Si estás en una versión anterior a Next.js 13 o prefieres la sintaxis más simple,
    // también puedes usar 'domains' (descomenta la línea de abajo y comenta 'remotePatterns'):
    // domains: ['localhost'],
  },
};

export default nextConfig;
