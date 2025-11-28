import React from 'react'
import './Wishlist.css'

const Wishlist = ({wishlist, handleDelete}) => {
  return (
    <div className="wishlist-container">
      {wishlist.length === 0 && <p>Your Wishlist is Empty...</p>}
      {wishlist.map((item) => (
        <div className="wishlist-item" key={item.id}>
          <div className="wishlist-item-left">
            <img src={item.image} alt={item.title} />
          </div>
          <div className="wishlist-item-right">
            <h3>{item.title}</h3>
            <p>Price: ${item.price}</p>
            <p>Rating: {item.rating.rate} ⭐</p>
            <button className="btn-delet" onClick={() => handleDelete(item)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Wishlist
