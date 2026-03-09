import React from "react";
import { banners } from "../data/mockData";
import "./Banner.css";

const Banner = () => {
  const banner = banners[0];

  return (
    <div className="banner-container">
      <div
        className="banner"
        style={{ backgroundImage: `url(${banner.image})` }}
      >
        <div className="banner-overlay">
          <div className="banner-content">
            <h2 className="banner-title">{banner.title}</h2>
            <p className="banner-subtitle">{banner.subtitle}</p>
            <button className="banner-cta">{banner.ctaText}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
