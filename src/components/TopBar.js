import React from "react";
import "./TopBar.css";

export default function TopBar({ brandTitle }) {
  return (
    <div className="topbar">
      <div className="brand-box">
        <img src="/images/ball.png" alt="brand" />
        <h2>{brandTitle}</h2>
      </div>

      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Programs</a>
        <a href="#">Contact</a>
      </div>
    </div>
  );
}