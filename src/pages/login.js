
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./login.css";


function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("Please wait...");

    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Login Successful!");
        console.log("User:", data.user);
      } else {
        setMessage(data.message || "Login Failed");
      }
    } catch (error) {
      console.error(error);
      setMessage("Server connection failed");
    }    
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Grama Seva</h2>
        <p>Login to Your Account</p>

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Login</button>

        <p className="message">{message}</p>

        <p>
          Don't have an account?
          <Link to="/register"> Register Here</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
