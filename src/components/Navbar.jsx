import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/navbar.css";


function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();
 

  if (!user) return null;

  const handleLogout = () => {
    logout();           
    navigate("/login"); 
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <h2>ExpenseTracker</h2>
      </div>

      <ul className="navbar-links">
        <NavLink
          to="/dashboard"
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/expenses"
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          expenses
        </NavLink>

        <NavLink
          to="/summary"
          className={({ isActive }) => (isActive ? "active-link" : "")}
        >
          Monthly Summary

        </NavLink>
      </ul>

      <div className="navbar-actions">
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
