export default function StatCard({ icon, title, value, color }) {
  return (
    <div className="glass p-5">
      <div className={`w-11 h-11 rounded-xl grid place-items-center ${color}`}>
        {icon}
      </div>

      <p className="text-2xl font-extrabold mt-4">{value}</p>
      <p className="text-sm text-[#9fb6d0]">{title}</p>
    </div>
  );
}