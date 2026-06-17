import { useMemo, useState } from "react";
import UserCard from "../../components/Cards/UserCard";
import { demoUsers, skillCategories } from "../../utils/mockData";

function Search() {
  const [query, setQuery] = useState("");
  const [notice, setNotice] = useState("");
  const results = useMemo(() => {
    const needle = query.toLowerCase();
    return demoUsers.filter((user) =>
      [user.name, user.location, ...user.skillsTeach, ...user.skillsLearn].join(" ").toLowerCase().includes(needle),
    );
  }, [query]);

  function requestSwap(user) {
    setNotice(`Swap request prepared for ${user.name}. Connect the backend to persist it.`);
  }

  return (
    <div className="page">
      <section className="section-heading">
        <p className="eyebrow">Search skills</p>
        <h1>Find people by skill, city, or learning goal.</h1>
      </section>
      <div className="search-panel">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search React.js, guitar, Spanish..." />
        <div className="chips">
          {skillCategories.map((skill) => (
            <button className="chip chip-button" type="button" key={skill} onClick={() => setQuery(skill)}>{skill}</button>
          ))}
        </div>
      </div>
      {notice ? <div className="answer-box">{notice}</div> : null}
      <section className="card-grid">
        {results.map((user) => <UserCard key={user.id} user={user} onRequest={requestSwap} />)}
      </section>
    </div>
  );
}

export default Search;
