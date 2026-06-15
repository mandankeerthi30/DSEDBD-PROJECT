import React, { useState } from "react";
import axios from "axios";

function AddPlan() {
  const [plan, setPlan] = useState({
    planName: "",
    price: "",
    durationDays: "",
  });

  const handleChange = (e) => {
    setPlan({
      ...plan,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:9090/plans", plan);

    alert("Plan Added Successfully");
  };

  return (
    <div style={{ margin: "30px" }}>
      <h2>Add New Plan</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="planName"
          placeholder="Plan Name"
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="number"
          name="price"
          placeholder="Price"
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="number"
          name="durationDays"
          placeholder="Duration"
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Add Plan</button>
      </form>
    </div>
  );
}

export default AddPlan;