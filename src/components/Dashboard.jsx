import React from "react";
import { Outlet } from "react-router-dom";
import DashSidebar from "./DashSidebar";
import Title from "./Title";

const Dashboard = () => {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <DashSidebar />

      {/* Main content */}
      <div className="flex-1 p-6 bg-slate-900 text-white overflow-auto">
        <Title />
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
        <p>Welcome to Chef Kitchen Admin Panel</p>

        {/* Nested routes render here */}
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;
