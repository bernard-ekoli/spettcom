import { About } from '@/components/site/about'
import { Contact } from '@/components/site/contact'
import { Footer } from '@/components/site/footer'
import { Hero } from '@/components/site/hero'
import { Navbar } from '@/components/site/navbar'
import { Portfolio } from '@/components/site/portfolio'
import { Services } from '@/components/site/services'
import { WhatsAppFloat } from '@/components/site/whatsapp-float'
import { contact, facebookUrl, heroImage, services, site } from '@/lib/site-data'

const areaServed = { '@type': 'Country', name: site.serviceArea }

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: site.name,
  description: site.seoDescription,
  url: site.url,
  logo: new URL(site.logo.src, site.url).toString(),
  image: new URL(heroImage.src, site.url).toString(),
  telephone: contact.callPhone.dial,
  address: {
    '@type': 'PostalAddress',
    streetAddress: contact.address.street,
    addressLocality: contact.address.locality,
    addressRegion: contact.address.region,
    addressCountry: 'NG',
  },
  areaServed,
  makesOffer: services.map((service) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: service.title, description: service.summary, areaServed },
  })),
  ...(facebookUrl ? { sameAs: [facebookUrl] } : {}),
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:font-bold focus:text-accent-foreground"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
