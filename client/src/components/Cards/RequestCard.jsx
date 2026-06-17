function RequestCard({ request, onStatus }) {
  return (
    <article className="card request-card">
      <div>
        <p className="eyebrow">{request.date}</p>
        <h3>{request.skill}</h3>
        <p>{request.sender} to {request.receiver}</p>
      </div>
      <span className={`status status-${request.status.toLowerCase()}`}>{request.status}</span>
      {request.status === "Pending" ? (
        <div className="button-row">
          <button className="primary-button small-button" type="button" onClick={() => onStatus(request.id, "Accepted")}>
            Accept
          </button>
          <button className="ghost-button small-button" type="button" onClick={() => onStatus(request.id, "Rejected")}>
            Reject
          </button>
        </div>
      ) : null}
    </article>
  );
}

export default RequestCard;
