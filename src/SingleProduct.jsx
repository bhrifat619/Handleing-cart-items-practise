import React from 'react'

function SingleProduct({ product,handleCart }) {
    // console.log(product);
    return (
        <div className="w-28  bg-white rounded shadow-lg overflow-hidden">
            <img src={product.image}
                alt="Men Cotton Jacket"
                className="h-24 w-full object-cover" />

            <div className="p-2">
                <h2 className="text-sm text-gray-800">{product.title.slice(0, 11)}</h2>
                <p className="text-sm font-bold text-gray-600 mt-1">{product.price}$</p>

                <button onClick={()=>handleCart(product)} className="mt-2 w-full bg-blue-600 text-white text-xs py-1 rounded-lg hover:bg-blue-700 transition">
                    Add to Cart
                </button>
            </div>
        </div>
    )
}

export default SingleProduct