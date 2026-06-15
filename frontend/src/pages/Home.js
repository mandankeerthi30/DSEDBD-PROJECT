import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {

  const navigate = useNavigate();

  return (

    <div className="home-container">

      <div className="overlay">

        <h1 className="title">
          💖 Subscription and Plan Management Interface 💖
        </h1>

        {/* NAVBAR */}

        <div className="navbar">

          <button onClick={() => navigate("/profile")}>
            Profile
          </button>

          <button onClick={() => navigate("/plans")}>
            Plans
          </button>

          <button onClick={() => navigate("/payments")}>
            Payments
          </button>

        </div>

        {/* WELCOME */}

        <div className="welcome-section">

          <h2>Welcome Keerthi ✨</h2>

          <p>
            Manage your subscriptions easily and enjoy premium entertainment 🎬
          </p>

        </div>

        {/* CURRENT PLAN */}

        <div className="subscription-box">

          <h2>📌 Current Subscription</h2>

          <p>
            Active Plan:
            <span>
  {localStorage.getItem("currentPlan") || "No Plan"}
</span>
          </p>

          <p>
            Expiry:
            <span> 30 Days Remaining </span>
          </p>

        </div>

        {/* STATS */}

        <div className="stats-container">

          <div className="stat-card">
            <h1>1200+</h1>
            <p>Active Users</p>
          </div>

          <div className="stat-card">
            <h1>850</h1>
            <p>Premium Subscribers</p>
          </div>

          <div className="stat-card">
            <h1>₹5L+</h1>
            <p>Total Revenue</p>
          </div>

        </div>

        {/* PLANS */}

        <h1 className="plan-title">
          🌟 Subscription Plans
        </h1>

        <div className="plans-container">

          {/* BASIC */}

          <div className="plan-card">

            <h2>Basic</h2>

            <h3>₹199/month</h3>

            <p>✔ 720p Streaming</p>
            <p>✔ 1 Device</p>
            <p>✔ Ads Supported</p>

            <button className="subscribe-btn">
              Subscribe
            </button>

          </div>

          {/* STANDARD */}

          <div className="plan-card">

            <h2>Standard</h2>

            <h3>₹499/month</h3>

            <p>✔ Full HD</p>
            <p>✔ 2 Devices</p>
            <p>✔ Ad Free</p>

            <button className="subscribe-btn">
              Subscribe
            </button>

          </div>

          {/* PREMIUM */}

          <div className="plan-card">

            <h2>Premium</h2>

            <h3>₹999/month</h3>

            <p>✔ Ultra HD</p>
            <p>✔ 5 Devices</p>
            <p>✔ Dolby Atmos</p>

            <button className="subscribe-btn">
              Subscribe
            </button>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Home;