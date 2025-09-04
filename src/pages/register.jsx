import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const [register, setRegister] = useState({
    username: "",
    password: "",
    first_name: "",
    last_name: "",
    age: "",
    gender: "",
    email: "",
    mobile_number: "",
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const useRegister = async () => {
    try {
      const response = await axios.post("http://localhost:8080/register", {
        ...register,
        age: Number(register.age),
        mobile_number: Number(register.mobile_number),
      });

      setError("");
      setSuccess(response.data.message);
      navigate("/");
    } catch (err) {
      setSuccess("");
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRegister({
      ...register,
      [name]: value,
    });
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  };

  const formRow = {
    display: "flex",
    gap: "20px",
    marginBottom: "20px",
  };

  const formCol = { flex: 1, display: "flex", flexDirection: "column", gap: "6px" };

  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw" }}>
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
          Join Shashank’s Shopping Site 🛍️
        </h1>
        <p style={{ fontSize: "18px", maxWidth: "400px", textAlign: "center" }}>
          Create your account today and unlock exclusive deals, offers, and a
          personalized shopping journey.
        </p>
      </div>

      {/* Right Form Section */}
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
            width: "480px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ textAlign: "center", marginBottom: "30px", color: "#2A2420" }}>
            Register
          </h2>

          {/* First + Last Name */}
          <div style={formRow}>
            <div style={formCol}>
              <label>First Name</label>
              <input
                type="text"
                name="first_name"
                value={register.first_name}
                onChange={handleChange}
                style={inputStyle}
              />
            </div>
            <div style={formCol}>
              <label>Last Name</label>
              <input
                type="text"
                name="last_name"
                value={register.last_name}
                onChange={handleChange}
                style={inputStyle}
              />
            </div>
          </div>

          {/* Age + Gender */}
          <div style={formRow}>
            <div style={formCol}>
              <label>Age</label>
              <input
                type="number"
                name="age"
                value={register.age}
                onChange={handleChange}
                style={inputStyle}
              />
            </div>
            <div style={formCol}>
              <label>Gender</label>
              <input
                type="text"
                name="gender"
                value={register.gender}
                onChange={handleChange}
                style={inputStyle}
              />
            </div>
          </div>

          {/* Mobile + Email */}
          <div style={formRow}>
            <div style={formCol}>
              <label>Mobile Number</label>
              <input
                type="number"
                name="mobile_number"
                value={register.mobile_number}
                onChange={handleChange}
                style={inputStyle}
              />
            </div>
            <div style={formCol}>
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={register.email}
                onChange={handleChange}
                style={inputStyle}
              />
            </div>
          </div>

          {/* Username + Password */}
          <div style={formRow}>
            <div style={formCol}>
              <label>Username</label>
              <input
                type="text"
                name="username"
                value={register.username}
                onChange={handleChange}
                style={inputStyle}
              />
            </div>
            <div style={formCol}>
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={register.password}
                onChange={handleChange}
                style={inputStyle}
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={useRegister}
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#896A58",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
              marginTop: "10px",
            }}
          >
            Register
          </button>

          {/* Success/Error messages */}
          {success && <p style={{ color: "green", marginTop: "10px" }}>{success}</p>}
          {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

          <p style={{ marginTop: "15px", textAlign: "center" }}>
            Already have an account? <Link to="/">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
