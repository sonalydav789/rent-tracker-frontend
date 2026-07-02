"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();

  const [owner, setOwner] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    password: "",
  });

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();

    const response = await fetch("http://localhost:8080/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(owner),
    });

    if (response.ok) {
      alert("Account Created Successfully!");

      router.push("/login");
    } else {
      const message = await response.text();
      alert(message);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSignup}
        className="bg-white p-8 rounded-xl shadow-lg w-[420px]"
      >
        <h1 className="text-3xl font-bold text-center mb-6">
          Create Account
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          value={owner.fullName}
          onChange={(e) =>
            setOwner({ ...owner, fullName: e.target.value })
          }
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="email"
          placeholder="Email"
          value={owner.email}
          onChange={(e) =>
            setOwner({ ...owner, email: e.target.value })
          }
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="text"
          placeholder="Phone Number"
          value={owner.phoneNumber}
          onChange={(e) =>
            setOwner({ ...owner, phoneNumber: e.target.value })
          }
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          value={owner.password}
          onChange={(e) =>
            setOwner({ ...owner, password: e.target.value })
          }
          className="w-full border p-3 rounded mb-6"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
        >
          Sign Up
        </button>

        <p className="text-center mt-5 text-gray-600">
          Already have an account?
        </p>

        <button
          type="button"
          onClick={() => router.push("/login")}
          className="w-full mt-2 border border-blue-600 text-blue-600 py-3 rounded-lg hover:bg-blue-50"
        >
          Login
        </button>
      </form>
    </div>
  );
}