import Link from 'next/link';
import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { locations } from '@/lib/locations';
import { vehicles } from '@/lib/pricing';
import { siteConfig, getBookingUrl, getWhatsAppPartnerUrl } from '@/lib/config';
import QuickBookWidget from '@/components/QuickBookWidget';
import Image from 'next/image';
import AppDownload from '@/components/AppDownload';
import PhotoCredit from '@/components/PhotoCredit';
import { photos } from '@/lib/images';

// Dynamic imports for performance
const LocationCard = dynamic(() => import('@/components/LocationCard'), {
  loading: () => <div className="h-28 bg-dark-50 animate-pulse rounded-2xl border border-dark-200/50"></div>
});
const FAQItem = dynamic(() => import('@/components/FAQItem'));
const StructuredData = dynamic(() => import('@/components/StructuredData'));

export const metadata: Metadata = {
  title: "Bike, Scooty & Car Rental in Varanasi | Compare Rates from ₹299/day",
  description: "Riding by Shitlas compares bike, scooty and car rentals from verified local partners in Varanasi. Honda Activa, TVS Jupiter, Royal Enfield and more near Cantt, BHU, Assi Ghat and Sigra.",
  keywords: [
    "bike rental in varanasi",
    "scooty rental in varanasi",
    "car rental in varanasi",
    "rent scooty in banaras",
    "rent bike in kashi",
    "self drive rental varanasi",
    "compare rental rates varanasi",
    "activa on rent in varanasi",
    "riding by shitlas"
  ],
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: "Bike, Scooty & Car Rental in Varanasi | Riding by Shitlas",
    description: "One place to compare rentals from verified local partners in Varanasi. Bikes and scooties from ₹299/day.",
    url: siteConfig.url,
    type: 'website',
  },
};

const faqs = [
  {
    question: "What is Riding by Shitlas?",
    answer: "Riding is a rental aggregator from Shitlas. We bring verified local bike, scooty and car rental partners onto one platform so you can compare rates, facilities and pickup options in one place instead of visiting shop after shop. We are live in Varanasi (Kashi) and expanding to more cities."
  },
  {
    question: "Is Riding a rental company, or do you list other businesses?",
    answer: "Riding is a platform, not a single rental shop. The vehicles belong to independent local rental partners who use the Riding app to manage bookings and list their best rates. You book through Riding and pick up from the partner nearest to you."
  },
  {
    question: "How do I book a bike, scooty or car in Varanasi?",
    answer: "Tell us what you want to rent, where you want to pick it up and for how many days. We take you to the booking page to compare rates from partners. On mobile we suggest the Riding app for the fastest booking, and you can also chat with us on WhatsApp."
  },
  {
    question: "Do I have to pay anything to use Riding?",
    answer: "Searching and comparing is free. You pay the rental rate shown by the partner, plus any refundable security deposit the partner requires at pickup. Fuel is not included."
  },
  {
    question: "I run a bike, scooty or car rental business. How do I join?",
    answer: "Rental businesses can join as partners, list their fleet and manage bookings through the Riding app. Message us on WhatsApp or use the contact page and our team will walk you through onboarding."
  },
  {
    question: "What is the minimum age and requirement to rent a two-wheeler?",
    answer: "You must be at least 18 years old and hold a valid government-issued two-wheeler driving license. Both Indian and international driving permits are accepted."
  },
  {
    question: "Do I need to pay a security deposit?",
    answer: "Most partners ask for a refundable security deposit (typically ₹1,000 to ₹1,500 for two-wheelers), returned via UPI or cash when you bring the vehicle back in good condition. The exact amount is shown by the partner."
  },
  {
    question: "What documents are needed for rental?",
    answer: "You need your original Driving License, an Aadhar Card (or Passport / Voter ID), and hotel booking confirmation or local address proof. Verification at pickup is quick."
  },
  {
    question: "Are helmets provided with the rental?",
    answer: "Partners include a helmet with every scooty and bike rental. A pillion helmet is usually available for a small extra charge; confirm with the partner when booking."
  },
  {
    question: "What happens if a vehicle breaks down or has a flat tire?",
    answer: "Our rental partners provide roadside assistance across Varanasi. Message us your location on WhatsApp and we will coordinate with the partner to get help or a replacement to you."
  },
  {
    question: "Can I pick up at Varanasi Cantt Railway Station and return near Assi Ghat?",
    answer: "Often yes. Our partners cover areas including Cantt Station, Assi Ghat, Sigra and BHU Lanka. Request a different drop-off area when booking and the partner will confirm."
  },
  {
    question: "Is fuel included in the rental price?",
    answer: "No, fuel is not included. Vehicles are provided with sufficient fuel to reach the nearest petrol station, and you can return with the same level or settle consumed fuel directly."
  },
  {
    question: "Can I take the scooty or bike outside Varanasi to Sarnath or Chunar?",
    answer: "Yes. Trips to Sarnath, Ramnagar Fort and Chunar are fine. For longer inter-city trips, tell the partner when you confirm your booking."
  }
];

export default function HomePage() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Shitlas",
    "url": siteConfig.url,
    "logo": `${siteConfig.url}/logo.png`,
    "brand": { "@type": "Brand", "name": "Riding" },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": siteConfig.contact.phone,
      "email": siteConfig.contact.email,
      "contactType": "customer support",
      "areaServed": "IN",
      "availableLanguage": ["English", "Hindi"]
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Riding by Shitlas",
    "url": siteConfig.url,
    "description": siteConfig.description,
    "inLanguage": "en-IN",
    "publisher": { "@type": "Organization", "name": "Shitlas" }
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Bike, scooty and car rental comparison in Varanasi",
    "serviceType": "Vehicle rental marketplace",
    "provider": { "@type": "Organization", "name": "Riding by Shitlas", "url": siteConfig.url },
    "areaServed": { "@type": "City", "name": "Varanasi" },
    "description": "Compare daily rates and facilities from verified local bike, scooty and car rental partners in Varanasi, with pickup near Cantt Station, BHU, Assi Ghat, Sigra and Godowlia.",
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "INR",
      "lowPrice": "299",
      "highPrice": "799",
      "offerCount": vehicles.length
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
    }))
  };

  const findRideUrl = getBookingUrl({ customText: "Hi! I want to compare bike, scooty and car rentals in Varanasi." });

  return (
    <>
      <StructuredData data={organizationSchema} />
      <StructuredData data={websiteSchema} />
      <StructuredData data={serviceSchema} />
      <StructuredData data={faqSchema} />

      {/* 1. Hero */}
      <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 bg-gradient-to-b from-primary-50 via-white to-white">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[380px] bg-primary-300/25 rounded-full blur-[120px] pointer-events-none -z-10"
          aria-hidden="true"
        />

        <div className="container-custom px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-primary-200 shadow-subtle mb-6 animate-fadeIn">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-dark-800">
                Now live in Varanasi (Kashi)
              </span>
              <span className="text-[10px] uppercase font-bold text-primary-700 bg-primary-50 px-2 py-0.5 rounded-full">
                From ₹299/day
              </span>
            </div>

            <h1 className="heading-xl mb-5 text-dark-950 font-extrabold tracking-tight">
              Rent a Bike, Scooty or Car in Varanasi <br className="hidden sm:inline" />
              <span className="text-primary-700">at the Best Local Rates</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-dark-600 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
              Riding brings verified local rental partners onto one platform. Compare rates and facilities from trusted fleets, then book in minutes. Explore Kashi at your own pace.
            </p>

            <QuickBookWidget locations={locations} />

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-dark-600">
              {["Verified local partners", "Compare rates in one place", "Doorstep delivery options", "Support on WhatsApp"].map((item) => (
                <div key={item} className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-primary-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Mobile app prompt: first thing mobile visitors see after the hero */}
      <AppDownload variant="banner" />

      {/* 3. What is Riding (AEO-friendly definition block) */}
      <section className="section-padding bg-white border-t border-dark-100">
        <div className="container-custom max-w-5xl">
          <figure className="mb-12">
            <Image
              src={photos.ghatsMorning.src}
              alt={photos.ghatsMorning.alt}
              width={photos.ghatsMorning.width}
              height={photos.ghatsMorning.height}
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="w-full h-56 sm:h-72 md:h-96 object-cover rounded-3xl"
            />
            <figcaption className="mt-2 text-right"><PhotoCredit photo={photos.ghatsMorning} /></figcaption>
          </figure>
          <div className="text-center mb-10 max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-1.5 badge-pill mb-3">
              <span>🌬️</span>
              <span>About Riding</span>
            </div>
            <h2 className="heading-lg">What Is Riding by Shitlas?</h2>
          </div>
          <div className="space-y-4 text-sm sm:text-base text-dark-700 leading-relaxed max-w-4xl mx-auto">
            <p>
              <strong className="text-dark-950">Riding is a vehicle rental aggregator built by Shitlas.</strong>{' '}
              Instead of walking from shop to shop, you can compare bike, scooty and car rentals from verified local partners and pick the one that fits your budget and route.
            </p>
            <p>
              We are starting in <strong className="text-dark-950">Varanasi (Kashi)</strong>, where visitors move between ghats, temples, BHU, Sarnath and Cantt Station, and where a scooty is often the easiest way to get around. Riding is designed as a global brand, so the same platform will open in more cities as we grow.
            </p>
            <p>
              Rental partners use the Riding app to list vehicles, manage bookings and reach new customers. Customers get clearer rates, more choice and one place to ask for help.
            </p>
          </div>
        </div>
      </section>

      {/* 4. How it works */}
      <section className="section-padding bg-primary-50/50 border-t border-b border-primary-100">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-1.5 badge-pill mb-3">
              <span>⚡</span>
              <span>Simple by design</span>
            </div>
            <h2 className="heading-lg">How Riding Works</h2>
            <p className="text-dark-600 text-sm md:text-base mt-2">
              From search to keys in hand in three steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { n: "01", t: "Tell us what you need", d: "Pick a bike, scooty or car, your pickup area in Varanasi and how many days you need it." },
              { n: "02", t: "Compare local partners", d: "See rates and facilities from verified rental partners and choose the best match. On mobile, the Riding app is the fastest way to book." },
              { n: "03", t: "Pick up and ride", d: "Collect from a partner near you or ask for doorstep delivery where offered. Keep your driving licence and an ID handy." },
            ].map((step) => (
              <div key={step.n} className="bg-white p-7 rounded-2xl border border-primary-100 shadow-subtle">
                <div className="w-10 h-10 rounded-full bg-primary-50 text-primary-700 font-bold flex items-center justify-center text-sm mb-4 border border-primary-100">
                  {step.n}
                </div>
                <h3 className="text-lg font-bold text-dark-950 mb-2">{step.t}</h3>
                <p className="text-dark-600 text-sm leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sample rates from partners */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-1.5 badge-pill mb-3">
                <span>🛵</span>
                <span>Popular in Varanasi</span>
              </div>
              <h2 className="heading-lg">Popular Rentals and Starting Rates</h2>
              <p className="text-dark-600 text-sm md:text-base mt-2">
                Typical starting daily rates from our partners. Final rates are shown at booking.
              </p>
            </div>

            <div className="mt-4 md:mt-0 flex gap-2">
              <Link href="/scooty-rental-in-varanasi" className="btn-outline text-xs py-2 px-4">
                Scooties
              </Link>
              <Link href="/bike-rental-in-varanasi" className="btn-outline text-xs py-2 px-4">
                Bikes
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.slice(0, 6).map((vehicle) => {
              const bookingUrl = getBookingUrl({
                vehicle: `${vehicle.name} (₹${vehicle.pricePerDay}/day)`,
                duration: 1
              });

              return (
                <div
                  key={vehicle.name}
                  className="bg-white border border-dark-200/80 rounded-2xl p-6 sm:p-7 shadow-subtle hover:border-primary-300 hover:shadow-card transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="badge-pill text-[11px] uppercase tracking-wider font-semibold">
                        {vehicle.type === 'scooty' ? '🛵 Scooty' : '🏍️ Motorcycle'}
                      </span>
                      <span className="badge-verified text-[11px]">
                        ✓ Verified Partners
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-dark-950 mb-1">
                      {vehicle.name}
                    </h3>

                    <div className="flex items-baseline gap-1.5 my-3">
                      <span className="text-xs font-medium text-dark-500">from</span>
                      <span className="text-3xl font-extrabold text-primary-700 tracking-tight">
                        ₹{vehicle.pricePerDay}
                      </span>
                      <span className="text-xs font-medium text-dark-500">
                        / 24 hours
                      </span>
                    </div>

                    <div className="py-4 border-t border-b border-dark-100 my-4 space-y-2">
                      {vehicle.features.slice(0, 4).map((feature) => (
                        <div key={feature} className="flex items-center gap-2 text-xs text-dark-700">
                          <svg className="w-3.5 h-3.5 text-primary-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col gap-2">
                    <a
                      href={bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary w-full text-center text-xs sm:text-sm py-2.5 rounded-xl font-semibold justify-center"
                    >
                      <span>Compare Rates</span>
                      <span>→</span>
                    </a>
                    <Link
                      href={vehicle.type === 'scooty' ? '/scooty-rental-in-varanasi' : '/bike-rental-in-varanasi'}
                      className="text-center text-xs text-dark-500 hover:text-dark-900 transition-colors py-1"
                    >
                      View Specs & Policies
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link href="/pricing" className="btn-secondary text-sm">
              <span>See All Rates & Long-Term Discounts</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Why Riding */}
      <section className="section-padding bg-dark-50/60 border-t border-dark-100">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="heading-lg">Why Travelers Choose Riding</h2>
            <p className="text-dark-600 text-sm md:text-base mt-2">
              More choice, clearer prices and one place to get help
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { t: "Best local rates", d: "Partners compete on one platform, so you can compare daily rates from ₹299 instead of guessing at the shop counter.", icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
              { t: "Verified partners", d: "We onboard local rental businesses and check them before they appear, so you rent from real, reachable operators.", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
              { t: "Pickup where you are", d: "Partners cover Cantt Station, Assi Ghat, Sigra, BHU Lanka, Godowlia and more, with doorstep delivery from many of them.", icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z" },
              { t: "Bikes, scooties and cars", d: "From a budget Activa for the ghats to a Royal Enfield for Sarnath or a car for the family, pick the ride that fits your trip.", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
              { t: "Help when you need it", d: "Message the Riding team on WhatsApp for questions, changes or breakdown coordination with your rental partner.", icon: "M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" },
              { t: "Built to grow", d: "Varanasi is our first city. The same Riding experience is planned for more travel cities across India and beyond.", icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
            ].map((item) => (
              <div key={item.t} className="card-minimal">
                <div className="w-10 h-10 rounded-xl bg-primary-50 border border-primary-100 flex items-center justify-center text-primary-700 mb-4">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {item.icon.split(' M').map((d, i) => (
                      <path key={i} strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={i === 0 ? d : `M${d}`} />
                    ))}
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-dark-950 mb-2">{item.t}</h3>
                <p className="text-dark-600 text-sm leading-relaxed">{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Pickup areas */}
      <section className="section-padding bg-white border-t border-dark-100">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 badge-pill mb-3">
              <span>📍</span>
              <span>Across Kashi</span>
            </div>
            <h2 className="heading-lg">Pickup Areas Across Varanasi</h2>
            <p className="text-dark-600 text-sm md:text-base mt-2">
              Collect and return close to major transit spots, ghats and campuses
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {locations.map((location) => (
              <LocationCard
                key={location.slug}
                name={location.name}
                slug={location.slug}
                description={location.description}
              />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/locations" className="btn-outline text-xs sm:text-sm">
              <span>View All Pickup Areas & Route Maps</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. App download (full variant, also the desktop entry point) */}
      <AppDownload variant="section" />

      {/* 9. Partner funnel */}
      <section className="section-padding bg-gradient-to-b from-primary-50/60 to-white border-t border-dark-100">
        <div className="container-custom max-w-5xl">
          <div className="bg-gradient-to-br from-primary-700 to-primary-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl">
            <div
              className="absolute -right-20 -top-20 w-80 h-80 bg-primary-300/25 rounded-full blur-[90px] pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-primary-100 border border-white/20 mb-4">
                💼 For Bike, Scooty & Car Rental Businesses
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
                Grow Your Rental Business With Riding
              </h2>
              <p className="text-primary-100 text-sm sm:text-base leading-relaxed mb-8">
                Run a rental shop or fleet in Varanasi? List your vehicles on Riding, manage bookings from the partner app and reach tourists, students and pilgrims actively searching for a ride. No upfront listing fee.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={getWhatsAppPartnerUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-primary-800 font-semibold text-sm rounded-full hover:bg-primary-50 transition-colors"
                >
                  <span>Become a Partner</span>
                  <span>→</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-white/30 text-white font-medium text-sm rounded-full hover:bg-white/10 transition-colors"
                >
                  Talk to Our Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="section-padding bg-white border-t border-dark-100">
        <div className="container-custom max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="heading-lg mb-3">Frequently Asked Questions</h2>
            <p className="text-dark-600 text-sm sm:text-base">
              About Riding and renting a bike, scooty or car in Varanasi
            </p>
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq) => (
              <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* 11. Bottom CTA */}
      <section className="section-padding bg-primary-50/60 border-t border-primary-100">
        <div className="container-custom max-w-4xl text-center">
          <div className="bg-white border border-primary-100 rounded-3xl p-8 sm:p-12 shadow-card">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-dark-950 mb-4">
              Ready to Ride in Varanasi?
            </h2>
            <p className="text-dark-600 text-base max-w-xl mx-auto mb-8">
              Compare rentals from verified local partners, with rates from ₹299/day.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={findRideUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm py-3.5 px-8 justify-center"
              >
                <span>Find My Ride</span>
                <span>→</span>
              </a>
              <Link
                href="/pricing"
                className="btn-outline text-sm py-3.5 px-6 justify-center"
              >
                View Rental Rates
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
