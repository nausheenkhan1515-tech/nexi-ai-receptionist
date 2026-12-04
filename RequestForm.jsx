import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarDays, Send } from "lucide-react";
import { useApp } from "../context/AppContext";
import { companyInfo } from "../data/mockData";

export default function RequestForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    type: "Interview",
    department: "Development",
    date: "",
    time: "",
    message: "",
  });

  const { addAppointment } = useApp();
  const navigate = useNavigate();

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    addAppointment(form);
    navigate("/my-requests");
  };

  return (
    <div className="glass p-6 md:p-8 max-w-3xl">
      <div className="flex items-center gap-4">
        <div className="nexi-card-icon">
          <CalendarDays size={22} />
        </div>

        <div>
          <h1 className="text-xl font-bold">Book Appointment</h1>
          <p className="text-sm text-[#9fb6d0]">
            Book an interview or meeting with NEXI Tech
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <input name="name" onChange={handleChange} className="nexi-input" placeholder="Full Name" required />
        <input type="email" name="email" onChange={handleChange} className="nexi-input" placeholder="Email" required />
        <input name="phone" onChange={handleChange} className="nexi-input" placeholder="Phone Number" required />

        <select name="type" onChange={handleChange} className="nexi-input">
          <option>Interview</option>
          <option>Appointment</option>
          <option>Meeting</option>
        </select>

        <select name="department" onChange={handleChange} className="nexi-input">
          {companyInfo.departments.map((department) => (
            <option key={department}>{department}</option>
          ))}
        </select>

        <input type="date" name="date" onChange={handleChange} className="nexi-input" required />

        <select name="time" onChange={handleChange} className="nexi-input" required>
          <option value="">Select available time</option>
          {companyInfo.appointmentTimings.map((time) => (
            <option key={time}>{time}</option>
          ))}
        </select>

        <textarea
          name="message"
          onChange={handleChange}
          className="nexi-input h-28"
          placeholder="Write your message"
        />

        <button className="nexi-btn flex items-center justify-center gap-2">
          <Send size={18} />
          Submit Request
        </button>
      </form>
    </div>
  );
}