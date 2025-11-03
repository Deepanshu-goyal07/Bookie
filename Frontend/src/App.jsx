import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./home/Home";
import Courses from "./courses/Courses";
import Signup from "./components/Signup";

function App() {
  return (
    <Routes>
      {/* Home route */}
      <Route path="/" element={<Home />} />

      {/* Courses route */}
      <Route path="/course" element={<Courses />} />

      <Route path="/signup" element={<Signup />} />
    </Routes>
  );
}

export default App;
