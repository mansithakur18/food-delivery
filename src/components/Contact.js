import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // You can add form submission logic here (e.g. API call or email service)
    setSubmitted(true);
  };

  const containerStyle = {
    maxWidth: 700,
    margin: "4rem auto",
    padding: "20px",
    backgroundColor: "#fff",
    borderRadius: 16,
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
    fontFamily: "'Poppins', sans-serif",
  };

  const titleStyle = {
    textAlign: "center",
    color: "#ff5722",
    fontSize: "2.5rem",
    fontWeight: "900",
    marginBottom: "2rem",
  };

  const labelStyle = {
    display: "block",
    marginBottom: 8,
    fontWeight: "600",
    fontSize: 16,
    color: "#444",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 15px",
    marginBottom: "20px",
    borderRadius: 10,
    border: "1.5px solid #ddd",
    fontSize: 16,
    outline: "none",
    transition: "border-color 0.3s",
  };

  const textareaStyle = {
    ...inputStyle,
    height: 120,
    resize: "vertical",
  };

  const buttonStyle = {
    width: "100%",
    padding: "14px",
    backgroundColor: "#ff5722",
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
    border: "none",
    borderRadius: 12,
    cursor: "pointer",
    transition: "background-color 0.3s",
  };

  const successMsgStyle = {
    padding: "15px",
    backgroundColor: "#e7f5e7",
    color: "#2a7b2a",
    fontWeight: "700",
    borderRadius: 10,
    textAlign: "center",
    marginBottom: 20,
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Contact Us</h1>
      {submitted && <p style={successMsgStyle}>Thank you for reaching out! We will get back to you soon.</p>}
      <form onSubmit={handleSubmit}>
        <label style={labelStyle} htmlFor="name">Name</label>
        <input
          style={inputStyle}
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          placeholder="Your full name"
        />

        <label style={labelStyle} htmlFor="email">Email</label>
        <input
          style={inputStyle}
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          placeholder="Your email address"
        />

        <label style={labelStyle} htmlFor="message">Message</label>
        <textarea
          style={textareaStyle}
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          placeholder="Write your message here..."
        />

        <button style={buttonStyle} type="submit">Submit</button>
      </form>
    </div>
  );
}
