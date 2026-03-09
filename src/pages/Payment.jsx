import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Payment.css";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const total = location.state?.total || "0.00";
  const [method, setMethod] = useState("card");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [cardData, setCardData] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });

  const handleConfirm = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      clearCart();
    }, 2000);
  };

  if (success) {
    return (
      <div className="payment-success">
        <div className="success-animation">✅</div>
        <h1>Order Placed Successfully!</h1>
        <p>Thank you for your purchase. Your groceries are on the way!</p>
        <div className="success-details">
          <p>Order Total: <strong>${total}</strong></p>
          <p>Estimated Delivery: <strong>3–5 Business Days</strong></p>
        </div>
        <div className="success-actions">
          <Link to="/" className="btn-primary">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-page">
      <div className="payment-header">
        <Link to="/checkout" className="back-link">← Back to Checkout</Link>
        <h1>💳 Payment</h1>
        <span className="step-indicator">Step 2 of 2</span>
      </div>

      <div className="payment-content">
        <div className="payment-left">
          <div className="payment-methods">
            <h2>Select Payment Method</h2>
            <div className="method-tabs">
              <button
                className={`method-tab ${method === "card" ? "active" : ""}`}
                onClick={() => setMethod("card")}
              >
                💳 Credit / Debit Card
              </button>
              <button
                className={`method-tab ${method === "upi" ? "active" : ""}`}
                onClick={() => setMethod("upi")}
              >
                📱 UPI
              </button>
              <button
                className={`method-tab ${method === "cod" ? "active" : ""}`}
                onClick={() => setMethod("cod")}
              >
                💵 Cash on Delivery
              </button>
            </div>
          </div>

          {method === "card" && (
            <form onSubmit={handleConfirm} className="card-form">

              <div className="form-group">
                <label>Card Number</label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  maxLength={19}
                  value={cardData.number}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, "").slice(0, 16);
                    const formatted = val.replace(/(.{4})/g, "$1 ").trim();
                    setCardData({ ...cardData, number: formatted });
                  }}
                  required
                />
              </div>
              <div className="form-group">
                <label>Card Holder Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={cardData.name}
                  onChange={(e) => setCardData({ ...cardData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    maxLength={5}
                    value={cardData.expiry}
                    onChange={(e) => {
                      let val = e.target.value.replace(/\D/g, "");
                      if (val.length >= 2) val = val.slice(0, 2) + "/" + val.slice(2);
                      setCardData({ ...cardData, expiry: val });
                    }}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input
                    type="password"
                    placeholder="•••"
                    maxLength={3}
                    value={cardData.cvv}
                    onChange={(e) => setCardData({ ...cardData, cvv: e.target.value.replace(/\D/g, "") })}
                    required
                  />
                </div>
              </div>
              <button type="submit" className="pay-btn" disabled={loading}>
                {loading ? "Processing..." : `Pay $${total}`}
              </button>
            </form>
          )}

          {method === "upi" && (
            <form onSubmit={handleConfirm} className="upi-form">
              <div className="form-group">
                <label>UPI ID</label>
                <input type="text" placeholder="example@paytm / example@gpay" required />
              </div>
              <button type="submit" className="pay-btn" disabled={loading}>
                {loading ? "Processing..." : `Pay $${total}`}
              </button>
            </form>
          )}

          {method === "cod" && (
            <div className="cod-section">
              <div className="cod-info">
                <div className="cod-icon">💵</div>
                <h3>Cash on Delivery</h3>
                <p>Pay when your order is delivered to your doorstep.</p>
                <ul>
                  <li>✅ No advance payment required</li>
                  <li>✅ Pay exact amount</li>
                  <li>⚠️ Please keep exact change ready</li>
                </ul>
              </div>
              <button className="pay-btn" onClick={handleConfirm} disabled={loading}>
                {loading ? "Placing Order..." : `Place Order - $${total}`}
              </button>
            </div>
          )}
        </div>

        <div className="payment-right">
          <div className="payment-summary">
            <h2>Order Total</h2>
            <div className="total-amount">${total}</div>
            <div className="security-badges">
              <div className="security-badge">🔒 SSL Secured</div>
              <div className="security-badge">🛡 PCI Compliant</div>
            </div>
            <div className="accepted-cards">
              <p>Accepted Payment Methods</p>
              <div className="card-logos">
                <span className="card-logo">VISA</span>
                <span className="card-logo">MC</span>
                <span className="card-logo">AMEX</span>
                <span className="card-logo">UPI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
