import { Helmet } from 'react-helmet-async'
import { useLang } from '../context/LanguageContext'

const BASE_URL = 'https://salsaflow.no'
const LOGO = `${BASE_URL}/salsaflow-oslo-logo-339.png`

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'DanceSchool',
      '@id': `${BASE_URL}/#school`,
      name: 'Salsaflow Oslo',
      description: 'Salsa classes in Oslo for all levels — group, private and custom courses.',
      url: `${BASE_URL}/`,
      logo: LOGO,
      image: `${BASE_URL}/salsaflow-salsa-class.jpg`,
      telephone: '+4740882818',
      email: 'daniel@salsaflow.no',
      slogan: 'Dance, connection and community',
      priceRange: '1000–3200 NOK',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Ebbells gate 1',
        addressLocality: 'Oslo',
        addressCountry: 'NO',
        postalCode: '0183',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 59.9139,
        longitude: 10.7522,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Tuesday',
          opens: '19:00',
          closes: '21:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Thursday',
          opens: '19:00',
          closes: '21:00',
        },
      ],
      founder: {
        '@type': 'Person',
        name: 'Daniel Pizarro',
        jobTitle: 'Dance Instructor & Founder',
        knowsAbout: ['Salsa', 'Bachata', 'Brazilian Zouk', 'Contact Improvisation'],
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '5.0',
        reviewCount: '3',
        bestRating: '5',
        worstRating: '1',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Dance Classes',
        itemListElement: [
          { '@type': 'Offer', name: 'Group Salsa Class', price: '1000', priceCurrency: 'NOK' },
          { '@type': 'Offer', name: 'Private Lesson', priceCurrency: 'NOK' },
          { '@type': 'Offer', name: 'Drop-in Class', price: '200', priceCurrency: 'NOK' },
        ],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      url: `${BASE_URL}/`,
      name: 'Salsaflow Oslo',
      inLanguage: ['en', 'nb'],
    },
  ],
}

export default function SEOHead() {
  const { lang, t } = useLang()
  const seo = t.seo

  return (
    <Helmet>
      <html lang={lang === 'no' ? 'nb' : 'en'} />
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="keywords" content={seo.keywords} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={`${BASE_URL}/`} />

      {/* hreflang */}
      <link rel="alternate" hrefLang="en" href={`${BASE_URL}/`} />
      <link rel="alternate" hrefLang="nb" href={`${BASE_URL}/`} />
      <link rel="alternate" hrefLang="x-default" href={`${BASE_URL}/`} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={`${BASE_URL}/`} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={`${BASE_URL}/salsaflow-salsa-class.jpg`} />
      <meta property="og:locale" content={lang === 'no' ? 'nb_NO' : 'en_US'} />
      <meta property="og:locale:alternate" content={lang === 'no' ? 'en_US' : 'nb_NO'} />
      <meta property="og:site_name" content="Salsaflow Oslo" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={`${BASE_URL}/salsaflow-salsa-class.jpg`} />

      {/* Structured data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  )
}
