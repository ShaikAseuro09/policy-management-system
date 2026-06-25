import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ClaimCard from "../components/ClaimCard";
import ClaimsTable from "../components/ClaimsTable";
import Footer from "../components/Footer";
import { getClaims } from "../services/api";

const Dashboard = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const res = await getClaims();
      setData(res);
    };
    fetch();
  }, []);

  const total = data.length;
  const approved = data.filter(i => i.status === "Approved").length;
  const pending = data.filter(i => i.status === "Pending").length;

  return (
    <>
      <Navbar />

      <div className="container-fluid">
        <div className="row">
          <div className="col-md-2"><Sidebar /></div>

          <div className="col-md-10 p-3">
            <h2>Dashboard</h2>

            <div className="row mt-3">
              <ClaimCard title="Total Claims" value={total} icon="📊" color="primary" />
              <ClaimCard title="Approved" value={approved} icon="✅" color="success" />
              <ClaimCard title="Pending" value={pending} icon="⏳" color="warning" />
            </div>

            <ClaimsTable data={data} />
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Dashboard;