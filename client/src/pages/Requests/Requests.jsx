import { useState } from "react";
import RequestCard from "../../components/Cards/RequestCard";
import { swapRequests } from "../../utils/mockData";

function Requests() {
  const [requests, setRequests] = useState(swapRequests);

  function updateStatus(id, status) {
    setRequests((current) => current.map((request) => (request.id === id ? { ...request, status } : request)));
  }

  return (
    <div className="page">
      <section className="section-heading">
        <p className="eyebrow">Swap requests</p>
        <h1>Accept, reject, and schedule peer learning sessions.</h1>
      </section>
      <div className="stack">
        {requests.map((request) => (
          <RequestCard key={request.id} request={request} onStatus={updateStatus} />
        ))}
      </div>
    </div>
  );
}

export default Requests;
