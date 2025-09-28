import { useState, useEffect } from 'react'
import './App.css'
import SingleProduct from './SingleProduct'

function App() {
  const [products, setProduct] = useState([])
  const [cart, setCart] = useState([])

  useEffect(() => {
    fetch("../public/fake-data.json")
      .then(res => res.json())
      .then(data => setProduct(data))
  }, [])

  const handleCart = (pd) => {
    const isExist = cart.find(item => item.id == pd.id);
    if (!isExist) {
      setCart([...cart, pd])
    }
    else {
      alert("Item is already exist")
    }
  }

  const handleDelete = (id) =>{
    const newCart = cart.filter(item => item.id != id);
    setCart(newCart)
  }
  console.log(cart);


  return (
    <div className='flex justify-around'>
      <div className='grid grid-cols-2 gap-3'>
        {
          products.map(product => <SingleProduct handleCart={handleCart} product={product}></SingleProduct>)
        }
      </div>

      <div className="cart-container bg-white text-black rounded p-2">
        <p className='text-center'>Cart</p>
        <div className="cart-title flex gap-3 justify-around">
          <p>Name</p>
          <p>Price</p>
        </div>
        {
          cart.map((item, index) => {
            return (
              <div className="cart-title flex gap-3 justify-between">
                <p>{index+1}</p>
                <p>{item.title.slice(0, 11)}</p>
                <p>{item.price}$</p>
                <button onClick={()=>handleDelete(item.id)} className="mt-2 w-16 bg-red-600 text-white text-xs py-1 rounded-lg hover:bg-red-700 transition"
                >Delete</button>
              </div>

            )
          })
        }

      </div>


    </div>
  )
}

export default App
