import React, { useEffect, useState } from "react";
import Admin from "./Admin";
import axios from "axios";

interface User {
  status?: "active" | "inactive";
}

const Dashboard = () => {
  const [userCount, setUserCount] = useState(0);
  const [activeCount, setActiveCount] = useState(0);
  const [inactiveCount, setInactiveCount] = useState(0);
  const [collapsed, setCollapsed] = useState(false);

  const fetchUserStats = async () => {
    try {
      const res = await axios.get<User[]>("http://localhost:5000/users");
      const users = res.data;

      setUserCount(users.length);
      setActiveCount(users.filter((u) => (u.status || "active") === "active").length);
      setInactiveCount(users.filter((u) => u.status === "inactive").length);
    } catch (err: unknown) {
      const error = err as any;
      console.error("Error fetching user stats:", error.response?.data || error.message);
    }
  };

  useEffect(() => {
    fetchUserStats();
  }, []);

  const StatCard = ({ value, label, color }: { value: number; label: string; color: string }) => (
    <div className="card" style={{   width: "200px",   height: "200px",   display: "flex",   alignItems: "center",   justifyContent: "center",   flexDirection: "column",   boxShadow: "0 4px 10px rgba(0,0,0,0.1)",   borderRadius: "10px",   borderTop: `5px solid ${color}`, }}>
      <h2 style={{ color }}>{value}</h2>
      <p>{label}</p>
    </div>
  );

  return (
    <div className={`main-container ${collapsed ? "collapsed" : ""}`}>
      <Admin collapsed={collapsed} setCollapsed={setCollapsed} />

      <div
        className="dashboard-content"
        style={{
          marginLeft: "240px",
          padding: "20px",
          flex: 1,
          transition: "margin-left 0.3s ease",
        }}
      >
        <h1
          className="fw-bold ps-3 mb-3"
          style={{
            fontSize: "2rem",
            borderLeft: "4px solid #A268FF",
            color: "#A268FF",
          }}
        >
          Dashboard
        </h1>

        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          <StatCard value={userCount} label="Total Users" color="#A268FF" />
          <StatCard value={activeCount} label="Active Users" color="#28a745" />
          <StatCard value={inactiveCount} label="Inactive Users" color="#dc3545" />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
