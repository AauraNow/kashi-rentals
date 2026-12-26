import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import { siteConfig } from "@/lib/config";

// Plus Jakarta Sans – modern, geometric, crisp sans-serif font
const fontSans = Plus_Jakarta_Sans({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ["latin", "latin-ext"],
  display: 'swap',
  variable: '--font-sans',
  preload: true,
});

export const viewport: Viewport = {
  themeColor: '#0ea5e9',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Riding by Shitlas | Compare Bike, Scooty & Car Rentals in Varanasi",
    template: "%s | Riding by Shitlas"
  },
  description: "Riding by Shitlas compares bike, scooty and car rentals from verified local partners in Varanasi. Best daily rates from ₹299, doorstep delivery and 24/7 support near Cantt Station, BHU, Assi Ghat and Sigra.",
  keywords: [
    "scooty rental in varanasi",
    "bike rental in varanasi",
    "rent scooty in banaras",
    "rent bike in kashi",
        "two wheeler rental varanasi",
    "scooty rental near assi ghat",
    "bike rental near BHU",
    "bike rental near varanasi cantt railway station",
    "two wheeler rental in sarnath",
    "self drive scooty in lanka varanasi",
    "affordable bike rental varanasi",
    "activa rental varanasi",
    "honda dio rental banaras",
    "car rental in varanasi",
    "self drive car varanasi",
    "vehicle rental aggregator varanasi",
    "riding by shitlas",
    "shitlas riding"
  ],
  authors: [{ name: "Riding by Shitlas" }],
  creator: "Shitlas",
  publisher: "Shitlas",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteConfig.url,
    title: 'Riding by Shitlas | Compare Bike, Scooty & Car Rentals in Varanasi',
    description: 'Compare rates from verified local rental partners in Varanasi. Bikes and scooties from ₹299/day with doorstep delivery and 24/7 support.',
    siteName: 'Riding by Shitlas',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Riding by Shitlas: compare bike, scooty and car rentals in Varanasi' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Riding by Shitlas | Compare Bike, Scooty & Car Rentals in Varanasi',
    description: 'Best rates on bikes, scooties and cars from verified local partners in Varanasi, from ₹299/day.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/favicon.png', type: 'image/png' }],
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en" className={fontSans.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
      </head>
      <body className={`${fontSans.variable} font-sans min-h-screen flex flex-col bg-white text-dark-950 selection:bg-primary-100 selection:text-primary-950`}>
        {/* Google Analytics */}
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}

        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  );
}
