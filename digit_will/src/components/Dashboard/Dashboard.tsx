import { useState } from "react";
import "./Dashboard.css";

interface DashboardProps {
  user: string;
  onLogout: () => void;
}

export const Dashboard = ({ user, onLogout }: DashboardProps) => {
  const [activeTab, setActiveTab] = useState<"accounts" | "will">("accounts");

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="user-info">
          <span>Welcome, {user}</span>
          <button className="logout-link" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="main-area">
          <div className="tabs-container">
            <button
              className={`tab-btn ${activeTab === "accounts" ? "active" : ""}`}
              onClick={() => setActiveTab("accounts")}
            >
              Accounts
            </button>

            <button
              className={`tab-btn ${activeTab === "will" ? "active" : ""}`}
              onClick={() => setActiveTab("will")}
            >
              Digital Will
            </button>

            {activeTab === "accounts" && (
              <div className="promo-bubble">
                Did you explore Lloyds Digital Will yet?
              </div>
            )}
          </div>

          <div className="content-view">
            {activeTab === "accounts" && (
              <div className="card-grid">
                <div className="info-card">
                  <h3>Classic Current Account</h3>
                  <div className="balance">£12,450.00</div>
                  <div className="account-number">30-94-55 | ****4921</div>
                  <div className="status-indicator">● Active • Available</div>
                </div>

                <div className="info-card">
                  <h3>Club Lloyds Saver</h3>
                  <div className="balance">£45,200.50</div>
                  <div className="account-number">30-94-55 | ****8812</div>
                  <div className="status-indicator">● Active • Available</div>
                </div>
              </div>
            )}

            {activeTab === "will" && (
              <div
                className="info-card"
                style={{ textAlign: "center", padding: "60px" }}
              >
                <h2 style={{ color: "#D20A11", fontSize: "28px" }}>
                  Digital Will Management
                </h2>
                <p style={{ color: "#666", fontSize: "16px" }}>
                  Secure your digital legacy today.
                </p>

                <div
                  style={{
                    marginTop: "30px",
                    padding: "30px",
                    backgroundColor: "#f9fafb",
                    borderRadius: "12px",
                  }}
                >
                  <p style={{ marginBottom: "20px" }}>
                    You currently have <strong>0</strong> assets protected.
                  </p>
                  <button
                    style={{
                      backgroundColor: "#006A4D",
                      color: "white",
                      padding: "12px 30px",
                      fontSize: "16px",
                      fontWeight: "bold",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                      boxShadow: "0 4px 6px rgba(0, 106, 77, 0.2)",
                    }}
                  >
                    Create New Will
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
