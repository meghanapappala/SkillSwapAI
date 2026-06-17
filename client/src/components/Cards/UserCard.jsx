function UserCard({ user, onRequest }) {
  return (
    <article className="card user-card">
      <div className="card-header">
        <div className="avatar">{user.avatar}</div>
        <div>
          <h3>{user.name}</h3>
          <p>{user.location} · {user.rating} rating</p>
        </div>
        {user.matchScore ? <span className="score">{user.matchScore}%</span> : null}
      </div>
      <p>{user.bio}</p>
      <div className="skill-group">
        <span>Teaches</span>
        <div className="chips">
          {user.skillsTeach.map((skill) => (
            <span className="chip" key={skill}>{skill}</span>
          ))}
        </div>
      </div>
      <div className="skill-group">
        <span>Wants</span>
        <div className="chips">
          {user.skillsLearn.map((skill) => (
            <span className="chip muted" key={skill}>{skill}</span>
          ))}
        </div>
      </div>
      <button className="primary-button full-button" type="button" onClick={() => onRequest?.(user)}>
        Send swap request
      </button>
    </article>
  );
}

export default UserCard;
