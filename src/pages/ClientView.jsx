import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

export default function ClientView() {
  const { id } = useParams();
  const [client, setClient] = useState(null);
  const nav = useNavigate();

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const data = await api.request(`/clients/${id}`);
        setClient(data);
      } catch (err) {
        alert("Failed to load client");
      }
    };

    fetchClient();
  }, [id]);

  if (!client) {
    return (
      <div className="h-[70vh] flex items-center justify-center text-gray-600 text-lg">
        Loading client details...
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8 space-y-6">
 
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {client.businessName}
          </h1>
          <p className="text-gray-500">Client details overview</p>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" onClick={() => nav("/dashboard")}>
            Back
          </Button>
          <Button variant="primary" disabled={localStorage.getItem("role") === "user"} onClick={() => nav(`/clients/${client._id}/edit`)}>
            Edit
          </Button>
        </div>
      </div>


      <Card className="p-8 space-y-6 shadow-md">
     
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-3">
            General Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <Info label="Business Name" value={client.businessName} />
            <Info label="Client ID" value={client.clientId} />
            <Info label="Email" value={client.email} />
            <Info label="Contact Name" value={client.contactName || "—"} />
            <Info label="Contact Number" value={client.contactNumber || "—"} />
            <Info label="GST Number" value={client.gstin || "—"} />

          </div>
        </div>

    
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-3">
            Billing Address
          </h2>
          <Card className="p-5 bg-gray-50">
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {client.address || "No address available"}
            </p>
          </Card>
        </div>

        <div className="text-right">
          <Button
            variant="danger"
            onClick={() => {
              if (confirm("Are you sure you want to delete this client?")) {
                api.request(`/clients/${client._id}`, { method: "DELETE" })
                  .then(() => {
                    alert("Client deleted");
                    nav("/dashboard");
                  });
              }
            }}
          >
            Delete Client
          </Button>
        </div>
      </Card>
    </div>
  );
}


function Info({ label, value }) {
  return (
    <div>
      <p className="text-gray-500 text-sm">{label}</p>
      <p className="font-medium text-gray-900">{value}</p>
    </div>
  );
}
