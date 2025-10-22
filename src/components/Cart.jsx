import React from 'react'
import { Link } from 'react-router-dom'

function Cart() {
  return (
    <div className="wrapper">
  <div className="cart-page-container">
    <div className="cart-container">
        <h1>Your Cart</h1>
       <div className="cart-item">
        <img src="imagepath" alt="image tltle" />
        <div className="cart-item-details">
            <h3>Image title</h3>
            <p>Price: $789</p>
            <div>
                <input type="number" min="1" />
                <button>Update</button>
                <button>Remove</button>
                </div>
        </div>
       </div>
       <div className="cart-total">
        <p>Total : $67</p>
       </div>
       <button className="back-button">Back to Shopping</button>
    </div>
  </div>
  </div>
  )
}

export default Cart