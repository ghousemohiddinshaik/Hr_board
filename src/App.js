import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [candidates, setCandidates] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone_number: "",
    current_status: "Applied",
    resume_link: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/candidates");
      setCandidates(res.data);
    } catch (err) {
      console.error("Error fetching candidates", err);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!/^[A-Za-z\s]+$/.test(form.name)) {
      newErrors.name = "Name should contain only letters and spaces.";
    }
    if (!form.name.trim()) {
      newErrors.name = "Name is required.";
    }

    if (!form.email.includes("@")) {
      newErrors.email = "Email must include '@'.";
    }
    if (
      form.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      newErrors.email = "Invalid email format.";
    }
    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    }

    if (!/^\d{10}$/.test(form.phone_number)) {
      newErrors.phone_number = "Phone number must be exactly 10 digits.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAdd = async () => {
    if (!validateForm()) return;

    try {
      await axios.post("http://localhost:5000/api/candidates", form);
      setForm({
        name: "",
        email: "",
        phone_number: "",
        current_status: "Applied",
        resume_link: "",
      });
      setErrors({});
      fetchCandidates();
    } catch (err) {
      console.error("Error adding candidate", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/candidates/${id}`);
      fetchCandidates();
    } catch (err) {
      console.error("Error deleting candidate", err);
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Candidate Management System</h1>
      <div className="d-flex">
        {/* Candidate List */}
        <div
          style={{
            width: "70%",
            padding: "15px",
            borderRight: "1px solid #ccc",
            overflowX: "auto",
          }}
        >
          <h2 className="mb-3 text-center">Candidate List</h2>
          <table className="table table-striped" style={{ width: "100%" }}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Resume</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {candidates.length > 0 ? (
                candidates.map((c) => (
                  <tr key={c.id}>
                    <td>{c.name}</td>
                    <td>{c.email}</td>
                    <td>{c.phone_number}</td>
                    <td>{c.current_status}</td>
                    <td>
                      <a href={c.resume_link} target="_blank" rel="noreferrer">
                        View
                      </a>
                    </td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(c.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center">
                    No candidates found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {/* Add Candidate Form */}
        <div
          style={{
            width: "30%",
            padding: "15px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <h2 className="mb-3 text-center">Add Candidate</h2>
          <form style={{ width: "100%", maxWidth: "400px", margin: "0 auto" }}>
            <div className="mb-3">
              <label htmlFor="nameInput" className="form-label">
                Name
              </label>
              <input
                id="nameInput"
                type="text"
                className={`form-control ${
                  errors.name ? "is-invalid" : ""
                }`}
                placeholder="Enter name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />
              {errors.name && (
                <div className="invalid-feedback">{errors.name}</div>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="emailInput" className="form-label">
                Email
              </label>
              <input
                id="emailInput"
                type="email"
                className={`form-control ${
                  errors.email ? "is-invalid" : ""
                }`}
                placeholder="Enter email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
              />
              {errors.email && (
                <div className="invalid-feedback">{errors.email}</div>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="phoneInput" className="form-label">
                Phone
              </label>
              <input
                id="phoneInput"
                type="text"
                maxLength={10}
                className={`form-control ${
                  errors.phone_number ? "is-invalid" : ""
                }`}
                placeholder="Enter 10-digit phone"
                value={form.phone_number}
                onChange={(e) => {
                  const val = e.target.value;
                  if (/^\d*$/.test(val)) {
                    setForm({ ...form, phone_number: val });
                  }
                }}
              />
              {errors.phone_number && (
                <div className="invalid-feedback">{errors.phone_number}</div>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="statusSelect" className="form-label">
                Status
              </label>
              <select
                id="statusSelect"
                className="form-select"
                value={form.current_status}
                onChange={(e) =>
                  setForm({ ...form, current_status: e.target.value })
                }
              >
                <option value="Applied">Applied</option>
                <option value="Interviewing">Interviewing</option>
                <option value="Offered">Offered</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="mb-4">
              <label htmlFor="resumeInput" className="form-label">
                Resume Link
              </label>
              <input
                id="resumeInput"
                type="url"
                className="form-control"
                placeholder="Enter resume URL"
                value={form.resume_link}
                onChange={(e) =>
                  setForm({ ...form, resume_link: e.target.value })
                }
              />
            </div>

            <div className="text-center">
              <button
                type="button"
                className="btn btn-primary px-5"
                onClick={handleAdd}
              >
                Add Candidate
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
