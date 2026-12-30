import React, { Component } from 'react'

export class ProductClass extends Component {
  render() {
    return (
      <div className="prodStyle">
      <h2>Product:{this.props.pname}</h2>
      <p>Price: {this.props.price}</p>
      <p>Sold by: {this.props.soldBy}</p>
    </div>
    )
  }
}

export default ProductClass
