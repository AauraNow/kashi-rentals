import { siteConfig, getWhatsAppBookingUrl } from '@/lib/config';

interface AppDownloadProps {
  variant: 'banner' | 'section';
}

function StoreButtons() {
  const { playStoreUrl, appStoreUrl } = siteConfig.app;

  if (!playStoreUrl && !appStoreUrl) {
    return (
      <a
        href={getWhatsAppBookingUrl({ customText: "Hi! Please notify me when the Riding app launches." })}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary text-sm py-3 px-6 justify-center"
      >
        <span>Get Notified at Launch</span>
        <span>→</span>
      </a>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {playStoreUrl && (
        <a href={playStoreUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm py-3 px-6 justify-center">
          Get it on Google Play
        </a>
      )}
      {appStoreUrl && (
        <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm py-3 px-6 justify-center">
          Download on the App Store
        </a>
      )}
    </div>
  );
}

/**
 * "banner" is a compact prompt shown only on phones; "section" is the full app pitch.
 * Visibility is pure CSS so the page stays fully static.
 */
export default function AppDownload({ variant }: AppDownloadProps) {
  if (variant === 'banner') {
    return (
      <div className="md:hidden px-4 pb-6 -mt-4 bg-white">
        <div className="rounded-2xl border border-primary-200 bg-primary-50 p-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-dark-950">Book faster on the Riding app</p>
            <p className="text-xs text-dark-600">Compare local rentals right from your phone.</p>
          </div>
          <a href="#get-the-app" className="btn-primary text-xs py-2 px-4 flex-shrink-0">
            Get App
          </a>
        </div>
      </div>
    );
  }

  return (
    <section id="get-the-app" className="section-padding bg-dark-50/60 border-t border-dark-100 scroll-mt-20">
      <div className="container-custom max-w-5xl">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 badge-sky mb-4">
              <span>📱</span>
              <span>Riding App</span>
            </div>
            <h2 className="heading-lg mb-3">Take Riding With You</h2>
            <p className="text-dark-600 text-sm sm:text-base leading-relaxed mb-6">
              Search and compare rentals, book in a few taps and chat with your rental partner from your phone. Perfect when you are already in Varanasi and need a ride today.
            </p>
            <StoreButtons />
          </div>
          <ul className="space-y-3 text-sm text-dark-700">
            {["Compare rates from verified local partners", "Book bikes, scooties and cars in a few taps", "Track your booking and pickup details", "Get help from the Riding team"].map((point) => (
              <li key={point} className="flex items-start gap-3 bg-white border border-dark-200/80 rounded-xl px-4 py-3">
                <svg className="w-4 h-4 text-primary-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
