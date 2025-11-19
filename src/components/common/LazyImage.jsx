import React, { useRef, useState, useEffect } from 'react'

export default function LazyImage({ src, placeholder, alt = '', className = '' }){
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setInView(true)
            obs.disconnect()
          }
        })
      }, { rootMargin: '200px' })
      obs.observe(ref.current)
      return () => obs.disconnect()
    }
    // fallback
    setInView(true)
  }, [])

  return (
    <div ref={ref} className={`${className} relative overflow-hidden`}>
      {!loaded && (
        <div className="w-full h-full bg-gray-200" />
      )}

      {inView && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`w-full h-full object-cover absolute top-0 left-0 transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setLoaded(true)}
        />
      )}
    </div>
  )
}
