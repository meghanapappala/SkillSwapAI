import { Link } from "react-router-dom";
import UserCard from "../../components/Cards/UserCard";
import StatCard from "../../components/Common/StatCard";
import { demoUsers } from "../../utils/mockData";

function Home() {
  return (
    <div className="page">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Learn by teaching</p>
          <h1>Exchange skills with people who want to learn what you already know.</h1>
          <p>
            SkillSwap AI matches peers, schedules learning swaps, creates roadmaps, and helps
            beginners ask better questions without turning learning into another paid course.
          </p>
          <div className="button-row">
            <Link className="primary-button" to="/register">Start swapping</Link>
            <Link className="ghost-button" to="/search">Explore skills</Link>
          </div>
        </div>
        <div className="hero-board" aria-label="Skill swap example">
          <div className="swap-node">
            <strong>Meghana</strong>
            <span>Teaches React.js</span>
          </div>
          <div className="swap-line">Skill exchange</div>
          <div className="swap-node accent">
            <strong>Rahul</strong>
            <span>Teaches Photography</span>
          </div>
        </div>
      </section>

      <section className="stats-grid">
        <StatCard label="Peer mentors" value="1,240" note="Across tech, arts, language, and life skills" />
        <StatCard label="AI matches" value="94%" note="Based on teach and learn overlap" />
        <StatCard label="Swap sessions" value="3,800" note="Booked with chat, calendar, and feedback" />
      </section>

      <section className="section-stack">
        <div className="section-heading">
          <p className="eyebrow">Recommended partners</p>
          <h2>Start with people who complete your learning loop.</h2>
        </div>
        <div className="card-grid">
          {demoUsers.slice(1, 4).map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
