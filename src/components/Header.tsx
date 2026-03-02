import { useState } from "react";

export default function Header() {
  const [query, setQuery] = useState("");

  return (
    <header className="top-bar">
      <div className="logo">REPAIR3D</div>
      <div className="search-container">
        <input
          type="text"
          className="search-box"
          placeholder="Search parts..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <nav className="top-links">
        <a href="tel:6098893000">(609) 889-3000</a>
        <a href="mailto:service@repair3d.com">Email Us</a>
        <a href="#">Order</a>
        <a href="#">Order History</a>
      </nav>
    </header>
  );
}
