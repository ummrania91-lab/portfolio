import React, { useState } from "react";
import { Link } from "react-router-dom";
import organizations from "../data/organizations";
import "./Navbar.css";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOrgDropdownOpen, setIsOrgDropdownOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleOrgDropdown = () => {
    setIsOrgDropdownOpen(!isOrgDropdownOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsOrgDropdownOpen(false);
  };

  const activeOrgs = Object.values(organizations).filter((org) => org.isActive);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-icon">🤝</span>
          Charity Hub
        </Link>

        {/* Hamburger Menu Icon */}
        <div
          className={`hamburger ${isMenuOpen ? "active" : ""}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Navigation Menu */}
        <ul className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
          <li className="nav-item">
            <Link to="/" className="nav-link" onClick={closeMenu}>
              Home
            </Link>
          </li>

          {/* Organizations Dropdown */}
          <li className="nav-item dropdown">
            <button
              className="nav-link dropdown-toggle"
              onClick={toggleOrgDropdown}
            >
              Organizations
              <span className={`arrow ${isOrgDropdownOpen ? "open" : ""}`}>
                ▼
              </span>
            </button>

            {isOrgDropdownOpen && (
              <ul className="dropdown-menu">
                {activeOrgs.map((org) => (
                  <li key={org.id} className="dropdown-item">
                    <Link
                      to={`/organization/${org.id}`}
                      className="dropdown-link"
                      onClick={closeMenu}
                    >
                      {org.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>

          <li className="nav-item">
            <Link to="/about" className="nav-link" onClick={closeMenu}>
              About
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/donate" className="nav-link" onClick={closeMenu}>
              Donate
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/contact" className="nav-link" onClick={closeMenu}>
              Contact
            </Link>
          </li>

          {/* Donate Button */}
          <li className="nav-item">
            <Link to="/donate" className="nav-link donate-btn" onClick={closeMenu}>
              💝 Donate Now
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;