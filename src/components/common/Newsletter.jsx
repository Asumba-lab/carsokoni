import React, { useState } from 'react'

export default function Newsletter(){
  const [email, setEmail] = useState('')
  function onSubmit(e){ e.preventDefault(); alert('Subscribed: '+email) }
  return (
    <form onSubmit={onSubmit} className="mt-6 flex flex-col sm:flex-row gap-2">
      <input className="p-2 border rounded flex-1" placeholder="Enter your email" value={email} onChange={e=>setEmail(e.target.value)} />
      <button className="px-4 py-2 bg-accent text-white rounded">Subscribe</button>
    </form>
  )
}
