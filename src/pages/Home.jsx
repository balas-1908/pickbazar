import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import ProductCard from "../components/ProductCard";
import { fetchProducts } from "../data/mockData";
import { useLocation } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const location = useLocation();
  const searchQuery = new URLSearchParams(location.search).get("search") || "";

  useEffect(() => {
    setLoading(true);
    fetchProducts(activeCategory, searchQuery).then((data) => {
      setProducts(data);
      setLoading(false);
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="home-layout">
      <Sidebar activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      <main className="home-main">
        <div className="section-header">
          <h2 className="section-title">
            {searchQuery ? `Results for "${searchQuery}"` : activeCategory === "All" ? "All Products" : activeCategory}
          </h2>
          <span className="product-count">{products.length} items</span>
        </div>
        {loading ? (
          <div className="loading-grid">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="skeleton-card" />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="no-products">
            <div className="no-products-icon">🔍</div>
            <h3>No products found</h3>
            <p>Try a different category or search term</p>
          </div>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
