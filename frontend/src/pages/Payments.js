import React, { useState } from "react";

function Payments() {

  const currentPlan = localStorage.getItem("currentPlan");

  const [paymentMethod, setPaymentMethod] = useState("");

  const handlePayment = () => {

    if (currentPlan === null) {

      alert("Please Subscribe to a Plan First 💖");

      return;
    }

    if (paymentMethod === "") {

      alert("Please Select Payment Method 💳");

      return;
    }

    alert(
      `Payment Successful 💖\n\nPlan: ${currentPlan}\nMethod: ${paymentMethod}`
    );
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#ffd6ec",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px",
      }}
    >

      <div
        style={{
          width: "450px",
          background: "white",
          padding: "40px",
          borderRadius: "25px",
          textAlign: "center",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
        }}
      >

        <h1
          style={{
            color: "#ff2fa0",
            marginBottom: "30px",
          }}
        >
          💳 Payment Gateway
        </h1>

        <h2>
          Current Plan:
        </h2>

        <h2 style={{ color: "#ff2fa0" }}>
          {currentPlan || "No Plan Selected"}
        </h2>

        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          style={{
            width: "100%",
            padding: "15px",
            marginTop: "30px",
            borderRadius: "10px",
            border: "1px solid gray",
            fontSize: "18px",
          }}
        >

          <option value="">
            Select Payment Method
          </option>

          <option value="UPI">
            UPI
          </option>

          <option value="Credit Card">
            Credit Card
          </option>

          <option value="Debit Card">
            Debit Card
          </option>

          <option value="Net Banking">
            Net Banking
          </option>

        </select>

        <button
          onClick={handlePayment}
          style={{
            width: "100%",
            marginTop: "30px",
            padding: "15px",
            border: "none",
            borderRadius: "10px",
            background: "#ff2fa0",
            color: "white",
            fontSize: "20px",
            cursor: "pointer",
          }}
        >
          Pay Now 💖
        </button>

      </div>

    </div>
  );
}

export default Payments;