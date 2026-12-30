import React from 'react'
import './Product.css'

function Product({pname,price,soldBy,inStock=true}) {
  return (
    <div className="prodStyle">
      <h2>Product:{pname}</h2>
      <p>Price: {price}</p>
      <p>Sold by: {soldBy}</p>
      {inStock?<button>Add to Cart</button>:<span style={{color:'red'}}>Out Of Stock</span>}
    </div>
  )
}

export default Product
