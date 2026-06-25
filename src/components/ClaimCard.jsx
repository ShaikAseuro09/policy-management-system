import React from "react";

const ClaimCard = ({ title, value, icon, color }) => {
  return (
    <div className="col-md-4 mb-3">
      <div className={`card shadow border-0 bg-${color} text-white`}>
        <div className="card-body d-flex justify-content-between align-items-center">
          <div>
            <h6>{title}</h6>
            <h3>{value}</h3>
          </div>
          <div style={{ fontSize: "2rem" }}>{icon}</div>
        </div>
      </div>
    </div>
  );
};

export default ClaimCard;