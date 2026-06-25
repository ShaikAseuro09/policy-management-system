import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import ClaimsTable from "../components/ClaimsTable";
import Footer from "../components/Footer";
import { getClaims } from "../services/api";

const Claims = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const res = await getClaims();
      setData(res);
    };
    fetch();
  }, []);

  return (
    <>
      <Navbar />

      <div className="container-fluid">
        <div className="row">
          <div className="col-md-2"><Sidebar /></div>

          <div className="col-md-10 p-3">
            <h2>Claims</h2>
            <ClaimsTable data={data} />
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Claims;