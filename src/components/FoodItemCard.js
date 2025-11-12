import React from "react";
import { useCart } from "../contexts/CartContext";

export default function FoodItemCard({ item }) {
  const { addItem } = useCart();

  return (
    <div style={{
      backgroundColor: "white",
      borderRadius: 16,
      boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
      overflow: "hidden",
      display: "flex",
      flexDirection: "column",
      transition: "transform 0.3s ease",
    }}>
      <img
        src={item.image}
        alt={item.name}
        style={{ width: "100%", height: 180, objectFit: "cover" }}
      />
      <div style={{ padding: 20, flexGrow: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{
          fontSize: 20,
          fontWeight: "bold",
          color: "#333",
          marginBottom: 12,
          textAlign: "center",
        }}>
          {item.name}
        </div>
        <div style={{
          fontWeight: "700",
          color: "#ff5722",
          fontSize: 18,
          marginBottom: 18,
          textAlign: "center",
        }}>
          ₹{item.price}
        </div>
        <button 
          onClick={() => addItem(item)}
          style={{
            backgroundColor: "#ff5722",
            border: "none",
            borderRadius: 12,
            padding: "12px 0",
            color: "white",
            fontWeight: "700",
            fontSize: 17,
            cursor: "pointer",
            transition: "background-color 0.25s ease",
            width: "100%",
          }}
          onMouseOver={e => e.target.style.backgroundColor = "#e64a19"}
          onMouseOut={e => e.target.style.backgroundColor = "#ff5722"}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
