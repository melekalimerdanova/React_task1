import React from "react";
import "./BottomBar.css";

export default function BottomBar({ note }) {
  return (
    <div className="bottom-bar">
      <h3>{note}</h3>
    </div>
  );
}