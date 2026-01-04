import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function InvoiceForm() {
  const { id } = useParams(); // invoice id
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const [form, setForm] = useState({
    invoiceNumber: "",
    clientName: "",
    date: "",
    amount: "",
    status: "Unpaid"
  });

  // 🔹 FETCH INVOICE WHEN EDITING
  useEffect(() => {
    if (id) {
      api.get(`/api/invoices/${id}`).then((res) => {
        setForm({
          invoiceNumber: res.data.invoiceNumber,
          clientName: res.data.clientName,
          date: res.data.date.substring(0, 10),
          amount: res.data.amount,
          status: res.data.status
        });
      });
    }
  }, [id]);

  const handleSubmit = async () => {
    if (id) {
      // UPDATE
      await api.put(`/api/invoices/${id}`, form);
    } else {
      // CREATE
      await api.post("/api/invoices", { ...form, userId });
    }
    navigate("/dashboard");
  };

  return (
    <div className="auth-container">
      <div className="card auth-card">
        <h2 className="auth-title">
          {id ? "Edit Invoice" : "Add Invoice"}
        </h2>

        <label>Invoice Number</label>
        <input
          value={form.invoiceNumber}
          onChange={(e) =>
            setForm({ ...form, invoiceNumber: e.target.value })
          }
        />

        <label>Client Name</label>
        <input
          value={form.clientName}
          onChange={(e) =>
            setForm({ ...form, clientName: e.target.value })
          }
        />

        <label>Date</label>
        <input
          type="date"
          value={form.date}
          onChange={(e) =>
            setForm({ ...form, date: e.target.value })
          }
        />

        <label>Amount</label>
        <input
          value={form.amount}
          onChange={(e) =>
            setForm({ ...form, amount: e.target.value })
          }
        />

        <label>Status</label>
        <select
          value={form.status}
          onChange={(e) =>
            setForm({ ...form, status: e.target.value })
          }
        >
          <option>Paid</option>
          <option>Pending</option>
          <option>Unpaid</option>
        </select>

        <button className="btn-primary" onClick={handleSubmit}>
          Save
        </button>

        <button
          className="btn-outline"
          style={{ marginTop: 8 }}
          onClick={() => navigate("/dashboard")}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default InvoiceForm;
