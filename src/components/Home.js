import React from "react";

export default function Home() {
  const bgStyle = {
    backgroundImage:
      "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1470&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center center",
    height: "80vh",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textShadow: "2px 2px 8px rgba(0,0,0,0.7)",
    padding: "0 20px",
  };

  const headingStyle = {
    fontSize: "3.5rem",
    fontWeight: "900",
    marginBottom: "1rem",
    textAlign: "center",
  };

  const subheadingStyle = {
    fontSize: "1.5rem",
    maxWidth: 600,
    textAlign: "center",
  };

  const buttonStyle = {
    marginTop: "2rem",
    backgroundColor: "#ff5722",
    border: "none",
    padding: "15px 45px",
    borderRadius: "30px",
    fontSize: "1.2rem",
    fontWeight: "700",
    color: "white",
    cursor: "pointer",
    boxShadow: "0 6px 12px rgba(255,87,34,0.5)",
    transition: "background-color 0.3s",
  };

  const handleClick = () => {
    // If you want, navigate to Menu page
    window.location.href = "/menu";
  };

  return (
    <div style={bgStyle}>
      <h1 style={headingStyle}>Today's Best Food Deals</h1>
      <p style={subheadingStyle}>
        Discover delicious deals and discounts on your favorite meals. Enjoy a
        great dining experience from the comfort of your home!
      </p>
      <button
        onClick={handleClick}
        style={buttonStyle}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#e64a19")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#ff5722")}
      >
        Explore Menu
      </button>
    </div>
  );
}
