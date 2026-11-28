import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Healthy Fox',
    short_name: 'Healthy Fox',
    description:
      'Тарелка по правилу Гарварда, трекер воды, дневник питания, ' +
      'здоровые рецепты и база знаний.',
    lang: 'ru',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#f6eedd',
    theme_color: '#1e3b2c',
    categories: ['health', 'food', 'lifestyle'],
    icons: [
      {
        src: '/icons/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/maskable-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
    shortcuts: [
      { name: 'Тарелочька', url: '/harvard-plate' },
      { name: 'Водичька', url: '/water-tracker' },
      { name: 'Дневник питания', url: '/food-diary' },
    ],
  };
}
