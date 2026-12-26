
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";

import {
  Sun,
  ShieldCheck,
  MapPin,
  Menu,
  X,
  CalendarDays,
  ClipboardList,
  Home,
  UserRound,
} from "lucide-react";

import "../styles/navigation.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const getNavClass = ({ isActive }) =>
    `nav-link ${isActive ? "active" : ""}`;

  return (
    <header className="site-header">
      <div className="header-inner container">
        {/* Brand */}
        <Link
          to="/"
          className="brand"
          aria-label="Sunrise Repairs home"
          onClick={closeMenu}
        >
          <span className="brand-icon">
            <Sun size={25} strokeWidth={2.4} />
          </span>

          <span className="brand-copy">
            <span className="brand-name">
              sunrise<span>repairs</span>
            </span>

            <span className="brand-caption">
              HOME SERVICE, MADE SIMPLE
            </span>
          </span>
        </Link>

        {/* Navigation */}
        <nav
          id="main-navigation"
          className={`main-navigation ${
            menuOpen ? "navigation-open" : ""
          }`}
          aria-label="Main navigation"
        >
          <NavLink
            to="/"
            end
            className={getNavClass}
            onClick={closeMenu}
          >
            <Home size={16} />
            Home
          </NavLink>

          <NavLink
            to="/booking"
            className={getNavClass}
            onClick={closeMenu}
          >
            <CalendarDays size={16} />
            Book a Service
          </NavLink>

          <NavLink
            to="/my-bookings"
            className={getNavClass}
            onClick={closeMenu}
          >
            <ClipboardList size={16} />
            My Bookings
          </NavLink>

          <NavLink
            to="/profile"
            className={getNavClass}
            onClick={closeMenu}
          >
            <UserRound size={16} />
            My Profile
          </NavLink>
        </nav>

        {/* Header information */}
        <div className="header-right">
          <div className="header-trust">
            <ShieldCheck size={17} />
            <span>Reliable home service</span>
          </div>

          <div className="header-location">
            <MapPin size={15} />
            <span>Pune, Maharashtra</span>
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() =>
            setMenuOpen((previous) => !previous)
          }
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? (
            <X size={23} />
          ) : (
            <Menu size={23} />
          )}
        </button>
      </div>
    </header>
  );
}
