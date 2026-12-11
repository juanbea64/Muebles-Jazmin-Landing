import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
