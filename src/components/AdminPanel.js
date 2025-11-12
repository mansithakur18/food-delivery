import React from "react";

const ordersDemo = [
  { id: 1, items: ["Veg Pizza", "Orange Juice"], total: 349, status: "Delivered" },
  { id: 2, items: ["Chicken Biryani"], total: 380, status: "Preparing" },
];

export default function AdminPanel() {
  const container = { maxWidth: 900, margin: "4rem auto", padding: "0 20px" };
  const title = { fontSize: "2.25rem", fontWeight: 900, color: "#ff5722", marginBottom: 40 };
  const tableStyle = { width: "100%", borderCollapse: "collapse" };
  const thStyle = { border: "1px solid #ddd", padding: 12, backgroundColor: "#ffccbc", fontWeight: "bold" };
  const tdStyle = { border: "1px solid #ddd", padding: 12, textAlign: "center" };

  return (
    <div style={container}>
      <h1 style={title}>Admin Panel - Orders</h1>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Order ID</th>
            <th style={thStyle}>Items</th>
            <th style={thStyle}>Total (₹)</th>
            <th style={thStyle}>Status</th>
          </tr>
        </thead>
        <tbody>
          {ordersDemo.map(({ id, items, total, status }) => (
            <tr key={id}>
              <td style={tdStyle}>{id}</td>
              <td style={tdStyle}>{items.join(", ")}</td>
              <td style={tdStyle}>{total}</td>
              <td style={tdStyle}>{status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
