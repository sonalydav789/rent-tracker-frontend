"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Tenant {
  id: any;
  fullName: string;
  email: string;
  phoneNumber: string;
  roomNumber: string;
  monthlyRent: number;
  active: boolean;
}

export default function TenantsPage() {
  const router = useRouter();

  const [tenants, setTenants] = useState<Tenant[]>([]);

  const [showModal, setShowModal] = useState(false);

  const [tenant, setTenant] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    roomNumber: "",
    monthlyRent: "",
    active: true,
  });

  useEffect(() => {
    fetchTenants();
  }, []);

  async function fetchTenants() {
    const token = localStorage.getItem("token");

    try {
      const response = await fetch("http://localhost:8080/tenant", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setTenants(data);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function addTenant() {
    const token = localStorage.getItem("token");

    const response = await fetch("http://localhost:8080/tenant", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        ...tenant,
        monthlyRent: Number(tenant.monthlyRent),
      }),
    });

    if (response.ok) {
      alert("Tenant Added Successfully!");

      setShowModal(false);

      setTenant({
        fullName: "",
        email: "",
        phoneNumber: "",
        roomNumber: "",
        monthlyRent: "",
        active: true,
      });

      fetchTenants();
    } else {
      alert("Failed to Add Tenant");
    }
  }

    
async function deleteTenant(id: string) {

  const token = localStorage.getItem("token");

  const response = await fetch(
    `http://localhost:8080/tenant/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (response.ok) {
  alert("Tenant Deleted Successfully");
  fetchTenants();
} else {
  alert("Failed to Delete Tenant");
}
}
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-blue-600 text-white px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">🏠 Rent Tracker</h1>

        <button
          onClick={() => router.push("/dashboard")}
          className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold"
        >
          Dashboard
        </button>
      </nav>

      <div className="max-w-6xl mx-auto p-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">👥 Tenants</h2>

          <button
            onClick={() => setShowModal(true)}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            + Add Tenant
          </button>
        </div>

        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-200">
  <tr>
    <th className="p-4 text-left">Name</th>
    <th className="p-4 text-left">Email</th>
    <th className="p-4 text-left">Room</th>
    <th className="p-4 text-left">Rent</th>
    <th className="p-4 text-left">Status</th>
    <th className="p-4 text-center">Action</th>
  </tr>
</thead>

            <tbody>
  {tenants.map((tenant) => (
    
<tr key={tenant.email} className="border-b hover:bg-gray-50">
      <td className="p-4">{tenant.fullName}</td>

      <td className="p-4">{tenant.email}</td>

      <td className="p-4">{tenant.roomNumber}</td>

      <td className="p-4 font-semibold text-green-600">
        ₹{tenant.monthlyRent}
      </td>

      <td className="p-4">
        {tenant.active ? (
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
            Active
          </span>
        ) : (
          <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
            Inactive
          </span>
        )}
      </td>

      <td className="p-4 text-center">

        <button
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded mr-2"
        >
          ✏️
        </button>

        <button
          onClick={() => deleteTenant(tenant.id?.toString())}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
        >
          🗑️
        </button>

      </td>

    </tr>
  ))}
</tbody>
          </table>
        </div>
      </div>

      {/* Add Tenant Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white rounded-xl p-8 w-[450px]">
            <h2 className="text-2xl font-bold mb-6">Add Tenant</h2>

            <div className="space-y-4">
              <input
                className="w-full border p-3 rounded"
                placeholder="Full Name"
                value={tenant.fullName}
                onChange={(e) =>
                  setTenant({ ...tenant, fullName: e.target.value })
                }
              />

              <input
                className="w-full border p-3 rounded"
                placeholder="Email"
                value={tenant.email}
                onChange={(e) =>
                  setTenant({ ...tenant, email: e.target.value })
                }
              />

              <input
                className="w-full border p-3 rounded"
                placeholder="Phone Number"
                value={tenant.phoneNumber}
                onChange={(e) =>
                  setTenant({ ...tenant, phoneNumber: e.target.value })
                }
              />

              <input
                className="w-full border p-3 rounded"
                placeholder="Room Number"
                value={tenant.roomNumber}
                onChange={(e) =>
                  setTenant({ ...tenant, roomNumber: e.target.value })
                }
              />

              <input
                type="number"
                className="w-full border p-3 rounded"
                placeholder="Monthly Rent"
                value={tenant.monthlyRent}
                onChange={(e) =>
                  setTenant({ ...tenant, monthlyRent: e.target.value })
                }
              />
            </div>

            <div className="flex justify-end gap-4 mt-8">
              <button
                onClick={() => setShowModal(false)}
                className="border px-5 py-2 rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={addTenant}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
              >
                Add Tenant
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}