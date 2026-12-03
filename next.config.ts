import type { NextConfig } from "next";

// Для GitHub Pages сайт лежит в подпапке (например, /html-css-js): её задаёт BASE_PATH при сборке.
// Локально и на своём домене переменная не нужна.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Статический сайт: `npm run build` складывает готовые файлы в out/
  output: "export",
  trailingSlash: true, // каждый раздел это папка с index.html
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
