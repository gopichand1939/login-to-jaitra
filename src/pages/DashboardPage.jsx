import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function DashboardPage() {
  const [userEmail, setUserEmail] = useState("");
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeProjects: 0,
    revenue: 0,
    tasks: 0,
  });
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    const email = localStorage.getItem("userEmail") || "tummapalagopichand@gmail.com";
    setUserEmail(email);

    const randomStats = {
      totalUsers: Math.floor(Math.random() * 10000) + 1000,
      activeProjects: Math.floor(Math.random() * 50) + 10,
      revenue: Math.floor(Math.random() * 1000000) + 50000,
      tasks: Math.floor(Math.random() * 500) + 100,
    };
    setStats(randomStats);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userEmail");
    toast.success("Logged out successfully!");
    navigate("/login");
  };

  const activities = [
    { id: 1, action: "New user registered", time: "2 minutes ago", icon: "👤" },
    { id: 2, action: "Project updated", time: "15 minutes ago", icon: "📁" },
    { id: 3, action: "Task completed", time: "1 hour ago", icon: "✅" },
    { id: 4, action: "Report generated", time: "2 hours ago", icon: "📊" },
    { id: 5, action: "System backup completed", time: "3 hours ago", icon: "💾" },
  ];

  const getProjectColorClasses = (color) => {
    const colors = {
      blue: { bg: "bg-blue-100", text: "text-blue-800", progress: "bg-blue-500" },
      green: { bg: "bg-green-100", text: "text-green-800", progress: "bg-green-500" },
      purple: { bg: "bg-purple-100", text: "text-purple-800", progress: "bg-purple-500" },
      orange: { bg: "bg-orange-100", text: "text-orange-800", progress: "bg-orange-500" },
    };
    return colors[color] || colors.blue;
  };

  const projects = [
    { id: 1, name: "Project Alpha", progress: 75, status: "In Progress", color: "blue" },
    { id: 2, name: "Project Beta", progress: 45, status: "In Progress", color: "green" },
    { id: 3, name: "Project Gamma", progress: 90, status: "Almost Done", color: "purple" },
    { id: 4, name: "Project Delta", progress: 30, status: "Starting", color: "orange" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-gray-800">Dashboard</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">{userEmail}</span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome Back!</h1>
          <p className="text-gray-600 mt-2">Here's what's happening with your account today.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Users</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalUsers.toLocaleString()}</p>
              </div>
              <div className="text-4xl">👥</div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Active Projects</p>
                <p className="text-3xl font-bold text-gray-900">{stats.activeProjects}</p>
              </div>
              <div className="text-4xl">📁</div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Revenue</p>
                <p className="text-3xl font-bold text-gray-900">${stats.revenue.toLocaleString()}</p>
              </div>
              <div className="text-4xl">💰</div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Tasks</p>
                <p className="text-3xl font-bold text-gray-900">{stats.tasks}</p>
              </div>
              <div className="text-4xl">✅</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activities</h2>
            <div className="space-y-4">
              {activities.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg">
                  <div className="text-2xl">{activity.icon}</div>
                  <div className="flex-1">
                    <p className="text-gray-900 font-medium">{activity.action}</p>
                    <p className="text-sm text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Active Projects</h2>
            <div className="space-y-4">
              {projects.map((project) => {
                const colorClasses = getProjectColorClasses(project.color);
                return (
                  <div key={project.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-semibold text-gray-900">{project.name}</h3>
                      <span className={`px-2 py-1 rounded text-xs ${colorClasses.bg} ${colorClasses.text}`}>
                        {project.status}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div
                        className={`${colorClasses.progress} h-2 rounded-full transition-all`}
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-600">{project.progress}% Complete</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-6 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="p-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition text-center">
              <div className="text-2xl mb-2">➕</div>
              <div className="text-sm">New Project</div>
            </button>
            <button className="p-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition text-center">
              <div className="text-2xl mb-2">📊</div>
              <div className="text-sm">View Reports</div>
            </button>
            <button className="p-4 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition text-center">
              <div className="text-2xl mb-2">⚙️</div>
              <div className="text-sm">Settings</div>
            </button>
            <button className="p-4 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition text-center">
              <div className="text-2xl mb-2">📧</div>
              <div className="text-sm">Messages</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

