import UserCard from "../../components/Cards/UserCard";
import RequestCard from "../../components/Cards/RequestCard";
import StatCard from "../../components/Common/StatCard";
import { useAuth } from "../../context/useAuth";
import { recommendPartners } from "../../services/aiService";
import { swapRequests } from "../../utils/mockData";

function Dashboard() {
  const { user } = useAuth();
  const partners = recommendPartners(user).slice(0, 3);

  return (
    <div className="page">
      <section className="section-heading">
        <p className="eyebrow">Dashboard</p>
        <h1>Hi {user.name.split(" ")[0]}, your next skill exchange is ready.</h1>
      </section>
      <section className="stats-grid">
        <StatCard label="Teach" value={user.skillsTeach.length} note={user.skillsTeach.join(", ")} />
        <StatCard label="Learn" value={user.skillsLearn.length} note={user.skillsLearn.join(", ")} />
        <StatCard label="Rating" value={user.rating} note="Based on completed swap sessions" />
      </section>
      <section className="split-grid">
        <div>
          <div className="section-heading compact-heading">
            <p className="eyebrow">AI recommendations</p>
            <h2>Best partners for your goals</h2>
          </div>
          <div className="stack">
            {partners.map((partner) => <UserCard key={partner.id} user={partner} />)}
          </div>
        </div>
        <div>
          <div className="section-heading compact-heading">
            <p className="eyebrow">Upcoming swaps</p>
            <h2>Requests needing attention</h2>
          </div>
          <div className="stack">
            {swapRequests.slice(0, 2).map((request) => <RequestCard key={request.id} request={request} />)}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
