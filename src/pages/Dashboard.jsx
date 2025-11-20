import React, { useEffect, useState } from "react";
import api from "../services/api";
import Header from "../components/Header";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import toast from "react-hot-toast";
import Badge from "../components/ui/Badge";
import { useNavigate } from "react-router-dom";
import GSTResultCard from "../components/GSTResultCard";
import GstSearchBar from "../components/GstSearchBar";

export default function Dashboard() {
  const [clients, setClients] = useState([]);
  const [view, setView] = useState("table");
  const [gstResult, setGstResult] = useState(null);
  const [showDetails, setShowDetails] = useState(false);


  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const nav = useNavigate();

  const fetchClients = async () => {
    const res = await api.request("/clients");
    setClients(res);
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const onDelete = async (id) => {
    if (!confirm("Delete this client?")) return;

    try {
      await api.request(`/clients/${id}`, { method: "DELETE" });

      setClients((prev) => prev.filter((x) => x._id !== id));

      toast.success("Client deleted successfully 🗑️");
    } catch (error) {
      console.error("Delete Error:", error);
      toast.error("Failed to delete client ❌");
    }
  };


  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;
  const paginatedClients = clients.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(clients.length / itemsPerPage);

  const changePage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo(0, 0); 
  };

  return (
    <>
      <Header />

      <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 py-10 px-4">
        <div className="max-w-7xl mx-auto space-y-10">
       
          <section className="bg-white/80 backdrop-blur-xl rounded-xl shadow-lg p-6 border border-gray-200">
            <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              GST Search
            </h2>
            <GstSearchBar
              onResult={(d) => {
                setGstResult(d);
                setShowDetails(true);
              }}
            />
          </section>

      
          <GSTResultCard
            data={gstResult}
            open={showDetails}
            onClose={() => setShowDetails(false)}
          />


          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
            <div>
              <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">
                Clients
              </h1>
              <p className="text-gray-600 mt-1">
                Easily manage all your GST clients in one place.
              </p>
            </div>

            <div className="flex gap-3 mt-4 md:mt-0">
              <Button
                variant={view === "table" ? "primary" : "outline"}
                onClick={() => setView("table")}
              >
                Table View
              </Button>
              <Button
                variant={view === "card" ? "primary" : "outline"}
                onClick={() => setView("card")}
              >
                Card View
              </Button>
              {localStorage.getItem("role") === "admin" && (
                <Button variant="primary" onClick={() => nav("/clients/new")}>
                  + Add Client
                </Button>
              )}
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-xl rounded-xl shadow-xl border border-gray-200 p-6 h-[500px] overflow-y-auto no-scrollbar">
            {view === "table" ? (
              <TableView
                clients={paginatedClients}
                nav={nav}
                onDelete={onDelete}
              />
            ) : (
              <CardView
                clients={paginatedClients}
                nav={nav}
                onDelete={onDelete}
              />
            )}

    
            <Pagination
              totalPages={totalPages}
              currentPage={currentPage}
              changePage={changePage}
            />
           
          </div>
        </div>
      </main>
    </>
  );
}


function Pagination({ totalPages, currentPage, changePage }) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-end mt-8 gap-2">
      <button
        onClick={() => changePage(currentPage - 1)}
        className="px-3 py-1 border rounded-md bg-gray-100 hover:bg-gray-200"
      >
        Prev
      </button>

      {[...Array(totalPages)].map((_, i) => (
        <button
          key={i}
          className={`px-4 py-1 rounded-md ${
            currentPage === i + 1
              ? "bg-blue-600 text-white"
              : "bg-gray-100 hover:bg-gray-200"
          }`}
          onClick={() => changePage(i + 1)}
        >
          {i + 1}
        </button>
      ))}

      <button
        onClick={() => changePage(currentPage + 1)}
        className="px-3 py-1 border rounded-md bg-gray-100 hover:bg-gray-200"
      >
        Next
      </button>
    </div>
  );
}



function TableView({ clients, nav, onDelete }) {
  return (
    <div className="overflow-x-auto rounded-lg">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-blue-600 text-white text-left rounded-lg">
            <th className="p-4">Business Name</th>
            <th className="p-4">Contact</th>
            <th className="p-4">Email</th>
            <th className="p-4">Client ID</th>
            <th className="p-4 text-right">Actions</th>
          </tr>
        </thead>

        <tbody className="text-gray-700">
          {clients.map((c) => (
            <tr
              key={c._id}
              className="border-b hover:bg-blue-50/70 transition cursor-pointer"
            >
              <td className="p-4 font-semibold">{c.businessName}</td>
              <td className="p-4">{c.contactName || "—"}</td>
              <td className="p-4">{c.email}</td>
              <td className="p-4">
                <Badge color="blue">{c.clientId}</Badge>
              </td>

              <td className="p-4 text-right space-x-3">
                <Button
                  variant="ghost"
                  onClick={() => nav(`/clients/${c._id}`)}
                >
                  View
                </Button>
                <Button
                  variant="ghost"
                  disabled={localStorage.getItem("role") === "user"}
                  onClick={() => nav(`/clients/${c._id}/edit`)}
                >
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  className="text-red-600"
                  disabled={localStorage.getItem("role") === "user"}
                  onClick={() => onDelete(c._id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


function CardView({ clients, nav, onDelete }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {clients.map((c) => (
        <div
          key={c._id}
          className="bg-white rounded-xl border border-gray-200 shadow-lg hover:shadow-2xl transition p-6"
        >
          <h3 className="text-xl font-bold text-gray-900">{c.businessName}</h3>
          <p className="text-gray-600">{c.contactName}</p>

          <div className="mt-4 text-sm space-y-1">
            <p>
              <strong>Email:</strong> {c.email}
            </p>
            <p>
              <strong>Client ID:</strong> {c.clientId}
            </p>
          </div>

          <div className="mt-5 flex justify-between">
            <Button variant="ghost" onClick={() => nav(`/clients/${c._id}`)}>
              View
            </Button>
            <Button
              variant="ghost"
              disabled={localStorage.getItem("role") === "user"}
              onClick={() => nav(`/clients/${c._id}/edit`)}
            >
              Edit
            </Button>
            <Button
              variant="ghost"
              className="text-red-600"
              disabled={localStorage.getItem("role") === "user"}
              onClick={() => onDelete(c._id)}
            >
              Delete
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
