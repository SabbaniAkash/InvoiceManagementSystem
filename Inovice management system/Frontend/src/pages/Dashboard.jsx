import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Dashboard() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const [invoices, setInvoices] = useState([]);
  const [filter, setFilter] = useState("All");

  const handleLogout = () => {
    localStorage.removeItem("userId");
    navigate("/login");
  };

  useEffect(() => {
    api.get(`/api/invoices/user/${userId}`).then((res) => {
      setInvoices(res.data);
    });
  }, []);

  const filteredInvoices =
    filter === "All"
      ? invoices
      : invoices.filter((i) => i.status === filter);

  return (
    <div className="card" style={{ margin: 24 }}>
      <div className="header">
        <h2>Invoice Management System</h2>
        <button className="btn-outline" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="header">
        <div>
          <label>Filter by Status</label>
          <select onChange={(e) => setFilter(e.target.value)}>
            <option>All</option>
            <option>Paid</option>
            <option>Pending</option>
            <option>Unpaid</option>
          </select>
        </div>

        <button
          className="btn-primary"
          onClick={() => navigate("/invoice")}
        >
          Add Invoice
        </button>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Invoice Number</th>
              <th>Client Name</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInvoices.map((inv) => (
              <tr key={inv._id}>
                <td>{inv.invoiceNumber}</td>
                <td>{inv.clientName}</td>
                <td>${inv.amount}</td>
                <td>
                  <span
                    className={`badge ${inv.status.toLowerCase()}`}
                  >
                    {inv.status}
                  </span>
                </td>
                <td>
                  <button
                    className="btn-outline"
                    onClick={() => navigate(`/invoice/${inv._id}`)}
                  >
                    Edit
                  </button>{" "}
                  <button
                    className="btn-danger"
                    onClick={() =>
                      api
                        .delete(`/api/invoices/${inv._id}`)
                        .then(() =>
                          setInvoices(
                            invoices.filter((i) => i._id !== inv._id)
                          )
                        )
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;
