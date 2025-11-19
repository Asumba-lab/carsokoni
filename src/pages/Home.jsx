import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCars } from '../store/slices/carsSlice'
import CarCard from '../components/car/CarCard'
import LazyImage from '../components/common/LazyImage'

export default function Home(){
  const dispatch = useDispatch()
  const { items, loading } = useSelector(s => s.cars)

  useEffect(()=>{ dispatch(fetchCars()) }, [dispatch])

  return (
    <main className="container mx-auto p-4">
      <section className="hero grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-center">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold">Find your next car on Carsokoni</h1>
          <p className="mt-3 sm:mt-4 text-gray-600">Browse hundreds of cars from trusted sellers across Kenya.</p>
        </div>
        <div>
          <LazyImage src="https://source.unsplash.com/800x600/?car" alt="hero" className="rounded-lg shadow h-48 sm:h-56 md:h-72" />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Featured Cars</h2>
        {loading ? <div>Loading...</div> : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            {items.slice(0,6).map(c => <CarCard key={c.id} car={c} />)}
          </div>
        )}
      </section>
    </main>
  )
}
