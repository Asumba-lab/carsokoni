import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound(){
  return (
    <div className="p-8 text-center">
      <h1 className="text-3xl font-bold">404 — Page not found</h1>
      <p className="mt-2">Return to the <Link to="/">homepage</Link>.</p>
    </div>
  )
}
