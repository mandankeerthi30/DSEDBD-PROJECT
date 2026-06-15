import React from "react";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Login from "./components/Login";
import AddPlan from "./components/AddPlan";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Plans from "./pages/Plans";
import Payments from "./pages/Payments";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/home" element={<Home />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/plans" element={<Plans />} />

        <Route path="/add-plan" element={<AddPlan />} />

        <Route path="/payments" element={<Payments />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;