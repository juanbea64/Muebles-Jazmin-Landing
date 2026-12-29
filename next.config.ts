import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Fija la raíz del workspace en esta carpeta (evita que Next tome un lockfile padre)
  turbopack: {
    root: path.resolve(__dirname),
  },

  // Enable static export
  output: 'export',
  
  // Trailing slash para mejor compatibilidad con hosting estático
  trailingSlash: true,
  
  // Si vas a desplegar en una subcarpeta, descomenta y modifica:
  // basePath: '/mi-subcarpeta',
  // assetPrefix: '/mi-subcarpeta/',
  
  // Enable strict mode for better development experience
  reactStrictMode: true,
  
  // Image optimization configuration
  images: {
    // InfinityFree no soporta optimizador de imágenes de Next.js
    unoptimized: true,
  },

  // Compiler optimizations
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  // Performance optimizations
  poweredByHeader: false,
};

export default nextConfig;
