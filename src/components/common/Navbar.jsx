import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

export default function Navbar(){
  const itemCount = useSelector(s => s.cart.itemCount)
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-bold text-lg sm:text-xl text-primary">Carsokoni</Link>
        <div className="flex items-center gap-3 sm:gap-4 text-sm sm:text-base">
          <Link to="/listings" className="text-gray-700">Listings</Link>
          <Link to="/about" className="text-gray-700">About</Link>
          <Link to="/cart" className="text-gray-700">Cart ({itemCount})</Link>
        </div>
      </div>
    </nav>
  )
}
