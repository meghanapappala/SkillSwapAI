import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div>
        <strong>SkillSwap AI</strong>
        <p>Peer-to-peer learning powered by smart matching, roadmaps, and real practice.</p>
      </div>
      <div className="footer-links">
        <Link to="/search">Find mentors</Link>
        <Link to="/assistant">Plan learning</Link>
        <Link to="/settings">Settings</Link>
      </div>
    </footer>
  );
}

export default Footer;
