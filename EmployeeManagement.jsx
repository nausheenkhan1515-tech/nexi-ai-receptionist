import { useState } from "react";
import { UserPlus, Users } from "lucide-react";
import { useApp } from "../context/AppContext";
import { companyInfo } from "../data/mockData";

export default function EmployeeManagement() {
  const { employees, addEmployee } = useApp();
  const [form, setForm] = useState({
    name: "",
    role: "",
    department: "Development",
    email: "",
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    addEmployee(form);
    setForm({ name: "", role: "", department: "Development", email: "" });
  };

  return (
    <div className="space-y-6">
      <div className="glass p-6">
        <div className="flex items-center gap-4">
          <div className="nexi-card-icon"><Users size={22} /></div>
          <div>
            <h1 className="text-xl font-bold">Employee Management</h1>
            <p className="text-sm text-[#9fb6d0]">
              Add and manage NEXI Tech employees
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="glass p-6 space-y-4">
        <input
          className="nexi-input"
          placeholder="Employee Name"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
          required
        />

        <input
          className="nexi-input"
          placeholder="Employee Role"
          value={form.role}
          onChange={(event) => setForm({ ...form, role: event.target.value })}
          required
        />

        <select
          className="nexi-input"
          value={form.department}
          onChange={(event) => setForm({ ...form, department: event.target.value })}
        >
          {companyInfo.departments.map((department) => (
            <option key={department}>{department}</option>
          ))}
        </select>

        <input
          type="email"
          className="nexi-input"
          placeholder="Employee Email"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
          required
        />

        <button className="nexi-btn flex items-center justify-center gap-2">
          <UserPlus size={18} />
          Add Employee
        </button>
      </form>

      <div className="glass p-6">
        <h2 className="font-bold">Employee Overview</h2>

        <div className="space-y-3 mt-4">
          {employees.map((employee) => (
            <div key={employee.id} className="glass p-4 flex justify-between">
              <div>
                <p className="font-semibold">{employee.name}</p>
                <p className="text-xs text-[#9fb6d0]">
                  {employee.role} | {employee.department}
                </p>
              </div>

              <span className="nexi-status status-approved">
                {employee.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}