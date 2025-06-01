import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  // async rewrites() {
  //   return [
  //     {
  //       source: "/api/:path*", // Todas las solicitudes que empiezan con /api/ en tu Next.js
  //       destination: "https://127.0.0.1:8000/api/:path*", // Serán redirigidas a tu API de Laravel
  //     },
  //   ];
  // },
};

export default nextConfig;
