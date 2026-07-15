import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthProvider";

function Logout() {
  const navigate = useNavigate();
  const { setAuthUser } = useAuth();

  const handleLogout = () => {
    localStorage.removeItem("Users");
    setAuthUser(null);
    navigate("/login");
  };

  return (
    <button
      onClick={handleLogout}
      className="px-3 py-2 bg-red-500 text-white rounded-md cursor-pointer"
    >
      Logout
    </button>
  );
}

export default Logout;