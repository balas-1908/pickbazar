import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate, Link } from "react-router-dom";
import "./Checkout.css";

const Checkout = () => {
  const { cartItems, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();
  const deliveryFee = 2.0;
  const tax = totalPrice * 0.08;
  const grandTotal = totalPrice + deliveryFee + tax;

  if (cartItems.length === 0) {
    return (
      <div className="checkout-empty">
        <div className="empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Add some products before checking out</p>
        <Link to="/" className="btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <Link to="/" className="back-link">← Back to Shop</Link>
        <h1>Checkout</h1>
        <span className="step-indicator">Step 1 of 2</span>
      </div>

      <div className="checkout-content">
        {/* Left: Delivery Info */}
        <div className="checkout-left">
          <div className="checkout-section">
            <h2>📍 Delivery Address</h2>
            <form className="checkout-form">
              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input type="text" placeholder="John" defaultValue="John" />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input type="text" placeholder="Doe" defaultValue="Doe" />
                </div>
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="john@example.com" defaultValue="john@example.com" />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input type="tel" placeholder="+1 234 567 8900" defaultValue="+1 234 567 8900" />
              </div>
              <div className="form-group">
                <label>Street Address</label>
                <input type="text" placeholder="123 Main Street" defaultValue="123 Main Street" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input type="text" placeholder="New York" defaultValue="New York" />
                </div>
                <div className="form-group">
                  <label>ZIP Code</label>
                  <input type="text" placeholder="10001" defaultValue="10001" />
                </div>
              </div>
            </form>
          </div>

          <div className="checkout-section">
            <h2>🚚 Delivery Method</h2>
            <div className="delivery-options">
              <label className="delivery-option selected">
                <input type="radio" name="delivery" defaultChecked />
                <div className="option-content">
                  <div>
                    <strong>Standard Delivery</strong>
                    <p>3–5 business days</p>
                  </div>
                  <span className="option-price">$2.00</span>
                </div>
              </label>
              <label className="delivery-option">
                <input type="radio" name="delivery" />
                <div className="option-content">
                  <div>
                    <strong>Express Delivery</strong>
                    <p>Next day</p>
                  </div>
                  <span className="option-price">$5.99</span>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div className="checkout-right">
          <div className="order-summary">
            <h2>🧾 Order Summary</h2>
            <div className="ordered-items">
              {cartItems.map((item) => (
                <div key={item.id} className="ordered-item">
                  <div className="ordered-item-left">
                    <img src={item.image} alt={item.name} className="ordered-item-img" />
                    <div>
                      <p className="ordered-item-name">{item.name}</p>
                      <p className="ordered-item-unit">{item.unit} × {item.quantity}</p>
                    </div>
                  </div>
                  <span className="ordered-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="order-totals">
              <div className="total-row">
                <span>Subtotal ({totalItems} items)</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Delivery Fee</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="total-row grand-total">
                <span>Grand Total</span>
                <span>${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              className="proceed-payment-btn"
              onClick={() => navigate("/payment", { state: { total: grandTotal.toFixed(2) } })}
            >
              Proceed to Payment →
            </button>
            <Link to="/" className="continue-shopping">← Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
