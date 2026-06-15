import React, { useState } from "react";
import "./Login.css";
import bunny from "../assets/bunny.png";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const response = await fetch("http://localhost:9097/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email, password: password }),
      });

      const data = await response.json();

      if (data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);
        localStorage.setItem("userId", data.userId || data.id || "");

        alert("Login Successful 💖");

        if (data.role === "ADMIN") {
          navigate("/admin-home");
        } else {
          navigate("/user-home");
        }
      } else {
        alert("Invalid Credentials ❌");
      }
    } catch (error) {
      console.log(error);
      alert("Backend Connection Error");
    }
  };

  const handleSignup = async () => {
    try {
      const response = await fetch("http://localhost:9097/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name,
          email: email,
          password: password,
          role: "USER",
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Account Created Successfully 💖 Please Login!");
        setIsSignup(false);
      } else {
        alert(data.message || "Registration failed");
      }
    } catch (error) {
      console.log(error);
      alert("Backend Connection Error");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">

        {/* LEFT SIDE */}
        <div className="left-side">
          <img src={bunny} alt="bunny" className="bunny-image" />
          <h1>PinkFlix 💖</h1>
          <p>Unlimited movies, anime and magical entertainment ✨</p>
        </div>

        {/* RIGHT SIDE */}
        <div className="right-side">
          {isSignup ? (
            <>
              <h2>Create Account ✨</h2>
              <p className="subtitle">Join PinkFlix today 💖</p>

              <input
                type="text"
                placeholder="Enter Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button onClick={handleSignup}>Sign Up</button>

              <div className="register-text">
                Already have account?
                <span onClick={() => setIsSignup(false)}> Login</span>
              </div>
            </>
          ) : (
            <>
              <h2>Welcome Back 💖</h2>
              <p className="subtitle">Sign in to continue your dreamy journey ✨</p>

              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button onClick={handleLogin}>Login</button>

              <div className="register-text">
                New here?
                <span onClick={() => setIsSignup(true)}> Create Account</span>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}

export default Login;