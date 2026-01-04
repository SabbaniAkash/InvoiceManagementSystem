import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import InvoiceForm from "./pages/InvoiceForm";

function App() {
  const userId = localStorage.getItem("userId");

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/dashboard"
          element={userId ? <Dashboard /> : <Navigate to="/login" />}
        />
        <Route
          path="/invoice"
          element={userId ? <InvoiceForm /> : <Navigate to="/login" />}
        />
        <Route
          path="/invoice/:id"
          element={userId ? <InvoiceForm /> : <Navigate to="/login" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
