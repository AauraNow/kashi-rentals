import type { SitePhoto } from '@/lib/images';

export default function PhotoCredit({ photo, className = '' }: { photo: SitePhoto; className?: string }) {
  return (
    <p className={`text-[11px] text-dark-500 ${className}`}>
      Photo:{' '}
      <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-dark-800">
        {photo.author}
      </a>
      , <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-dark-800">{photo.license}</a>
    </p>
  );
}
