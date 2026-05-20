"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [leads, setLeads] = useState<any[]>([]);

  const fetchLeads = async () => {
    const res = await fetch("/api/dashboard");
    const data = await res.json();
    setLeads(data);
  };

  useEffect(() => {
    fetchLeads();

    const interval = setInterval(fetchLeads, 2000);

    return () => clearInterval(interval);
  }, []);

  const total = leads.length;

  const pipeline = leads.reduce((acc, lead) => {
    if (lead.budget === "Under $10k") return acc + 5000;
    if (lead.budget === "$10k-$50k") return acc + 30000;
    return acc + 75000;
  }, 0);

  return (
    <div className="p-10">

      <div className="flex gap-4 mb-6">
        <div className="border p-4">
          Total Leads: {total}
        </div>

        <div className="border p-4">
          Pipeline Value: ${pipeline}
        </div>

        <div className="border p-4 text-green-600">
          HubSpot Connected
        </div>
      </div>

      <table className="w-full border">
        <thead>
          <tr className="border">
            <th>Name</th>
            <th>Email</th>
            <th>Company</th>
            <th>Budget</th>
            <th>HubSpot Status</th>
          </tr>
        </thead>

        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id} className="border text-center">
              <td>
                {lead.firstName} {lead.lastName}
              </td>
              <td>{lead.email}</td>
              <td>{lead.company}</td>
              <td>{lead.budget}</td>
              <td>{lead.hubspotStatus}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}