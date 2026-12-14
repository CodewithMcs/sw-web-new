import { useState } from 'react'

/**
 * Lazy-loaded image with a soft fade-in and a graceful pastel fallback
 * if the source fails to load.
 */
export default function SmartImage({ src, alt, className = '', imgClassName = '', eager = false, ...rest }) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-lavender via-sky to-blush ${className}`}>
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
          {...rest}
        />
      )}
      {failed && (
        <div role="img" aria-label={alt} className="absolute inset-0 grid place-items-center">
          <span className="font-display text-5xl text-accent/40 italic">S</span>
        </div>
      )}
    </div>
  )
}
