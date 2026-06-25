import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

/**
 * Profile Page
 * - Displays user information
 * - Uses common layout (Navbar + Sidebar + Footer)
 */
const Profile = () => {
  return (
    <>
      {/* Top Navigation */}
      <Navbar />

      <div className="container-fluid">
        <div className="row">

          {/* Sidebar */}
          <div className="col-md-2 p-0">
            <Sidebar />
          </div>

          {/* Main Content */}
          <div className="col-md-10 p-4">
            <h2 className="mb-4">My Profile</h2>

            <div className="card shadow-sm border-0">
              <div className="card-body">

                <h5 className="card-title mb-3">User Details</h5>

                <p><strong>Name:</strong> Shaik Umar</p>
                <p><strong>Email:</strong> umar@example.com</p>
                <p><strong>Role:</strong> Trainee Software Engineer</p>
                <p><strong>Department:</strong> IT</p>

                {/* Update button (future feature) */}
                <button className="btn btn-primary mt-3">
                  Edit Profile
                </button>

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default Profile;