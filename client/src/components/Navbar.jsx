import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';
import { LogOut, Home, User } from 'lucide-react';

export default function Navbar() {
  const { currentUser, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <strong>MERN Starter</strong>
      </Link>

      <div className="nav-links">
        <ThemeToggle />
        <Link to="/"><Home size={20} /></Link>
        
        {currentUser ? (
          <>
            <span>{currentUser.email}</span>
            <button onClick={logout} className="btn-icon" title="Logout" style={{ background: 'transparent', color: 'var(--text-color)', padding: 0 }}>
              <LogOut size={20} />
            </button>
          </>
        ) : (
          <Link to="/login"><User size={20} /></Link>
        )}
      </div>
    </nav>
  );
}
