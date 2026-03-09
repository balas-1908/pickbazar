import React from "react";
import { categories } from "../data/mockData";
import "./Sidebar.css";

const Sidebar = ({ activeCategory, setActiveCategory }) => {
  return (
    <aside className="sidebar">
      <ul className="category-list">
        <li
          className={`category-item ${activeCategory === "All" ? "active" : ""}`}
          onClick={() => setActiveCategory("All")}
        >
          <span className="cat-icon">🏪</span>
          <span className="cat-name">All Products</span>
        </li>
        {categories.map((cat) => (
          <li
            key={cat.id}
            className={`category-item ${activeCategory === cat.name ? "active" : ""}`}
            onClick={() => setActiveCategory(cat.name)}
          >
            <span className="cat-icon">{cat.icon}</span>
            <span className="cat-name">{cat.name}</span>
            <span className="cat-arrow">›</span>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
