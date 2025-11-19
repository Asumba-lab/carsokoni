import React from 'react'
import { Link } from 'react-router-dom'
import LazyImage from '../common/LazyImage'

export default function CarCard({ car }){
  return (
    <article className="bg-white rounded-lg overflow-hidden card-hover">
      <Link to={`/cars/${car.id}`}>
        <LazyImage src={car.thumbnail} alt={`${car.brand} ${car.model}`} className="w-full h-40 sm:h-44 md:h-48 rounded-t" />
      </Link>
      <div className="p-4">
        <h3 className="font-semibold">{car.brand} {car.model}</h3>
        <p className="text-sm text-gray-500">{car.year} • {car.category}</p>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-bold">KSh {car.price.toLocaleString()}</span>
          <Link to={`/cars/${car.id}`} className="text-sm text-accent">View</Link>
        </div>
      </div>
    </article>
  )
}
