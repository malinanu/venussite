import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Venus Productions',
    short_name: 'Venus Productions',
    description:
      'Venus Productions creates Sri Lankan films and teledramas, and brings celebrated Sri Lankan artists to live concert and stage drama audiences across Australia.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0B0908',
    theme_color: '#D6AE5C',
    icons: [
      {
        src: '/icon.png',
        sizes: 'any',
        type: 'image/png',
      },
      {
        src: '/apple-icon.png',
        sizes: 'any',
        type: 'image/png',
      },
    ],
  }
}
