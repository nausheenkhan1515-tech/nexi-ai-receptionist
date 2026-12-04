import RequestCard from "../components/RequestCard";
import { useApp } from "../context/AppContext";

export default function MyRequests() {
  const { currentUser, appointments } = useApp();

  const myRequests = appointments.filter(
    (item) => item.createdBy === currentUser.name
  );

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">My Requests</h1>

      {myRequests.length === 0 ? (
        <div className="glass p-6 text-center text-[#9fb6d0]">
          No requests submitted yet.
        </div>
      ) : (
        myRequests.map((request) => (
          <RequestCard key={request.id} request={request} />
        ))
      )}
    </div>
  );
}