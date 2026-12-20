import React from "react";
import "./BannerSection.css";

export default function BannerSection({ heading, subtitle, actionLabel }) {
  return (
    <div
      className="banner-wrap"
      style={{ backgroundImage: "url('/images/tennis.jpg')" }}
    >
      <div className="banner-content">
        <h1>{heading}</h1>
        <p>{subtitle}</p>
        <button>{actionLabel}</button>
      </div>
    </div>
  );
}