import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increaseQty, decreaseQty } from '../redux/Slices/CartSlice'
import './Cart.css';

const Cart = () => {
  const dispatch = useDispatch()
  const { cartItems, totalQuantity } = useSelector((state) => state.cartData)
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <>
      <div className="cart-title">
        <h2>My Cart({totalQuantity < 0 ? 0 : totalQuantity}) Items</h2>
      </div>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your Cart is Empty</p>
      ) : (
        <div className="cart-main">
          {/* Cart Items Section */}
          <div className="cart-items">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div className="cart-details">
                  <h3>{item.title}</h3>
                  <p>Price: ${item.price}</p>
                  <p>Rating: {item.rating.rate}</p>
                  <div className="quantity-controls">
                    <button onClick={() => dispatch(decreaseQty(item))}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => dispatch(increaseQty(item))}>+</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Price Summary Box */}
          <div className="price-summary">
            <h3>Price Details</h3>
            <div>
              <span>SubTotal</span>
              <span>${totalPrice}</span>
            </div>
            <div>
              <span>Delivery Charges</span>
              <span>Free</span>
            </div>
            <div>
              <span>Total Amount</span>
              <span>${totalPrice}</span>
            </div>
            <button>Proceed to Buy</button>
          </div>
        </div>
      )}
    </>
  )
}

export default Cart
