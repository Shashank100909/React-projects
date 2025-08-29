import { Link } from "react-router-dom";

function ShopNavbar() {
  return (
    <nav
      style={{
        backgroundColor: "#567257", // green as main navbar background
        padding: "14px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 50,
        boxShadow: "0 4px 6px rgba(0,0,0,0.2)",
      }}
    >
      {/* Left side - Logo / Home */}
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <span
          style={{
            fontSize: "22px",
            fontWeight: "700",
            color: "#D9D8D5", // light gray text
            letterSpacing: "1px",
          }}
        >
          🛍️ ShopEase
        </span>

        <Link
          to="/shopping-page"
          style={{
            color: "#ACAB9E",
            fontSize: "18px",
            textDecoration: "none",
            transition: "color 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.color = "#896A58")} // brown hover
          onMouseOut={(e) => (e.target.style.color = "#ACAB9E")}
        >
          Home
        </Link>
      </div>

      {/* Right side - Links */}
      <div style={{ display: "flex", gap: "32px" }}>
        <Link
          to="/cart"
          style={{
            color: "#D9D8D5",
            fontSize: "18px",
            fontWeight: "500",
            textDecoration: "none",
            transition: "color 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.color = "#896A58")}
          onMouseOut={(e) => (e.target.style.color = "#D9D8D5")}
        >
          Cart
        </Link>
        <Link
          to="/profile"
          style={{
            color: "#D9D8D5",
            fontSize: "18px",
            fontWeight: "500",
            textDecoration: "none",
            transition: "color 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.color = "#896A58")}
          onMouseOut={(e) => (e.target.style.color = "#D9D8D5")}
        >
          My Profile
        </Link>
      </div>
    </nav>
  );
}

export default ShopNavbar;
