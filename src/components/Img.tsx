import { useState, type ImgHTMLAttributes } from 'react';
import { ImageOff } from 'lucide-react';
import { asset } from '../utils';

/** Image that resolves public paths and degrades gracefully when the file is missing. */
export function Img({ src, alt, className = '', eager, ...rest }: Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & { src?: string | null; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div role="img" aria-label={alt ? `${alt} (image unavailable)` : 'Image unavailable'} className={`flex items-center justify-center bg-bg2 text-muted ${className}`}>
        <ImageOff className="h-6 w-6 opacity-50" aria-hidden="true" />
      </div>
    );
  }
  return <img src={asset(src)} alt={alt ?? ''} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} className={className} {...rest} />;
}
