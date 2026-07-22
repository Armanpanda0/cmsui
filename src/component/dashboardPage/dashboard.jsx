// dashboard.jsx - Remove the ocean background parts
import React, { useState } from "react";
import Navbars from "../static/navbar";
import "./dashboard.css";

const Dashboard = () => {
  // Remove all ocean background code (canvasRef, moodName, moodTime, timeOfDay, etc.)
  // Just keep the dashboard content

  const stats = [
    { title: "Total Contract Employees", value: 45, color: "#4CAF50" },
    { title: "Active Contracts", value: 32, color: "#2196F3" },
    { title: "Pending Approvals", value: 8, color: "#FF9800" },
    { title: "Expired Contracts", value: 5, color: "#F44336" },
  ];

  const recentEmployees = [
    { name: "John Doe", position: "Software Engineer", status: "Active" },
    { name: "Jane Smith", position: "Designer", status: "Pending" },
    { name: "Bob Johnson", position: "Manager", status: "Active" },
    { name: "Alice Brown", position: "Developer", status: "Expired" },
  ];

  return (
    <>
      {/* Dashboard Content */}
      <div className="dashboard-container">
        <Navbars />
        <div className="dashboard-content">
          <h1 className="dashboard-title">Contract Employee Dashboard</h1>

          {/* Stats Cards */}
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <h2 className="stat-value" style={{ color: stat.color }}>
                  {stat.value}
                </h2>
                <p className="stat-title">{stat.title}</p>
              </div>
            ))}
          </div>

          {/* Recent Employees Table */}
          <div className="table-container">
            <h2 className="table-title">Recent Contract Employees</h2>
            <table className="employee-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Position</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentEmployees.map((employee, index) => (
                  <tr key={index}>
                    <td>{employee.name}</td>
                    <td>{employee.position}</td>
                    <td>
                      <span
                        className={`status-badge ${
                          employee.status === "Active"
                            ? "status-active"
                            : employee.status === "Pending"
                            ? "status-pending"
                            : "status-expired"
                        }`}
                      >
                        {employee.status}
                      </span>
                    </td>
                    <td>
                      <button className="action-button action-button-view">
                        View
                      </button>
                      <button className="action-button action-button-edit">
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <h2 className="quick-actions-title">Quick Actions</h2>
            <div className="quick-actions-buttons">
              <button className="quick-action-btn btn-add">
                Add New Employee
              </button>
              <button className="quick-action-btn btn-report">
                Generate Report
              </button>
              <button className="quick-action-btn btn-contracts">
                Manage Contracts
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;