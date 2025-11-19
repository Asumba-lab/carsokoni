import React from 'react'
import { useParams } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { addToCart } from '../store/slices/cartSlice'
import Gallery from '../components/car/Gallery'

export default function Details(){
  const { id } = useParams()
  const car = useSelector(s => s.cars.items.find(x => x.id === id))
  const dispatch = useDispatch()
  if (!car) return <div className="p-8">Car not found</div>

  return (
    <main className="container mx-auto p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Gallery images={car.images} />
        </div>
        <div>
          <h1 className="text-2xl font-bold">{car.brand} {car.model} - KSh {car.price.toLocaleString()}</h1>
          <p className="text-gray-600 mt-2">{car.description}</p>

          <div className="mt-4 space-x-2">
            <button onClick={() => dispatch(addToCart(car))} className="px-4 py-2 bg-blue-600 text-white rounded">Add to Cart</button>
            <button className="px-4 py-2 border rounded">Buy Now</button>
          </div>

          <section className="mt-6">
            <h3 className="font-semibold">Specifications</h3>
            <ul className="mt-2 text-sm text-gray-700">
              {Object.entries(car.specifications).map(([k,v]) => (
                <li key={k}><strong>{k}:</strong> {v}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </main>
  )
}
