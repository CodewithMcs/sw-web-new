import { useEffect, useRef, useState } from 'react'

/**
 * Lazy-loaded image with a soft fade-in and a graceful pastel fallback
 * if the source fails to load.
 */
export default function SmartImage({ src, alt, className = '', imgClassName = '', eager = false, ...rest }) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const ref = useRef(null)

  // An image can finish loading before React attaches onLoad (pre-rendered
  // HTML); check once on mount so it never stays hidden.
  useEffect(() => {
    const el = ref.current
    if (el?.complete) {
      if (el.naturalWidth > 0) setLoaded(true)
      else setFailed(true)
    }
  }, [])

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-lavender via-sky to-blush ${className}`}>
      {!failed && (
        <img
          ref={ref}
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-[opacity,transform] duration-500 ease-out ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
          {...rest}
        />
      )}
      {failed && (
        <div role="img" aria-label={alt} className="absolute inset-0 grid place-items-center">
          <span className="font-serif text-5xl text-accent/40 italic">S</span>
        </div>
      )}
    </div>
  )
}
