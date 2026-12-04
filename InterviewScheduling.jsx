import RequestCard from "../components/RequestCard";
import { useApp } from "../context/AppContext";

export default function InterviewScheduling() {
  const { appointments } = useApp();

  const interviews = appointments.filter(
    (item) => item.type === "Interview"
  );

  return (
    <div className="space-y-5">
      <div className="glass p-6">
        <h1 className="text-xl font-bold">Interview Scheduling</h1>
        <p className="text-sm text-[#9fb6d0]">
          Manage interview requests and schedules
        </p>
      </div>

      {interviews.length === 0 ? (
        <div className="glass p-6 text-center text-[#9fb6d0]">
          No interview requests available.
        </div>
      ) : (
        interviews.map((request) => (
          <RequestCard
            key={request.id}
            request={request}
            showActions={request.status === "pending"}
          />
        ))
      )}
    </div>
  );
}