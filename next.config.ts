import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Статический сайт: `npm run build` складывает готовые файлы в out/
  output: "export",
  trailingSlash: true, // каждый раздел это папка с index.html
};

export default nextConfig;
