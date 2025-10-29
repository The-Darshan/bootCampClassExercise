import { useSelector, useDispatch } from 'react-redux'
import { setTotalItems, setTotalAmount } from '../slice/CartSlice'
import React from 'react'

const Home = () => {
    const dispatch = useDispatch()
    const totalItems = useSelector((state) => state.cart.totalItems)
    const totalAmount = useSelector((state) => state.cart.totalAmount)

    const cards = [
        {   id: 1, name: 'Product 1', price: 10.0 },
        {   id: 2, name: 'Product 2', price: 20.0 },
        {   id: 3, name: 'Product 3', price: 30.0 },
        {   id: 4, name: 'Product 4', price: 40.0 },
        {   id: 5, name: 'Product 5', price: 50.0 },
    ]

    const handleAddToCart = (price) => {
        dispatch(setTotalItems(totalItems + 1))
        dispatch(setTotalAmount(totalAmount + price))
    }

  return (
    <div className="bg-gray-100 py-8 px-4">
      <div className=" mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">Shopping App</h1>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-center">
            <p className="text-lg font-semibold text-gray-700">Total Items: <span className="text-blue-600">{totalItems}</span></p>
            <p className="text-lg font-semibold text-gray-700">Total Cost: <span className="text-green-600">${totalAmount.toFixed(2)}</span></p>
          </div>
        </div>

        <div className="grid grid-cols-3  gap-6">
          {cards.map(card => (
            <div key={card.id} className="bg-white rounded-lg shadow-md  hover:shadow-lg">
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">{card.name}</h2>
                <p className="text-2xl font-bold text-green-600 mb-4">${card.price}</p>
                <button 
                  onClick={() => handleAddToCart(card.price)}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 duration-200 focus:outline-none"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

  )
}

export default Home
