import React from 'react'
import { useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import './ProductDetail.css'

const ProductDetail = () => {
  const {id} = useParams();
  const {products, isLoading, error} = useSelector((state)=>state.productsData)
  const product = products.find((item)=>item.id === Number(id))

  if(!product) return <p className="loading">Product not found</p>

  return (
    <div className="product-detail-container">
      <div className="product-detail-image">
        <img src={product.image} alt={product.title} />
      </div>
      <div className="product-detail-info">
        <p className="title">{product.title}</p>
        <p className="price">Price: ${product.price}</p>
        <p className="rating">Rating: {product.rating.rate} ⭐</p>
        <p className="description">{product.description}</p>
      </div>
    </div>
  )
}

export default ProductDetail
