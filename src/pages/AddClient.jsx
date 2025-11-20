import React, { useState } from "react";
import Header from "../components/Header";
import ClientForm from "../components/ClientForm";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import { FiUserPlus } from "react-icons/fi";

export default function AddClient() {
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const nav = useNavigate();

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.request("/clients", { method: "POST", body: form });
      nav("/dashboard");
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Header />

    
      <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 py-12 px-4">
        <div className="max-w-6xl mx-auto">

        
          <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-2xl border border-gray-200 p-10 animate-fade-in">

       
            <div className="flex items-center gap-3 mb-6">
              <FiUserPlus size={32} className="text-blue-600" />
              <div>
                <h2 className="text-3xl font-bold text-gray-800">
                  Add New Client
                </h2>
                <p className="text-gray-500 text-sm">
                  Fill out the details to create a new client profile.
                </p>
              </div>
            </div>

          
            <form onSubmit={onSave} className="space-y-6">
              <ClientForm form={form} onChange={onChange} />

            
              <div className="flex justify-between pt-4">
                <Button
                  variant="outline"
                  onClick={() => nav("/dashboard")}
                  className="px-5 py-2"
                >
                  ← Back
                </Button>

                <Button
                  type="submit"
                  variant="primary"
                  className="px-6 py-2"
                >
                  {saving ? "Saving..." : "Save Client"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </>
  );
}
