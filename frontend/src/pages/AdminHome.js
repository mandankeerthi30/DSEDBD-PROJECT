import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminHome.css";

function AdminHome() {
  const navigate = useNavigate();
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (!role || role !== "ADMIN") {
      navigate("/");
    }

    fetch("http://localhost:9097/api/plans", {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
    })
      .then((res) => res.json())
      .then((data) => setPlans(data))
      .catch((err) => console.log(err));
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const handleDeletePlan = async (id) => {
    if (!window.confirm("Delete this plan?")) return;
    try {
      await fetch(`http://localhost:9097/api/plans/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: "Bearer " + localStorage.getItem("token"),
        },
      });
      setPlans(plans.filter((p) => p.id !== id));
      alert("Plan deleted ✅");
    } catch (err) {
      alert("Error deleting plan");
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-overlay">

        <div className="admin-header">
          <h1 className="admin-title">👑 PinkFlix Admin Panel</h1>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>

        <div className="admin-navbar">
          <button onClick={() => navigate("/add-plan")}>➕ Add New Plan</button>
          <button onClick={() => navigate("/plans")}>📋 View All Plans</button>
          <button onClick={() => navigate("/payments")}>💳 Payments</button>
          <button onClick={() => navigate("/profile")}>👤 Profile</button>
        </div>

        <div className="admin-welcome">
          <h2>Welcome, Admin 👑</h2>
          <p>Manage plans, users, and subscriptions from here</p>
        </div>

        <div className="admin-stats">
          <div className="admin-stat-card">
            <h1>1200+</h1>
            <p>Total Users</p>
          </div>
          <div className="admin-stat-card">
            <h1>850</h1>
            <p>Active Subscriptions</p>
          </div>
          <div className="admin-stat-card">
            <h1>₹5L+</h1>
            <p>Total Revenue</p>
          </div>
          <div className="admin-stat-card">
            <h1>{plans.length}</h1>
            <p>Plans Available</p>
          </div>
        </div>

        <h2 className="section-title">📦 Manage Plans</h2>

        {plans.length === 0 ? (
          <p style={{ textAlign: "center", fontSize: "20px" }}>
            No plans found. Add one above ➕
          </p>
        ) : (
          <div className="admin-plans-grid">
            {plans.map((plan) => (
              <div className="admin-plan-card" key={plan.id}>
                <h2>{plan.name || plan.planName}</h2>
                <h3>₹{plan.price}/month</h3>
                <p>{plan.description || "No description"}</p>
                <div className="admin-plan-actions">
                  <button className="edit-btn" onClick={() => navigate(`/edit-plan/${plan.id}`)}>
                    ✏️ Edit
                  </button>
                  <button className="delete-btn" onClick={() => handleDeletePlan(plan.id)}>
                    🗑️ Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <h2 className="section-title">⚡ Quick Actions</h2>
        <div className="quick-actions">
          <div className="action-card" onClick={() => navigate("/add-plan")}>
            <span>➕</span>
            <p>Add Plan</p>
          </div>
          <div className="action-card" onClick={() => navigate("/payments")}>
            <span>💳</span>
            <p>View Payments</p>
          </div>
          <div className="action-card" onClick={() => navigate("/plans")}>
            <span>📋</span>
            <p>All Plans</p>
          </div>
          <div className="action-card" onClick={() => navigate("/profile")}>
            <span>👤</span>
            <p>My Profile</p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminHome;