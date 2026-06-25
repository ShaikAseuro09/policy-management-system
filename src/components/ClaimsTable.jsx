import React from "react";

const ClaimsTable = ({ data }) => {
  return (
    <div className="table-responsive mt-4">
      <table className="table table-bordered table-hover shadow-sm">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Policy</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.policyNumber}</td>
              <td>₹{item.amount}</td>
              <td>
                <span className={`badge bg-${item.status === "Approved" ? "success" : "warning"}`}>
                  {item.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
};

export default ClaimsTable;