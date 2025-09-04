import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await axios.post("http://localhost:8080/login", {
        username,
        password,
      });
      setError("");
      setSuccess(response.data.message);
      localStorage.setItem("token", response.data.token);
      console.log("Login success:", response.data);
      navigate("/shopping-page");
    } catch (err) {
      setSuccess("");
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      <div
        style={{
          flex: 1,
          backgroundColor: "#567257",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          flexDirection: "column",
          padding: "40px",
        }}
      >
        <h1 style={{ fontSize: "36px", fontWeight: "700", marginBottom: "20px" }}>
          Welcome to Shashank’s Shopping Site 🛍️
        </h1>
        <p style={{ fontSize: "18px", maxWidth: "400px", textAlign: "center" }}>
          Discover the best deals and products curated just for you.  
          Login to explore your personalized shopping experience.
        </p>
      </div>

     
      <div
        style={{
          flex: 1,
          backgroundColor: "#567257",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            backgroundColor: "white",
            padding: "40px",
            borderRadius: "12px",
            width: "350px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#2A2420" }}>
            Login
          </h2>

          
          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "6px" }}>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
          </div>

         
          <div style={{ marginBottom: "15px" }}>
            <label style={{ display: "block", marginBottom: "6px" }}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          
          <button
            onClick={handleLogin}
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#896A58",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Login
          </button>
         
        <p style={{ marginTop: "15px", textAlign: "center" }}>
             Do not have account? 
          <Link to="/register">Register</Link>
          </p>
          {success && <p style={{ color: "green", marginTop: "10px" }}>{success}</p>}
          {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
        </div>
      </div>
    </div>
  );
}

export default Login;
