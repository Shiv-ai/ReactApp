import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {

    if (username === "admin" && password === "1234") {

      // save login session
      localStorage.setItem("user", username);

      // redirect dashboard
      navigate("/dashboard");

    } else {

      alert("Invalid Login ❌");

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