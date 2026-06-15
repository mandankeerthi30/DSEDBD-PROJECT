import React from "react";

function Plans() {

  const subscribePlan = (plan) => {

    localStorage.setItem("currentPlan", plan);

    alert(`Successfully Subscribed to ${plan} Plan 💖`);

    window.location.href = "/home";
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#ffd6ec",
        padding: "40px",
      }}
    >

      <h1
        style={{
          textAlign: "center",
          color: "#ff2fa0",
          marginBottom: "50px",
          fontSize: "50px",
        }}
      >
        🌟 Choose Your Subscription Plan 🌟
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap",
        }}
      >

        {/* BASIC */}

        <div style={cardStyle}>

          <h2 style={titleStyle}>Basic</h2>

          <h1>₹199</h1>

          <p>✔ 720p Streaming</p>
          <p>✔ 1 Device</p>

          <button
            style={buttonStyle}
            onClick={() => subscribePlan("Basic")}
          >
            Subscribe
          </button>

        </div>

        {/* STANDARD */}

        <div style={cardStyle}>

          <h2 style={titleStyle}>Standard</h2>

          <h1>₹499</h1>

          <p>✔ Full HD</p>
          <p>✔ 2 Devices</p>

          <button
            style={buttonStyle}
            onClick={() => subscribePlan("Standard")}
          >
            Subscribe
          </button>

        </div>

        {/* PREMIUM */}

        <div style={cardStyle}>

          <h2 style={titleStyle}>Premium</h2>

          <h1>₹999</h1>

          <p>✔ Ultra HD</p>
          <p>✔ 5 Devices</p>

          <button
            style={buttonStyle}
            onClick={() => subscribePlan("Premium")}
          >
            Subscribe
          </button>

        </div>

      </div>

    </div>
  );
}

/* STYLES */

const cardStyle = {

  width: "300px",

  background: "white",

  padding: "30px",

  borderRadius: "20px",

  textAlign: "center",

  boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
};

const titleStyle = {

  color: "#ff2fa0",

  fontSize: "35px",
};

const buttonStyle = {

  marginTop: "20px",

  width: "100%",

  padding: "14px",

  border: "none",

  borderRadius: "10px",

  background: "#ff2fa0",

  color: "white",

  fontSize: "18px",

  cursor: "pointer",
};

export default Plans;