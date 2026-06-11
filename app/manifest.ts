import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'ROY TV',
    short_name: 'ROY TV',
    description: 'Premium Live TV streaming platform. Developed by Sovrab Roy.',
    start_url: '/',
    display: 'standalone',
    background_color: '#080808',
    theme_color: '#080808',
    icons: [
      {
        src: '/icon',
        sizes: 'any',
        type: 'image/png',
      }
    ],
  }
}
