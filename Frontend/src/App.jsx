import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider.jsx";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Courses from "./pages/Course";
import Contact from "./pages/Contact"; 

function App() {
  const { authUser } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/contact" element={<Contact />} />
      <Route
        path="/course"
        element={authUser ? <Courses /> : <Navigate to="/login" />}
      />
    </Routes>
  );
}

export default App;
