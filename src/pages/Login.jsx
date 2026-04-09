import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateToken } from "../services/authservices";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {

    try {

      // simple login validation (optional)
      if (!username || !password) {

        alert("Please enter username & password");

        return;

      }

      // call token API from service file
      const tokenResponse = await generateToken();

      console.log("Token Response:", tokenResponse);

      // store token
      localStorage.setItem("token", tokenResponse.token);

      // store username
      localStorage.setItem("user", username);

      // redirect dashboard
      navigate("/dashboard");

    } catch (error) {

      console.error("Token API Error:", error);

      alert("Token generation failed ❌");

    }

  };

  return (

    <div className="login-container">

      <div className="login-card">

        <h2>Login Panel</h2>

        <input
          type="text"
          placeholder="Enter Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>
          Login
        </button>

      </div>

    </div>

  );

}

export default Login;