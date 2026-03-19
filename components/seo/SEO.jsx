import Head from 'next/head'

export default function SEO({ title, description, url, image, children }) {
  const siteTitle = title ? `${title} — Brand Authority Builders` : 'Brand Authority Builders'
  const metaDesc = description || 'Helping brands grow digitally at a global level.'
  const metaUrl = url || 'https://brandauthoritybuilders.com'
  const logo = image || `${metaUrl}/logo.png`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Brand Authority Builders',
    url: metaUrl,
    logo: logo,
  }

  return (
    <Head>
      <title>{siteTitle}</title>
      <meta name="description" content={metaDesc} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:url" content={metaUrl} />
      <meta property="og:image" content={logo} />
      <meta property="og:site_name" content="Brand Authority Builders" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </Head>
  )
}
