import React, { useEffect, useState, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCars, filterCars, sortCars } from '../store/slices/carsSlice'
import CarCard from '../components/car/CarCard'
import debounce from 'lodash.debounce'
import FilterPanel from '../components/common/FilterPanel'
import Pagination from '../components/common/Pagination'

const PAGE_SIZE = 9

export default function Listings(){
  const dispatch = useDispatch()
  const { items, loading } = useSelector(s => s.cars)
  const [search, setSearch] = useState('')
  const [sortByLocal, setSortByLocal] = useState('newest')
  const [filtersLocal, setFiltersLocal] = useState(null)
  const [page, setPage] = useState(1)

  useEffect(()=>{ dispatch(fetchCars()) }, [dispatch])

  // apply search with debounce
  const applySearch = useMemo(() => debounce((val) => {
    setFiltersLocal(f => ({ ...(f||{}), searchTerm: val }))
    setPage(1)
  }, 300), [])

  function onSearch(e){
    setSearch(e.target.value)
    applySearch(e.target.value)
  }

  function onFilterApply(f){
    setFiltersLocal(prev => ({ ...(prev||{}), ...f }))
    setPage(1)
  }

  // client-side filtering + sorting
  const processed = useMemo(()=>{
    let list = items.slice()
    if (filtersLocal){
      const { brands, categories, priceRange, yearRange, searchTerm } = filtersLocal
      if (brands && brands.length) list = list.filter(i => brands.includes(i.brand))
      if (categories && categories.length) list = list.filter(i => categories.includes(i.category))
  const priceMax = filtersLocal.priceMax || (priceRange && priceRange[1])
  if (priceMax) list = list.filter(i => i.price <= priceMax)
      if (yearRange) list = list.filter(i => i.year >= (yearRange[0]||0) && i.year <= (yearRange[1]||9999))
      if (searchTerm) {
        const q = searchTerm.toLowerCase()
        list = list.filter(i => (i.brand + ' ' + i.model).toLowerCase().includes(q))
      }
    }

    if (sortByLocal === 'price-asc') list.sort((a,b)=>a.price-b.price)
    else if (sortByLocal === 'price-desc') list.sort((a,b)=>b.price-a.price)
    else if (sortByLocal === 'newest') list.sort((a,b)=>b.year-a.year)
    else if (sortByLocal === 'oldest') list.sort((a,b)=>a.year-b.year)

    return list
  }, [items, filtersLocal, sortByLocal])

  const totalPages = Math.max(1, Math.ceil(processed.length / PAGE_SIZE))
  const pageItems = processed.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE)

  // clamp page when filters or data change, and scroll to top on page change
  useEffect(() => {
    setPage(p => Math.max(1, Math.min(totalPages, p)))
  }, [totalPages])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [page])

  // derive unique brands and categories
  const brands = Array.from(new Set(items.map(i=>i.brand))).slice(0,12)
  const categories = Array.from(new Set(items.map(i=>i.category)))

  return (
    <main className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Car Listings</h1>
      <div className="mb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
        <input value={search} onChange={onSearch} placeholder="Search by brand or model" className="w-full md:w-1/2 p-2 sm:p-2.5 border rounded" />
        <div className="flex items-center gap-2 text-sm sm:text-base">
          <label className="text-sm">Sort:</label>
          <select value={sortByLocal} onChange={e=>setSortByLocal(e.target.value)} className="p-2 sm:p-2.5 border rounded">
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
          </select>
        </div>
      </div>

      <div className="md:grid md:grid-cols-4 gap-4">
        <div className="md:col-span-1">
          <FilterPanel brands={brands} categories={categories} onApply={onFilterApply} />
        </div>
        <div className="md:col-span-3">
          {loading ? <div>Loading...</div> : (
            <>
              <div className="grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                {pageItems.map(c => <CarCard key={c.id} car={c} />)}
              </div>
              <Pagination page={page} totalPages={totalPages} onChange={(p)=>setPage(Math.max(1, Math.min(totalPages, p)))} />
            </>
          )}
        </div>
      </div>
    </main>
  )
}
