import React from 'react'

export default function Pagination({ page, totalPages, onChange }){
  if (totalPages <= 1) return null
  const pages = []
  for (let i=1;i<=totalPages;i++) pages.push(i)
  return (
    <div className="flex flex-wrap gap-2 justify-center my-4">
      {pages.map(p => (
        <button key={p} onClick={()=>onChange(p)} className={`px-2.5 sm:px-3 py-1 border rounded ${p===page? 'bg-primary text-white':''}`}>{p}</button>
      ))}
    </div>
  )
}
