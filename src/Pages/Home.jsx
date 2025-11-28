import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/Slices/ProductSlice';
import { addToCart, increaseQty, decreaseQty } from "../redux/Slices/CartSlice";
import './Home.css';
import { Link } from 'react-router-dom';

const Home = ({ handlewishlist, Wishlist }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const { products, isLoding, error } = useSelector((state) => state.productsData);
  const cartItems = useSelector((state) => state.cartData.cartItems);

  const handleCart = (product) => {
    dispatch(addToCart(product));
  };

  const handeleIncrease = (product) => {
    dispatch(increaseQty(product));
  };

  const handleDecrese = (product) => {
    dispatch(decreaseQty(product));
  };

  if (isLoding) return <p className='loading'>Loading Products...</p>;
  if (error) return <p className='error'>{error}</p>;

  return (
    <div className='home-container'>
      {products && products.map((product) => {
        const item = cartItems.find((i) => i.id === product.id);
        const isInwishlist = Array.isArray(Wishlist)
          ? Wishlist.some((w) => w.id === product.id)
          : false;

        return (
          <div className='product-cart' key={product.id}>
            <Link to={`/product/${product.id}`} className='product-link'>
              <img src={product.image} alt={product.title} className='product-image' />
              <h3 className='product-title'>{product.title.slice(0, 25)}...</h3>
              <p className='product-price'>${product.price}</p>
              <p className='product-rating'>Rating: {product.rating.rate}</p>
            </Link>

            <div className='btn-row'>
              {item ? (
                <div className='quantity-controls'>
                  <button className='btn-qty' onClick={() => handleDecrese(product)}> - </button>
                  <span>{item.quantity}</span>
                  <button className='btn-qty' onClick={() => handeleIncrease(product)}> + </button>
                </div>
              ) : (
                <button className='btn-cart' onClick={() => handleCart(product)}>Add to Cart</button>
              )}
            </div>

            <button
              className={`btn-wishlist ${isInwishlist ? 'added' : ''}`}
              onClick={() => handlewishlist(product)}
            >
              Wishlist
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Home;
