"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Payment {
  id: any;
  tenantId: string;
  amount: number;
  paymentDate: string;
  paymentMode: string;
  status: string;
}

export default function PaymentsPage() {
  const router = useRouter();

  const [payments, setPayments] = useState<Payment[]>([]);

  const [showModal, setShowModal] = useState(false);

  const [payment, setPayment] = useState({
    tenantId: "",
    amount: "",
    paymentDate: "",
    paymentMode: "UPI",
    status: "PAID",
  });

  useEffect(() => {
    fetchPayments();
  }, []);

  async function fetchPayments() {
    try {
      const response = await fetch("http://localhost:8080/payment");

      if (response.ok) {
        const data = await response.json();
        setPayments(data);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function addPayment() {
    const response = await fetch("http://localhost:8080/payment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...payment,
        amount: Number(payment.amount),
      }),
    });

    if (response.ok) {
      alert("Payment Added Successfully!");

      setShowModal(false);

      setPayment({
        tenantId: "",
        amount: "",
        paymentDate: "",
        paymentMode: "UPI",
        status: "PAID",
      });

      fetchPayments();
    } else {
      alert("Failed to Add Payment");
    }
  }

  async function deletePayment(id: any) {
    await fetch(`http://localhost:8080/payment/${id}`, {
      method: "DELETE",
    });

    alert("Payment Deleted Successfully");

    fetchPayments();
  }

  return (
    <div className="min-h-screen bg-gray-100">

      <nav className="bg-blue-600 text-white px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">💳 Rent Tracker</h1>

        <button
          onClick={() => router.push("/dashboard")}
          className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold"
        >
          Dashboard
        </button>
      </nav>

      <div className="max-w-6xl mx-auto p-8">

        <div className="flex justify-between items-center mb-8">

          <h2 className="text-3xl font-bold">
            💳 Payments
          </h2>

          <button
            onClick={() => setShowModal(true)}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            + Add Payment
          </button>

        </div>

        <div className="bg-white rounded-xl shadow overflow-hidden">

          <table className="w-full">

            <thead className="bg-gray-200">

              <tr>
                <th className="p-4 text-left">Tenant Id</th>
                <th className="p-4 text-left">Amount</th>
                <th className="p-4 text-left">Date</th>
                <th className="p-4 text-left">Mode</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-center">Action</th>
              </tr>

            </thead>

            <tbody>

              {payments.map((payment) => (

                <tr key={payment.id} className="border-b hover:bg-gray-50">

                  <td className="p-4">{payment.tenantId}</td>

                  <td className="p-4 text-green-600 font-semibold">
                    ₹{payment.amount}
                  </td>

                  <td className="p-4">
                    {payment.paymentDate}
                  </td>

                  <td className="p-4">
                    {payment.paymentMode}
                  </td>

                  <td className="p-4">

                    {payment.status === "PAID" ? (

                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                        PAID
                      </span>

                    ) : (

                      <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">
                        PENDING
                      </span>

                    )}

                  </td>

                  <td className="p-4 text-center">

                    <button
                      className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                    >
                      ✏️
                    </button>

                    <button
                      onClick={() => deletePayment(payment.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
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

      {/* Add Payment Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">

          <div className="bg-white rounded-xl p-8 w-[450px]">

            <h2 className="text-2xl font-bold mb-6">
              Add Payment
            </h2>

            <div className="space-y-4">

              <input
                className="w-full border p-3 rounded"
                placeholder="Tenant Id"
                value={payment.tenantId}
                onChange={(e) =>
                  setPayment({
                    ...payment,
                    tenantId: e.target.value,
                  })
                }
              />

              <input
                type="number"
                className="w-full border p-3 rounded"
                placeholder="Amount"
                value={payment.amount}
                onChange={(e) =>
                  setPayment({
                    ...payment,
                    amount: e.target.value,
                  })
                }
              />

              <input
                type="date"
                className="w-full border p-3 rounded"
                value={payment.paymentDate}
                onChange={(e) =>
                  setPayment({
                    ...payment,
                    paymentDate: e.target.value,
                  })
                }
              />

              <select
                className="w-full border p-3 rounded"
                value={payment.paymentMode}
                onChange={(e) =>
                  setPayment({
                    ...payment,
                    paymentMode: e.target.value,
                  })
                }
              >
                <option value="UPI">UPI</option>
                <option value="Cash">Cash</option>
                <option value="Bank Transfer">Bank Transfer</option>
              </select>

              <select
                className="w-full border p-3 rounded"
                value={payment.status}
                onChange={(e) =>
                  setPayment({
                    ...payment,
                    status: e.target.value,
                  })
                }
              >
                <option value="PAID">PAID</option>
                <option value="PENDING">PENDING</option>
              </select>

            </div>

            <div className="flex justify-end gap-4 mt-8">

              <button
                onClick={() => setShowModal(false)}
                className="border px-5 py-2 rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={addPayment}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
              >
                Add Payment
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}