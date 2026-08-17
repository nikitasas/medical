/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',  // ← экспорт в статические HTML файлы
  
  // Если ваш репозиторий называется "medical", раскомментируйте:
  // basePath: '/medical',
  // assetPrefix: '/medical',
  
  images: {
    unoptimized: true,  // GitHub Pages не поддерживает оптимизацию изображений
  },
  
  // Отключаем строгий режим для продакшена
  reactStrictMode: true,
  
  // Включаем trailing slash для лучшей совместимости с GitHub Pages
  trailingSlash: true,
};

module.exports = nextConfig;
