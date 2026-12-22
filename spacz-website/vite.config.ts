import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'
import { faqs } from './src/data/faqs.ts'
import { SUPPORT_EMAIL } from './src/lib/contact.ts'

const SITE_URL = 'https://spacz.in/'

/**
 * Adds schema.org structured data to index.html so search engines can read it without
 * running JavaScript. The FAQ answers come from src/data/faqs.ts, the same list the
 * FAQ section renders, so the two cannot drift apart.
 */
function structuredData(): Plugin {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}#organization`,
        name: 'SPACZ',
        url: SITE_URL,
        logo: `${SITE_URL}apple-touch-icon.png`,
        email: SUPPORT_EMAIL,
        description: 'SPACZ is a platform for discovering and booking study spaces in India.',
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
        name: 'SPACZ',
        url: SITE_URL,
        inLanguage: 'en-IN',
        publisher: { '@id': `${SITE_URL}#organization` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}#faq`,
        mainEntity: faqs.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: { '@type': 'Answer', text: a },
        })),
      },
    ],
  }
  // Escape "<" so no text in the data can close the <script> tag early.
  const json = JSON.stringify(graph).replace(/</g, '\\u003c')

  return {
    name: 'spacz-structured-data',
    transformIndexHtml: () => [
      { tag: 'script', attrs: { type: 'application/ld+json' }, children: json, injectTo: 'head' },
    ],
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), structuredData()],
})
