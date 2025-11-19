import React, { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCars } from '../store/slices/carsSlice'
import Newsletter from '../components/common/Newsletter'
import LazyImage from '../components/common/LazyImage'

export default function About(){
  const dispatch = useDispatch()
  const items = useSelector(s => s.cars.items)

  useEffect(() => {
    if (items.length === 0) dispatch(fetchCars())
  }, [dispatch, items.length])

  const { brandList, categoryList } = useMemo(() => {
    const brands = Array.from(new Set(items.map(i => i.brand))).sort()
    const categories = Array.from(new Set(items.map(i => i.category))).sort()
    return { brandList: brands, categoryList: categories }
  }, [items])

  const featuredImages = useMemo(() => {
    return items.slice(0, 8).map(i => (i.images && i.images[0]) || i.thumbnail).filter(Boolean)
  }, [items])

  const categoryCover = useMemo(() => {
    const mapping = {}
    categoryList.forEach(c => {
      const found = items.find(i => i.category === c)
      if (found) mapping[c] = (found.images && found.images[0]) || found.thumbnail
    })
    return mapping
  }, [items, categoryList])

  return (
    <main className="container mx-auto p-4">
      <section className="relative overflow-hidden rounded-lg shadow">
        <div className="absolute inset-0">
          <img src="https://source.unsplash.com/1600x600/?car,showroom" alt="Showroom" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/20" />
        </div>
        <div className="relative p-8 md:p-12 text-white max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold">About Carsokoni</h1>
          <p className="mt-3 text-gray-200">Carsokoni is a lightweight car marketplace demo for the Kenyan market. Browse, filter, and compare cars from multiple brands and categories with an easy, fast UI.</p>
        </div>
      </section>

      <section className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded shadow text-center">
          <div className="text-2xl font-bold">{items.length}</div>
          <div className="text-sm text-gray-600">Cars listed</div>
        </div>
        <div className="bg-white p-5 rounded shadow text-center">
          <div className="text-2xl font-bold">{brandList.length}</div>
          <div className="text-sm text-gray-600">Brands</div>
        </div>
        <div className="bg-white p-5 rounded shadow text-center">
          <div className="text-2xl font-bold">{categoryList.length}</div>
          <div className="text-sm text-gray-600">Categories</div>
        </div>
      </section>

      <section className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded shadow">
          <h3 className="font-semibold">Fast by default</h3>
          <p className="text-sm text-gray-600 mt-2">Built with Vite and React 18 for instant reloads and smooth navigation.</p>
        </div>
        <div className="bg-white p-5 rounded shadow">
          <h3 className="font-semibold">Filter & search</h3>
          <p className="text-sm text-gray-600 mt-2">Debounced search, multi-select brand and category filters, year and price range.</p>
        </div>
        <div className="bg-white p-5 rounded shadow">
          <h3 className="font-semibold">State management</h3>
          <p className="text-sm text-gray-600 mt-2">Redux Toolkit for cars, cart, and user slices with a mock login flow.</p>
        </div>
      </section>

      {featuredImages.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl font-semibold mb-3">Showroom highlights</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {featuredImages.map((src, idx) => (
              <div key={idx} className={`rounded overflow-hidden ${idx===0 ? 'md:col-span-2 md:row-span-2 h-56 md:h-full' : 'h-32 md:h-40'}`}>
                <LazyImage src={src} alt={`highlight ${idx+1}`} className="w-full h-full" />
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mt-8 bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold">What is Carsokoni?</h2>
        <p className="mt-2 text-gray-700">Carsokoni is a frontend demo that simulates a full car e‑commerce experience: discover cars, refine with filters, view detailed specs and galleries, and manage a shopping cart. Authentication is mocked for demonstration; there is no real checkout or payments.</p>
        <div className="mt-4">
          <h3 className="font-semibold">Tech stack</h3>
          <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
            <li>React 18 + React Router v6</li>
            <li>Vite build tool</li>
            <li>Redux Toolkit + React Redux</li>
            <li>Tailwind CSS</li>
          </ul>
        </div>
      </section>

      <section className="mt-8 bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold">Car landscape</h2>
        <p className="text-gray-700">Popular body types include sedans for efficiency, SUVs for space and ground clearance, and hatchbacks for city practicality. Luxury trims bring premium interiors and advanced safety tech.</p>
        {categoryList.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {categoryList.map(c => (
              <span key={c} className="px-3 py-1 text-sm rounded-full bg-gray-100">{c}</span>
            ))}
          </div>
        )}
        {brandList.length > 0 && (
          <div className="mt-4">
            <h3 className="font-semibold">Trusted brands</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {brandList.slice(0,12).map(b => (
                <span key={b} className="px-3 py-1 text-sm rounded-full bg-blue-50 text-blue-700 border">{b}</span>
              ))}
            </div>
          </div>
        )}
      </section>

      {categoryList.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl font-semibold mb-3">Browse by category</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {categoryList.map((c) => (
              <div key={c} className="group relative rounded overflow-hidden shadow">
                <LazyImage src={categoryCover[c] || `https://source.unsplash.com/600x400/?${encodeURIComponent(c)},car`} alt={c} className="w-full h-40 transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/30 transition-colors duration-300 group-hover:bg-black/40" />
                <div className="absolute bottom-2 left-2 right-2 text-white font-semibold drop-shadow">{c}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold">Buying tips</h2>
          <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
            <li>Set a clear budget that includes insurance and maintenance.</li>
            <li>Compare similar models across years to balance price vs. features.</li>
            <li>Check service history, mileage, and ownership where available.</li>
            <li>Schedule a pre‑purchase inspection for peace of mind.</li>
          </ul>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-xl font-semibold">FAQ</h2>
          <div className="mt-2">
            <p className="font-medium">Is Carsokoni a real marketplace?</p>
            <p className="text-gray-700">This is a demo frontend. Listings and login are for demonstration only; no real transactions happen here.</p>
          </div>
          <div className="mt-3">
            <p className="font-medium">Can I add my car?</p>
            <p className="text-gray-700">Not yet in this demo. The data comes from a local dataset bundled with the app.</p>
          </div>
        </div>
      </section>

      <section className="mt-8 bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold">Stay updated</h2>
        <p className="text-gray-600">Subscribe to get notified when we add more features.</p>
        <Newsletter />
      </section>
    </main>
  )
}
