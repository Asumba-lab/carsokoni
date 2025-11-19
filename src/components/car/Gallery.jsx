import React, { useState } from 'react'
import LazyImage from '../common/LazyImage'

export default function Gallery({ images = [] }){
  const [selected, setSelected] = useState(0)
  const main = images[selected] || images[0]
  return (
    <div>
      <div className="w-full h-64 sm:h-72 md:h-80 rounded overflow-hidden">
        <LazyImage src={main} alt={`Image ${selected+1}`} className="w-full h-64 sm:h-72 md:h-80 rounded" />
      </div>
      <div className="mt-2 grid grid-cols-4 gap-1 sm:gap-2">
        {images.map((src, idx) => (
          <button key={idx} onClick={()=>setSelected(idx)} className={`overflow-hidden rounded ${idx===selected ? 'ring-2 ring-accent' : ''}`}>
            <LazyImage src={src} alt={`thumb ${idx+1}`} className="w-full h-14 sm:h-16 md:h-20" />
          </button>
        ))}
      </div>
    </div>
  )
}
