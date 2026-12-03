
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Registration.css";

function Registration() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: ""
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

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    if (!/^\d{10}$/.test(formData.mobile)) {
      setMessage("Enter valid 10-digit mobile number");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          mobile: formData.mobile,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Registration Successful!");
        setFormData({
          name: "",
          email: "",
          mobile: "",
          password: "",
          confirmPassword: ""
        });
      } else {
        setMessage(data.message || "Registration Failed");
      }
    } catch (error) {
      console.error(error);
      setMessage("Server connection failed");
    }
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        <h2>Grama Seva</h2>
        <p>Create Your Account</p>

        <label>Full Name</label>
        <input type="text" name="name" placeholder="Enter your full name"
          value={formData.name} onChange={handleChange} required />

        <label>Email Address</label>
        <input type="email" name="email" placeholder="Enter your email"
          value={formData.email} onChange={handleChange} required />

        <label>Mobile Number</label>
        <input type="tel" name="mobile" placeholder="Enter 10 digit mobile number"
          value={formData.mobile} onChange={handleChange}
          maxLength="10" required />

        <label>Password</label>
        <input type="password" name="password" placeholder="Create password"
          value={formData.password} onChange={handleChange}
          minLength="8" required />

        <label>Confirm Password</label>
        <input type="password" name="confirmPassword"
          placeholder="Confirm your password"
          value={formData.confirmPassword} onChange={handleChange} required />

        <button type="submit">Register</button>

        <p>{message}</p>

        <p className="login-link">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </form>
    </div>
  );
}

export default Registration;
