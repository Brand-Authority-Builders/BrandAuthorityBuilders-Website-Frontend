// components/Layout.jsx
import Head from 'next/head'
import Script from 'next/script'
import Header from './Header'
import Footer from './Footer'
import Link from 'next/link'

const SITE = {
  name: 'Brand Authority Builders',
  description: 'SEO Agency for US & UK Brands — Rank higher, grow traffic, and get predictable revenue.',
  url: 'https://your-domain.com', // <-- change this to your production domain
  logo: 'https://your-domain.com/logo.png', // <-- change
  contactEmail: 'email@example.com', // <-- change
}

export default function Layout({ children, meta = {} }) {
  const title = meta.title ? `${meta.title} — ${SITE.name}` : SITE.name
  const description = meta.description || SITE.description
  const url = meta.url || SITE.url
  const image = meta.image || `${SITE.url}/og-default.png`

  const orgLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    url: SITE.url,
    logo: SITE.logo,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        email: SITE.contactEmail,
        contactType: 'customer support',
        areaServed: ['US','GB'],
        availableLanguage: ['English']
      }
    ]
  }

  const websiteLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    url: SITE.url,
    name: SITE.name,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE.url}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  }

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={image} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href={url} />

        {/* Prefetch common third-party endpoints (optional) */}
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Add more links (CDNs) here if used */}
      </Head>

      {/* JSON-LD structured data (server-rendered) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
      />

      {/* Analytics placeholder - load lazily on the client. Replace src or inline with your CMP logic */}
      {/* Example shows lazy-onload script tag; replace with CMP gating as needed */}
      <Script id="analytics" strategy="lazyOnload">
        {`/* analytics snippet goes here (wrap with consent checks) */`}
      </Script>

      {/* Accessibility skip link */}
      <Link href="#content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-white px-3 py-2 rounded z-50">
        Skip to content
      </Link>

      <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        <Header />

        {/* Main content region; pages should use id="content" for skip links */}
        <main id="content" className="flex-1">
          {children}
        </main>

        <Footer />
      </div>
    </>
  )
}
