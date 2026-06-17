import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import "./Navbar.css";

const links = [
  { to: "/", label: "Home" },
  { to: "/search", label: "Search" },
  { to: "/assistant", label: "AI Assistant" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/requests", label: "Requests" },
  { to: "/chat", label: "Chat" },
];

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <Link className="brand" to="/">
        <span className="brand-mark">SS</span>
        <span>SkillSwap AI</span>
      </Link>

      <nav className="nav-links" aria-label="Primary navigation">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to}>
            {link.label}
          </NavLink>
        ))}
      </nav>

      <div className="nav-actions">
        {user ? (
          <>
            <Link className="avatar-link" to="/profile" title="Open profile">
              {user.avatar}
            </Link>
            <button className="ghost-button small-button" type="button" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="ghost-button small-button" to="/login">
              Login
            </Link>
            <Link className="primary-button small-button" to="/register">
              Join
            </Link>
          </>
        )}
      </div>
    </header>
  );
}

export default Navbar;
