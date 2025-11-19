import React from 'react'

export default function Profile({ user }){
  return (
    <div className="p-4 bg-white rounded">
      <h2 className="font-semibold">{user.name}</h2>
      <p className="text-sm text-gray-600">{user.email}</p>
    </div>
  )
}
