import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import ClientForm from "../components/ClientForm";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import Button  from "../components/ui/Button"

export default function EditClient() {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const nav = useNavigate();

  useEffect(() => {
    api
      .request(`/clients/${id}`)
      .then((data) => {
        setForm(data);
      })
      .catch(() => alert("Failed to load"));
  }, [id]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSave = async (e) => {
    e.preventDefault();
    try {
      await api.request(`/clients/${id}`, { method: "PUT", body: form });
      nav(`/clients/${id}`);
    } catch (err) {
      alert(err.message);
    }
  };

  const verifyGst = async () => {
    if (!form.gstin) return alert("GSTIN required");
    try {
      const res = await api.request("/gst/verify", {
        method: "POST",
        body: { gstin: form.gstin },
      });
      // auto-fill fields using response
      setForm((f) => ({
        ...f,
        businessName: res.businessName || f.businessName,
        address: res.address || f.address,
        state: res.state || f.state,
        registrationDate: res.registrationDate
          ? new Date(res.registrationDate)
          : f.registrationDate,
        gstVerifiedData: res.raw,
        lastVerifiedDate: new Date(),
      }));
      alert("GST verified and fields auto-filled");
    } catch (err) {
      alert("GST verify failed: " + err.message);
    }
  };

  if (!form) return <div>Loading...</div>;

  return (
    <>
      <Header />
      <main className="container mx-auto p-6">
        <div className="card p-6">
          <h2 className="text-lg font-semibold mb-4">Edit Client</h2>
          <form onSubmit={onSave}>
            <ClientForm form={form} onChange={onChange} />
            <div className="mt-4 flex justify-between items-center">
              <div>
                <button
                  type="button"
                  onClick={verifyGst}
                  className="mr-2 px-3 py-2 border rounded"
                >
                  Verify GST
                </button>
                <span className="text-sm text-gray-500">
                  Click to verify GSTIN and auto-fill fields
                </span>
              </div>
              <div>
                <Button variant="outline" onClick={() => nav(`/clients/${id}`)}>
                  Back
                </Button>
       

                       <Button variant="primary"    type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded ml-[10px]">
                            Save
                          </Button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}



