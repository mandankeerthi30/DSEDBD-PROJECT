import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./UserHome.css";

function UserHome() {
  const navigate = useNavigate();
  const [plans, setPlans] = useState([]);
  const [subscription, setSubscription] = useState(null);

  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (!role) navigate("/");

    // Fetch available plans
    fetch("http://localhost:9097/api/plans", {
      headers: { Authorization: "Bearer " + token },
    })
      .then((res) => res.json())
      .then((data) => setPlans(data))
      .catch((err) => console.log("Plans error:", err));

    // Fetch user's current subscription silently
    if (userId) {
      fetch(`http://localhost:9097/api/subscriptions/user/${userId}`, {
        headers: { Authorization: "Bearer " + token },
      })
        .then((res) => {
          if (!res.ok) return null;
          return res.json();
        })
        .then((data) => {
          if (data && Array.isArray(data) && data.length > 0) {
            setSubscription(data[0]);
          }
        })
        .catch((err) => console.log("Subscription error:", err));
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const handleSubscribe = async (planId, planName) => {
    try {
      const response = await fetch("http://localhost:9097/api/subscriptions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({ userId, planId, status: "ACTIVE" }),
      });
      if (response.ok) {
        localStorage.setItem("currentPlan", planName);
        alert(`Subscribed to ${planName} 💖`);
        window.location.reload();
      } else {
        alert("Subscription failed. Try again.");
      }
    } catch (err) {
      console.log("Subscribe error:", err);
      alert("Error connecting to server");
    }
  };

  return (
    <div className="user-container">
      <div className="user-overlay">

        {/* HEADER */}
        <div className="user-header">
          <h1 className="user-title">💖 PinkFlix</h1>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>

        {/* NAVBAR */}
        <div className="user-navbar">
          <button onClick={() => navigate("/profile")}>👤 Profile</button>
          <button onClick={() => navigate("/plans")}>📋 Plans</button>
          <button onClick={() => navigate("/payments")}>💳 Payments</button>
        </div>

        {/* WELCOME */}
        <div className="user-welcome">
          <h2>Welcome Back ✨</h2>
          <p>Enjoy your favourite shows, anime and movies 🎬</p>
        </div>

        {/* CURRENT SUBSCRIPTION */}
        <div className="subscription-box">
          <h2>📌 Your Current Plan</h2>
          {subscription ? (
            <>
              <p>
                Active Plan:{" "}
                <span>
                  {subscription.planName || localStorage.getItem("currentPlan")}
                </span>
              </p>
              <p>Status: <span>{subscription.status}</span></p>
              <p>Expiry: <span>30 Days Remaining</span></p>
              <button
                className="cancel-btn"
                onClick={() => navigate("/plans")}
              >
                Change / Cancel Plan
              </button>
            </>
          ) : (
            <p>No active plan. Subscribe below 💖</p>
          )}
        </div>

        {/* AVAILABLE PLANS */}
        <h2 className="section-title">🌟 Available Plans</h2>

        <div className="user-plans-grid">
          {plans.length > 0 ? (
            plans.map((plan) => (
              <div className="user-plan-card" key={plan.id}>
                <h2>{plan.name || plan.planName}</h2>
                <h3>₹{plan.price}/month</h3>
                <p>{plan.description || "Premium streaming experience"}</p>
                <button
                  className="subscribe-btn"
                  onClick={() =>
                    handleSubscribe(plan.id, plan.name || plan.planName)
                  }
                >
                  Subscribe
                </button>
              </div>
            ))
          ) : (
            <>
              <div className="user-plan-card">
                <h2>Basic</h2>
                <h3>₹199/month</h3>
                <p>✔ 720p Streaming</p>
                <p>✔ 1 Device</p>
                <p>✔ Ads Supported</p>
                <button className="subscribe-btn">Subscribe</button>
              </div>
              <div className="user-plan-card">
                <h2>Standard</h2>
                <h3>₹499/month</h3>
                <p>✔ Full HD</p>
                <p>✔ 2 Devices</p>
                <p>✔ Ad Free</p>
                <button className="subscribe-btn">Subscribe</button>
              </div>
              <div className="user-plan-card">
                <h2>Premium</h2>
                <h3>₹999/month</h3>
                <p>✔ Ultra HD</p>
                <p>✔ 5 Devices</p>
                <p>✔ Dolby Atmos</p>
                <button className="subscribe-btn">Subscribe</button>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  );
}

export default UserHome;