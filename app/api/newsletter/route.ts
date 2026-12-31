import { newsletterRoute } from '@tamable/blog-kit/newsletter'

export const dynamic = 'force-dynamic'

// The signup form's route: whether signups are open, and passing one on to Tamable without showing browsers the key.
export const { GET, POST } = newsletterRoute({
  apiUrl: process.env.TAMABLE_API_URL || 'https://api.tamable.app/api/v1',
  readKey: process.env.TAMABLE_READ_KEY ?? '',
  ipHeader: process.env.TAMABLE_IP_HEADER,
})
