import React, { useState } from "react";
import "../styles/Tabs.css";

export default function Tabs() {
  const [active, setActive] = useState("Posts");
  const tabs = ["Posts", "Photos", "Reels"];

  const handleClick = (tab) => {
    if (tab === "Photos.jsx") { 
      window.location.href = "/photos"; 
    } else {
      setActive(tab);
    }
  };

  return (
    <div className="tabs">
      {tabs.map((tab) => (
        <div
          key={tab}
          className={`tab ${active === tab ? "active" : ""}`}
          onClick={() => handleClick(tab)}
        >
          {tab}
        </div>
      ))}
    </div>
  );
}
