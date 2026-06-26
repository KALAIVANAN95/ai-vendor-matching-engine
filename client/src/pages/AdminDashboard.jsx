import React from "react";
import { Link } from "react-router-dom";
function AdminDashboard() {
  const stats = [
    {
      title: "Total Vendors",
      value: 50,
      color: "bg-blue-500",
    },
    {
      title: "Matched Vendors",
      value: 18,
      color: "bg-green-500",
    },
    {
      title: "Average Rating",
      value: "4.7",
      color: "bg-yellow-500",
    },
    {
      title: "Available Vendors",
      value: 35,
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      
<div className="flex justify-between items-center mb-8">
  <h1 className="text-3xl font-bold text-blue-600">
    Admin Dashboard
  </h1>

  <Link
    to="/"
    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
  >
    🏠 Back to Home
  </Link>
</div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div
              className={`w-12 h-12 rounded-full ${item.color} mb-4`}
            ></div>

            <h2 className="text-lg font-semibold text-gray-600">
              {item.title}
            </h2>

            <p className="text-3xl font-bold mt-3">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminDashboard;