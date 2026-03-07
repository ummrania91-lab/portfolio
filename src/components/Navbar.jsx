import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

/*
  Safe import: If organizations file does not exist,
  app will still run using empty array.
*/
let organizations = [];

try {
  organizations = require("../data/organizations").default || [];
} catch {
  organizations = [];
}

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOrgDropdownOpen, setIsOrgDropdownOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const toggleOrgDropdown = () =>
    setIsOrgDropdownOpen(!isOrgDropdownOpen);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsOrgDropdownOpen(false);
  };

  const activeOrgs = Array.isArray(organizations)
    ? organizations.filter((org) => org?.isActive)
    : [];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="logo-icon">🤝</span>
          Charity Hub
        </Link>

        {/* Hamburger Menu */}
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

          {/* Dropdown */}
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

            {isOrgDropdownOpen && activeOrgs.length > 0 && (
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

          <li className="nav-item">
            <Link
              to="/donate"
              className="nav-link donate-btn"
              onClick={closeMenu}
            >
              💝 Donate Now
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;