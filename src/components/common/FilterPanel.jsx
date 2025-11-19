import React, { useState } from 'react'

const MAX_PRICE = 8000000

export default function FilterPanel({ brands = [], categories = [], onApply }){
  const [local, setLocal] = useState({ priceMax: MAX_PRICE, brands: [], categories: [], yearRange: [2000,2030] })

  // Apply is triggered explicitly by the button now

  function toggleArr(key, val){
    setLocal(s => {
      const has = s[key].includes(val)
      return { ...s, [key]: has ? s[key].filter(x=>x!==val) : [...s[key], val] }
    })
  }

  function clear(){
    setLocal({ priceMax: MAX_PRICE, brands: [], categories: [], yearRange: [2000,2030] })
  }

  return (
    <aside className="p-4 bg-white rounded shadow space-y-4">
      <div>
        <h4 className="font-semibold">Selected</h4>
        <div className="mt-2 flex flex-wrap gap-2">
          {local.brands.length === 0 && local.categories.length === 0 ? (
            <span className="text-sm text-gray-500">No selections</span>
          ) : (
            <>
              {local.brands.map(b => (
                <button key={b} onClick={()=>toggleArr('brands', b)} className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-sm border">{b} ×</button>
              ))}
              {local.categories.map(c => (
                <button key={c} onClick={()=>toggleArr('categories', c)} className="px-2 py-1 bg-green-50 text-green-700 rounded-full text-sm border">{c} ×</button>
              ))}
            </>
          )}
        </div>
      </div>

      <div>
        <h4 className="font-semibold">Brands</h4>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {brands.map(b => (
            <button key={b} onClick={()=>toggleArr('brands', b)} className={`text-sm px-2 py-1 text-left rounded ${local.brands.includes(b) ? 'bg-primary text-white' : 'bg-gray-100'}`}>
              {b}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-semibold">Category</h4>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {categories.map(c => (
            <button key={c} onClick={()=>toggleArr('categories', c)} className={`text-sm px-2 py-1 text-left rounded ${local.categories.includes(c) ? 'bg-primary text-white' : 'bg-gray-100'}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-semibold">Year Range</h4>
        <div className="flex items-center gap-2 mt-2">
          <input type="number" value={local.yearRange[0]} onChange={(e)=>setLocal(s=>({...s, yearRange:[Number(e.target.value)||2000, s.yearRange[1]]}))} className="w-20 p-1 border rounded" />
          <span>—</span>
          <input type="number" value={local.yearRange[1]} onChange={(e)=>setLocal(s=>({...s, yearRange:[s.yearRange[0], Number(e.target.value)||2030]}))} className="w-20 p-1 border rounded" />
        </div>
      </div>

      <div>
        <h4 className="font-semibold">Max Price: KSh {local.priceMax.toLocaleString()}</h4>
        <input type="range" min="0" max={MAX_PRICE} step="50000" value={local.priceMax} onChange={(e)=>setLocal(s=>({...s, priceMax: Number(e.target.value)}))} className="w-full mt-2" />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>0</span>
          <span>{(MAX_PRICE/2).toLocaleString()}</span>
          <span>{MAX_PRICE.toLocaleString()}</span>
        </div>
      </div>

      <div className="flex justify-between">
        <button onClick={clear} className="px-3 py-1 bg-gray-200 rounded">Reset</button>
        <button onClick={()=>onApply && onApply(local)} className="px-3 py-1 bg-accent text-white rounded">Apply</button>
      </div>
    </aside>
  )
}
