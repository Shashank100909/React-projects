import { Link } from "react-router-dom"

function Navbar() {
  return (<nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        background: "#eee",
        padding: "1rem",
        zIndex: 1000,
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
      }}
    >
      <Link to="/counter" style={{margin:"0 1rem"}}>Counter</Link>
      <Link to="/bgcolor" style={{ margin: "0 1rem" }}>BgColor</Link>
      <Link to="/password" style={{ margin: "0 1rem" }}>Password</Link>
      <Link to="/props" style={{ margin: "0 1rem" }}>Props</Link>
      <Link to="/weather" style={{ margin: "0 1rem" }}>Weather</Link>
    </nav>
  )
}

export default Navbar