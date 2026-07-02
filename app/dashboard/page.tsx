"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const [dashboard, setDashboard] = useState({
    totalTenants: 0,
    totalPayments: 0,
  });
  useEffect(() => {
  const token = localStorage.getItem("token");

  if (!token) {
    router.push("/login");
  }
}, []);

  useEffect(() => {
    fetchDashboard();
  }, []);

  async function fetchDashboard() {
    const token = localStorage.getItem("token");

    try {
      const response = await fetch("http://localhost:8080/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setDashboard(data);
      } else {
        alert("Failed to load dashboard");
      }
    } catch (error) {
      console.error(error);
      alert("Backend is not running!");
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-blue-600 text-white px-8 py-4 flex justify-between items-center shadow">
        <h1 className="text-2xl font-bold">🏠 Rent Tracker</h1>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            router.push("/login");
          }}
          className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100"
        >
          Logout
        </button>
      </nav>

      <div className="max-w-6xl mx-auto p-8">
        {/* Welcome */}
        <div className="mb-10">
          <h2 className="text-4xl font-bold text-gray-800">
            Welcome Back 👋
          </h2>

          <p className="text-gray-500 mt-2">
            Manage your tenants and rent payments from one place.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-xl shadow p-6">
            <p className="text-gray-500">👥 Total Tenants</p>

            <h2 className="text-4xl font-bold mt-2 text-blue-600">
              {dashboard.totalTenants}
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <p className="text-gray-500">💳 Total Payments</p>

            <h2 className="text-4xl font-bold mt-2 text-green-600">
              {dashboard.totalPayments}
            </h2>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <p className="text-gray-500">💰 Rent Collected</p>

            <h2 className="text-4xl font-bold mt-2 text-purple-600">
              ₹0
            </h2>
          </div>
        </div>

        {/* Action Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow p-8 hover:shadow-lg transition">
            <h2 className="text-2xl font-bold mb-3">
              👥 Manage Tenants
            </h2>

            <p className="text-gray-500 mb-6">
              Add, update and delete tenants.
            </p>

            <button
              onClick={() => router.push("/tenants")}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
            >
              Open
            </button>
          </div>

          <div className="bg-white rounded-xl shadow p-8 hover:shadow-lg transition">
            <h2 className="text-2xl font-bold mb-3">
              💳 Manage Payments
            </h2>

            <p className="text-gray-500 mb-6">
              Track rent payments easily.
            </p>

            <button
              onClick={() => router.push("/payments")}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
            >
              Open
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}