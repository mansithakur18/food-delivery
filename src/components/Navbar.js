import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const navStyle = {
    backgroundColor: "#ff5722",
    padding: "16px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 999,
    boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
  };
  const ulStyle = { listStyle: "none", display: "flex", gap: 30, margin: 0, padding: 0 };
  const linkBase = {
    color: "white",
    fontWeight: 600,
    textDecoration: "none",
    padding: "6px 14px",
    borderRadius: "8px",
    fontSize: "1rem",
    transition: "background-color 0.3s",
  };

  return (
    <nav style={navStyle}>
      <h1 style={{ fontWeight: 900, fontSize: "2rem" }}>Foodie Frenzy</h1>
      <ul style={ulStyle}>
        {["/", "/menu", "/cart", "/track", "/admin", "/contact"].map((path) => {
          const name = path === "/" ? "Deals" : path.slice(1)[0].toUpperCase() + path.slice(2);
          const activeStyle = location.pathname === path ? { backgroundColor: "#d84315" } : {};
          return (
            <li key={path}>
              <Link to={path} style={{ ...linkBase, ...activeStyle }}>
                {name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
