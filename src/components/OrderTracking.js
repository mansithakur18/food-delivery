import React from "react";

export default function OrderTracking() {
  const container = { maxWidth: 700, margin: "3rem auto", padding: 20, textAlign: "center" };
  const title = { fontSize: 26, fontWeight: 900, marginBottom: 24, color: "#ff5722" };
  const boxStyle = {
    backgroundColor: "#fff3e0",
    borderRadius: 16,
    padding: 30,
    boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
  };
  const status = { fontWeight: 700, fontSize: 22, marginBottom: 15, color: "#333" };
  const detail = { fontSize: 16, color: "#555" };

  // For demo, randomly pick a status
  const statusArr = [
    { status: "Preparing", detail: "Your order is getting ready." },
    { status: "Out for Delivery", detail: "The rider is on the way." },
    { status: "Delivered", detail: "Your order has been delivered." },
  ];
  const current = statusArr[Math.floor(Math.random() * statusArr.length)];

  return (
    <div style={container}>
      <h2 style={title}>Order Tracking</h2>
      <div style={boxStyle}>
        <p style={status}>Status: {current.status}</p>
        <p style={detail}>{current.detail}</p>
        <img
          src="https://okcredit-blog-images-prod.storage.googleapis.com/2020/12/food-delivery-2.jpg"
          alt="Order Map"
          style={{ marginTop: 20, maxWidth: "100%", borderRadius: 12 }}
        />
      </div>
    </div>
  );
}
