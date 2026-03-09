import React from "react";
import { useCart } from "../context/CartContext";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const { addToCart, updateQuantity, cartItems } = useCart();
  const cartItem = cartItems.find((item) => item.id === product.id);

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/200x200?text=${product.name}`;
          }}
        />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-price-row">
          <div className="product-prices">
            <span className="current-price">${product.price.toFixed(2)}</span>
          </div>
          {cartItem ? (
            <div className="quantity-control">
              <button
                className="qty-btn"
                onClick={() => updateQuantity(product.id, cartItem.quantity - 1)}
              >
                −
              </button>
              <span className="qty-value">{cartItem.quantity}</span>
              <button
                className="qty-btn"
                onClick={() => updateQuantity(product.id, cartItem.quantity + 1)}
              >
                +
              </button>
            </div>
          ) : (
            <button
              className="add-to-cart-btn"
              onClick={() => addToCart(product)}
            >
              🛒 Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
