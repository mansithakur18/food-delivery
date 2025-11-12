import React from "react";
import { useCart } from "../contexts/CartContext";

export default function Cart() {
  const { cart, removeItem, clearCart } = useCart();

  const container = {
    maxWidth: 700,
    margin: "4rem auto",
    backgroundColor: "white",
    padding: "2rem 1.5rem",
    borderRadius: 18,
    boxShadow: "0 12px 28px rgba(0,0,0,0.15)",
  };
  const title = { fontSize: "2.25rem", fontWeight: 900, color: "#ff5722", marginBottom: 30, textAlign: "center" };
  const itemStyle = {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 10px",
    borderBottom: "1px solid #eee",
    fontWeight: 600,
    fontSize: 18,
  };
  const removeBtn = {
    backgroundColor: "#d32f2f",
    border: "none",
    color: "white",
    padding: "6px 15px",
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: 700,
    fontSize: "1rem",
  };

  if (cart.length === 0) return <p style={{ textAlign: "center", marginTop: 80, fontSize: 22 }}>Your cart is empty.</p>;

  return (
    <div style={container}>
      <h2 style={title}>Your Cart</h2>
      {cart.map((item) => (
        <div key={item.id} style={itemStyle}>
          <span>{item.name} - ₹{item.price}</span>
          <button style={removeBtn} onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}
      <div style={{ marginTop: 24, fontWeight: 700, fontSize: 20, textAlign: "right" }}>
        Total: ₹{cart.reduce((sum, item) => sum + item.price, 0)}
      </div>
      <button
        onClick={clearCart}
        style={{
          marginTop: 30,
          backgroundColor: "#ff5722",
          color: "white",
          border: "none",
          padding: "14px 30px",
          fontWeight: 700,
          fontSize: 18,
          width: "100%",
          borderRadius: 12,
          cursor: "pointer",
        }}
      >
        Place Order
      </button>
    </div>
  );
}
