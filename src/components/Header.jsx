import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartPopup from "./CartPopup";
import "./Header.css";

const Header = () => {
  const { totalItems, totalPrice, setIsCartOpen, isCartOpen } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem("isLoggedIn") === "true");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    navigate("/");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <>
      <header className="header">
        <div className="header-left">
          <Link to="/" className="logo">
            <span className="logo-icon">🛒</span>
            <span className="logo-text">PickBazar</span>
          </Link>
          <div className="category-badge">
            <span>🥦</span>
            <span>Grocery</span>
            <span className="chevron">▼</span>
          </div>
        </div>

        <nav className="header-nav">
          <Link to="/">Shops</Link>
          <Link to="/">Offers</Link>
          <Link to="/">Contact</Link>
          <div className="dropdown">
            Pages <span>▼</span>
          </div>
        </nav>

        <div className="header-actions">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-btn">🔍</button>
          </form>
          {isLoggedIn ? (
            <button className="btn-join" onClick={handleLogout}>Logout</button>
          ) : (
            <Link to="/login" className="btn-join">Login</Link>
          )}
          <button
            className="cart-btn"
            onClick={() => setIsCartOpen(!isCartOpen)}
          >
            🛒
            {totalItems > 0 && (
              <span className="cart-badge">{totalItems}</span>
            )}
          </button>
        </div>
      </header>
      {isCartOpen && <CartPopup />}
    </>
  );
};

export default Header;
