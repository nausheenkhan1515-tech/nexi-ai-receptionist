import { employees } from "../data/mockData";

export default function Employees() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold">Employee Directory</h1>
      <div className="glass mt-6 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-nexi-surface text-slate-400">
            <tr>
              <th className="text-left p-4">Name</th>
              <th className="text-left p-4">Role</th>
              <th className="text-left p-4">Email</th>
              <th className="text-left p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id} className="border-t border-nexi-border">
                <td className="p-4 font-semibold">{employee.name}</td>
                <td className="p-4 text-slate-400">{employee.role}</td>
                <td className="p-4 text-slate-400">{employee.email}</td>
                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      employee.status === "Active"
                        ? "bg-nexi-mint/15 text-nexi-mint"
                        : "bg-amber-500/15 text-amber-400"
                    }`}
                  >
                    {employee.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}