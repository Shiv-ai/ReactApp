import "./Dashboard.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { checkDuplicateAadhaarService } from "../services/authservices";

function Dashboard() {

  const navigate = useNavigate();

  const [aadhaarData, setAadhaarData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {

    const user = localStorage.getItem("user");

    if (!user) {

      navigate("/");

    } else {

      loadDuplicateAadhaar();

    }

  }, [navigate]);


  const loadDuplicateAadhaar = async () => {

    try {

      setLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {

        navigate("/");
        return;

      }

      const hashList = [

        "1c505baca66d2226ed56126b2405a2866c6df5928c7c8f710d16bf99d23ffdcb299d3d75bd8a920a8388420a3ade255184303b6f12956acc37d7f9960163f926",

        "bb0d827841d8ce2a8425ef2d2792198b9881f3c1c22f116d11c1f52816972ad85fbebb210ce7bc6faae24a20642221a6fcc5da54e7afc10cda5483e519b3443e"

      ];

      const response = await checkDuplicateAadhaarService(hashList);

      console.log("API Response:", response);

      setAadhaarData(response.value ?? []);

      setLoading(false);

    } catch (err) {

      console.error(err);

      setError("Data load failed ❌");

      setLoading(false);

    }

  };


  const handleLogout = () => {

    localStorage.removeItem("user");
    localStorage.removeItem("token");

    navigate("/");

  };


  return (

    <div>

      <div className="navbar">

        <h2>📊 Aadhaar Dashboard</h2>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>

      </div>


      <div className="dashboard-container">

        <div className="table-card">

          <h3>Aadhaar Duplicate List</h3>


          {loading && <p>Loading data...</p>}

          {error && <p className="error">{error}</p>}


          <table>

            <thead>

              <tr>

                <th>Name</th>
                <th>Hash Aadhaar</th>
                <th>Registration No</th>

              </tr>

            </thead>

            <tbody>

              {aadhaarData.length > 0 ? (

                aadhaarData.map((item, index) => (

                  <tr key={index}>

                    <td>{item.name}</td>

                    <td className="hash-text">
                      {item.hashAadhaar}
                    </td>

                    <td>{item.awaasplus2024_RegNo}</td>

                  </tr>

                ))

              ) : (

                !loading && (

                  <tr>

                    <td colSpan="3">

                      No Data Found

                    </td>

                  </tr>

                )

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;