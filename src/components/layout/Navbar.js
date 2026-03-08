import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Home", end: true },
  { to: "/jobs", label: "Jobs" },
  { to: "/saved", label: "Saved Jobs" },
  { to: "/applications", label: "Applications" },
  { to: "/profile", label: "Profile" }
];

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-content">
        <NavLink to="/" className="brand">
          <span className="brand-mark">HS</span>
          <span className="brand-text">HireSmart</span>
        </NavLink>
        <nav className="nav-links" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
