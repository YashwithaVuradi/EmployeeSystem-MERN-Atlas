
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "https://employeesystem-mern-atlas.onrender.com/api/employees";

const emptyForm = {
  name: "",
  email: "",
  department: "",
  salary: "",
};

function App() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch employees");
      }

      const data = await response.json();
      setEmployees(data);
      setError("");
    } catch (err) {
      setError("Cannot connect to backend. Make sure server is running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const employeeData = {
        name: form.name.trim(),
        email: form.email.trim(),
        department: form.department.trim(),
        salary: Number(form.salary),
      };

      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(employeeData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Operation failed");
      }

      setMessage(
        editingId
          ? "Employee updated successfully!"
          : "Employee added successfully!"
      );

      setForm(emptyForm);
      setEditingId(null);
      await fetchEmployees();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (employee) => {
    setForm({
      name: employee.name,
      email: employee.email,
      department: employee.department,
      salary: employee.salary,
    });

    setEditingId(employee._id);
    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setMessage("Employee deleted successfully!");
      setError("");
      await fetchEmployees();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCancel = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
    setMessage("");
  };

  const filteredEmployees = employees.filter((employee) =>
    `${employee.name} ${employee.email} ${employee.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const departments = new Set(
    employees.map((employee) => employee.department)
  );

  const totalSalary = employees.reduce(
    (total, employee) => total + Number(employee.salary || 0),
    0
  );

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">E</div>
          <span>EmployeeHub</span>
        </div>

        <div className="nav-label">MAIN MENU</div>

        <a className="nav-item active" href="#dashboard">
          <span>▦</span> Dashboard
        </a>

        <a className="nav-item" href="#employees">
          <span>♙</span> Employees
        </a>

        <a className="nav-item" href="#employee-form">
          <span>＋</span> Add Employee
        </a>

        <div className="sidebar-footer">
          <div className="avatar">Y</div>
          <div>
            <strong>Admin</strong>
            <small>Administrator</small>
          </div>
        </div>
      </aside>

      <main className="main-content" id="dashboard">
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / Dashboard</p>
            <h1>Employee Dashboard</h1>
            <p className="subtitle">
              Manage your employees and organization.
            </p>
          </div>

          <div className="top-profile">
            <span className="online-dot"></span>
            <span>System Online</span>
          </div>
        </header>

        {error && <div className="alert error">{error}</div>}
        {message && <div className="alert success">{message}</div>}

        <section className="stats">
          <div className="stat-card">
            <div className="stat-icon purple">♙</div>
            <p>Total Employees</p>
            <h2>{employees.length}</h2>
            <small>Registered employees</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">▦</div>
            <p>Departments</p>
            <h2>{departments.size}</h2>
            <small>Active departments</small>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">₹</div>
            <p>Total Salary</p>
            <h2>
              ₹{totalSalary.toLocaleString("en-IN")}
            </h2>
            <small>Combined monthly salary</small>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel form-panel" id="employee-form">
            <div className="panel-heading">
              <div>
                <h2>{editingId ? "Edit Employee" : "Add Employee"}</h2>
                <p>Enter employee details below</p>
              </div>
              <span className="heading-icon">＋</span>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter employee name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="employee@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />

              <label>Department</label>
              <input
                type="text"
                name="department"
                placeholder="e.g. IT, HR, Finance"
                value={form.department}
                onChange={handleChange}
                required
              />

              <label>Monthly Salary (₹)</label>
              <input
                type="number"
                name="salary"
                placeholder="Enter salary"
                min="0"
                value={form.salary}
                onChange={handleChange}
                required
              />

              <div className="form-buttons">
                <button className="primary-btn" type="submit">
                  {editingId ? "Update Employee" : "Add Employee"}
                </button>

                {editingId && (
                  <button
                    className="cancel-btn"
                    type="button"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="panel employee-panel" id="employees">
            <div className="panel-heading">
              <div>
                <h2>Employee Directory</h2>
                <p>View and manage all employees</p>
              </div>
              <span className="count-badge">
                {employees.length} Employees
              </span>
            </div>

            <div className="search-box">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search employees..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {loading ? (
              <p className="empty-state">Loading employees...</p>
            ) : filteredEmployees.length === 0 ? (
              <p className="empty-state">
                No employees found. Add an employee to get started.
              </p>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>EMPLOYEE</th>
                      <th>DEPARTMENT</th>
                      <th>SALARY</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredEmployees.map((employee) => (
                      <tr key={employee._id}>
                        <td>
                          <div className="employee-info">
                            <div className="employee-avatar">
                              {employee.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <strong>{employee.name}</strong>
                              <small>{employee.email}</small>
                            </div>
                          </div>
                        </td>

                        <td>
                          <span className="department-tag">
                            {employee.department}
                          </span>
                        </td>

                        <td>
                          ₹{Number(employee.salary).toLocaleString("en-IN")}
                        </td>

                        <td>
                          <div className="action-buttons">
                            <button
                              className="edit-btn"
                              onClick={() => handleEdit(employee)}
                              title="Edit employee"
                            >
                              ✎
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() => handleDelete(employee._id)}
                              title="Delete employee"
                            >
                              ×
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="table-footer">
              Showing {filteredEmployees.length} of {employees.length} employees
            </div>
          </div>
        </section>

        <footer className="footer">
          EmployeeHub © 2026 | Employee Management System
          <span>Powered by React & MongoDB Atlas</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
