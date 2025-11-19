import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart, updateCartQuantity, clearCart } from '../store/slices/cartSlice'

export default function CartPage(){
  const { items, total } = useSelector(s => s.cart)
  const dispatch = useDispatch()

  if (items.length === 0) return (
    <div className="p-8 text-center">
      <h2 className="text-xl font-bold">Your cart is empty</h2>
      <p className="mt-2">Explore listings to add cars to your cart.</p>
    </div>
  )

  return (
    <main className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Shopping Cart</h1>
      <div className="space-y-4">
        {items.map(i => (
          <div key={i.id} className="flex items-center bg-white p-4 rounded">
            <img src={i.thumbnail} className="w-24 h-16 object-cover rounded" />
            <div className="ml-4 flex-1">
              <h3 className="font-semibold">{i.brand} {i.model}</h3>
              <p>KSh {i.price.toLocaleString()}</p>
            </div>
            <div className="flex items-center space-x-2">
              <input type="number" value={i.quantity} min={1} onChange={(e)=>dispatch(updateCartQuantity({id:i.id, quantity: Number(e.target.value)}))} className="w-16 p-1 border rounded" />
              <button onClick={()=>dispatch(removeFromCart(i.id))} className="text-red-500">Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-right">
        <p className="text-lg">Total: KSh {total.toLocaleString()}</p>
        <button onClick={()=>dispatch(clearCart())} className="mt-2 inline-block px-4 py-2 bg-gray-200 rounded">Clear Cart</button>
      </div>
    </main>
  )
}
