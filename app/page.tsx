"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    budget: "",
  });

  const submit = async (e: any) => {
    e.preventDefault();

    await fetch("/api/leads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    alert("Lead Submitted");

    setForm({
      firstName: "",
      lastName: "",
      email: "",
      company: "",
      budget: "",
    });
  };

  return (
    <div className="p-10 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Lead Distribution Portal
      </h1>

      <form onSubmit={submit} className="space-y-4">

        <input
          className="border p-2 w-full"
          placeholder="First Name"
          value={form.firstName}
          onChange={(e) =>
            setForm({ ...form, firstName: e.target.value })
          }
        />

        <input
          className="border p-2 w-full"
          placeholder="Last Name"
          value={form.lastName}
          onChange={(e) =>
            setForm({ ...form, lastName: e.target.value })
          }
        />

        <input
          className="border p-2 w-full"
          placeholder="Corporate Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          className="border p-2 w-full"
          placeholder="Company"
          value={form.company}
          onChange={(e) =>
            setForm({ ...form, company: e.target.value })
          }
        />

        <select
          className="border p-2 w-full"
          value={form.budget}
          onChange={(e) =>
            setForm({ ...form, budget: e.target.value })
          }
        >
          <option value="">Select Budget</option>
          <option>Under $10k</option>
          <option>$10k-$50k</option>
          <option>Greater than $50k</option>
        </select>

        <button
          className="bg-black text-white px-4 py-2"
          type="submit"
        >
          Submit
        </button>
      </form>
    </div>
  );
}