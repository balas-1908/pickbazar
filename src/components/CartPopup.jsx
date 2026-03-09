import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./CartPopup.css";

const CartPopup = () => {
  const { cartItems, updateQuantity, removeFromCart, totalPrice, totalItems, setIsCartOpen } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate("/checkout");
  };

  return (
    <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
      <div className="cart-popup" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h3>🛒 Your Cart</h3>
          <button className="cart-close" onClick={() => setIsCartOpen(false)}>✕</button>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <div className="empty-icon">🛒</div>
            <p>Your cart is empty</p>
            <button className="btn-primary" onClick={() => setIsCartOpen(false)}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-image" />
                  <div className="cart-item-details">
                    <p className="cart-item-name">{item.name}</p>
                    <p className="cart-item-unit">{item.unit}</p>
                    <div className="cart-item-controls">
                      <div className="qty-control">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                      </div>
                      <span className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                      <button className="remove-btn" onClick={() => removeFromCart(item.id)}>🗑</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-footer">
              <div className="cart-summary">
                <div className="summary-row">
                  <span>{totalItems} Items</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="summary-row small">
                  <span>Delivery Fee</span>
                  <span>$2.00</span>
                </div>
                <div className="summary-row total">
                  <span>Total</span>
                  <span>${(totalPrice + 2).toFixed(2)}</span>
                </div>
              </div>
              <button className="checkout-btn" onClick={handleCheckout}>
                Checkout → ${(totalPrice + 2).toFixed(2)}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartPopup;
