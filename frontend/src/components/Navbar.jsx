import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="navbar">
      <Link className="brand" to="/">
        <span className="brand-mark">T</span>
        TaskFlow
      </Link>
      <div className="navbar-user">
        <span className="welcome-name">{user?.name}</span>
        <button className="button button-outline button-small" onClick={logout}>
          Log out
        </button>
      </div>
    </header>
  );
}
