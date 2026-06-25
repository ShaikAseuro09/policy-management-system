import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="bg-light p-3 vh-100 border-end">
      <h5 className="mb-3">Menu</h5>

      <ul className="nav flex-column">
        <li className="nav-item">
          <Link className="nav-link" to="/dashboard">📊 Dashboard</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/claims">📁 Claims</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/profile">👤 Profile</Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;