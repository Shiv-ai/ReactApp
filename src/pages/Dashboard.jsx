import "./Dashboard.css";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Dashboard() {

  const navigate = useNavigate();

  useEffect(() => {

    const user = localStorage.getItem("user");

    if (!user) {

      navigate("/");

    }

  }, [navigate]);   // 👈 yaha dependency add kare

  const handleLogout = () => {

    localStorage.removeItem("user");

    navigate("/");

  };

  return (

    <div>

      <div className="navbar">

        <h2>My Dashboard</h2>

        <button onClick={handleLogout}>
          Logout
        </button>

      </div>

      <div className="dashboard-container">

        <div className="card">Users</div>

        <div className="card">Reports</div>

        <div className="card">Settings</div>

        <div className="card">Analytics</div>

      </div>

    </div>

  );

}

export default Dashboard;