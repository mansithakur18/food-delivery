import React, { useState } from "react";
import FoodItemCard from "./FoodItemCard";
import foodData from "../foodData";

const categories = ["All", "Veg", "Non-Veg", "Drinks", "Desserts"];

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredItems =
    selectedCategory === "All"
      ? foodData
      : foodData.filter((item) => item.category === selectedCategory);

  return (
    <div style={{ maxWidth: 1200, margin: "40px auto", padding: 20 }}>
      <div style={{ display: "flex", gap: 16, justifyContent: "center", marginBottom: 40 }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: "10px 25px",
              borderRadius: 30,
              border: "1.5px solid #ff5722",
              backgroundColor: selectedCategory === cat ? "#ff5722" : "#fff",
              color: selectedCategory === cat ? "#fff" : "#ff5722",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "1rem",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: 28,
        }}
      >
        {filteredItems.map((item) => (
          <FoodItemCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
