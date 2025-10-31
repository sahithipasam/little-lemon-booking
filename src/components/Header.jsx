import React from "react";

const Header = () => {
  return (
    <header style={{ backgroundColor: "#495E57", color: "white", padding: "1rem", textAlign: "center" }}>
      <h1 data-testid="pageTitle">Little Lemon Restaurant</h1>
    </header>
  );
};

export default Header;