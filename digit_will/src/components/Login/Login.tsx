import { useState } from "react";
import "./Login.css";
import logoImg from "../../assets/scotish_windows.png";
import usersData from "../../users.json";

interface User {
  id: number;
  username: string;
  name: string;
  password?: string;
}

interface LoginProps {
  onLoginSuccess: (name: string) => void;
}

const usersDataTyped = usersData as User[];

export const Login = ({ onLoginSuccess }: LoginProps) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!username || !password) {
      setError("Please enter both username and password.");
      return;
    }

    const foundUser = usersDataTyped.find(
      (u) => u.username === username && u.password === password,
    );

    if (foundUser) {
      setError("");
      onLoginSuccess(foundUser.name);
    } else {
      setError("Invalid credentials. Access denied.");
    }
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-card">
        <div className="brand-section">
          <img src={logoImg} alt="Lloyds Logo" className="brand-logo" />
          <div className="brand-text">
            Welcome to Lloyds
            <br />
            Digital Will Platform
          </div>
        </div>

        <div className="form-section">
          <div className="mobile-header">
            <img src={logoImg} alt="Lloyds Logo" className="mobile-logo" />
          </div>

          <h2>Log in</h2>
          {error && <div className="error-msg">{error}</div>}

          <div className="input-group">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="login-btn" onClick={handleLogin}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
};
