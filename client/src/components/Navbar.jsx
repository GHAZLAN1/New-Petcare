import { NavLink, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/authSlice";


export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((s) => s.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <img src="/images/Logo.png" alt="PetCare" />
      </Link>
      <nav className="nav-links">
        <NavLink to="/lost-found">Lost and Found</NavLink>
        <NavLink to="/find-clinics">Find Clinics</NavLink>
        <NavLink to="/petcare-guide">Pet-Care Guide</NavLink>
        <NavLink to="/about-us">About Us</NavLink>
        {user?.role === 'user' && <NavLink to="/dashboard">Dashboard</NavLink>}
        {user?.role === 'admin' && <NavLink to="/admin">Admin Dashboard</NavLink>}
        {user?.role === 'user' && <NavLink to="/my-reports">My Reports</NavLink>}
      </nav>
      <div className="nav-auth">
        {user ? (
          <>
            <span className="nav-user">Hello, {user.firstName || user.fullName?.split(" ")[0]}</span>
            <button className="btn btn-outline btn-sm" onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-login">Log in</Link>
            <Link to="/register" className="btn btn-outline btn-sm">Sign up</Link>
          </>
        )}
      </div>
    </header>
  );
}
