import React from "react";
import "./Profile.css";

function Profile() {

  return (

    <div className="profile-container">

      <div className="profile-card">

        <img
          src="https://cdn-icons-png.flaticon.com/512/4140/4140048.png"
          alt="profile"
        />

        <h1>Keerthi 💖</h1>

        <p>Email: keerthi@gmail.com</p>

        <p>Phone: +91 9876543210</p>

        <p>Current Plan: Premium ✨</p>

      </div>

    </div>
  );
}

export default Profile;