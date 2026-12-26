import type { Metadata } from 'next';
import StructuredData from '@/components/StructuredData';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: "Contact Riding | Rent a Vehicle or Become a Rental Partner in Varanasi",
  description: "Contact Riding by Shitlas to rent a bike, scooty or car in Varanasi, or to list your rental fleet as a partner. Call, WhatsApp or send a request. Open daily 7 AM to 9 PM.",
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Riding by Shitlas",
    "url": `${siteConfig.url}/contact`,
    "mainEntity": {
      "@type": "LocalBusiness",
      "@id": `${siteConfig.url}/#business`,
      "name": "Riding by Shitlas",
      "url": siteConfig.url,
      "image": `${siteConfig.url}/og-image.jpg`,
      "logo": `${siteConfig.url}/logo.png`,
      "telephone": siteConfig.contact.phone,
      "email": siteConfig.contact.email,
      "priceRange": "₹299 - ₹799",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Near Varanasi Cantonment Railway Station, Mahmoorganj",
        "addressLocality": "Varanasi",
        "addressRegion": "Uttar Pradesh",
        "postalCode": "221002",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": siteConfig.contact.coordinates.latitude,
        "longitude": siteConfig.contact.coordinates.longitude
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": siteConfig.contact.businessHours.open,
        "closes": siteConfig.contact.businessHours.close
      },
      "areaServed": ["Varanasi", "Sigra", "BHU", "Assi Ghat", "Lanka", "Sarnath", "Godowlia", "Mahmoorganj"]
    }
  };

  return (
    <>
      <StructuredData data={contactSchema} />
      {children}
    </>
  );
}
