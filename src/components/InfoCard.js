import React from "react";
import "./InfoCard.css";

export default function InfoCard({ item }) {
  return (
    <div className="tile-card">
      <img src={item.photo} alt={item.heading} />
      <h2>{item.heading}</h2>
      <p>{item.description}</p>
    </div>
  );
}