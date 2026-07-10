/**
 * Navbar Component
 * Barra de navegación principal
 */

import React, { useState } from 'react';
import './Navbar.css';

interface NavItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
  active?: boolean;
}

interface NavDropdownItem {
  label: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  isDanger?: boolean;
}

interface NavbarProps {
  brand?: string;
  brandIcon?: React.ReactNode;
  items?: NavItem[];
  userInfo?: {
    name: string;
    role: string;
    avatar?: string;
  };
  dropdownItems?: NavDropdownItem[];
  onLogout?: () => void;
  themeToggle?: React.ReactNode;
  className?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  brand = 'Hockey Training',
  brandIcon,
  items = [],
  userInfo,
  dropdownItems = [],
  onLogout,
  themeToggle,
  className = '',
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const getAvatarInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <nav className={`navbar ${className}`}>
      <div className="navbar-container">
        {/* Brand / Logo */}
        <a href="/" className="navbar-brand">
          {brandIcon && <div className="navbar-brand-icon">{brandIcon}</div>}
          <span className="navbar-brand-text">{brand}</span>
        </a>

        {/* Toggle Menu Button (Mobile) */}
        <button
          className={`navbar-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Center Navigation */}
        <div className={`navbar-center ${isMenuOpen ? 'active' : ''}`}>
          <ul className="navbar-nav">
            {items.map((item, index) => (
              <li key={index} className="navbar-item">
                <a
                  href={item.href}
                  className={`navbar-link ${item.active ? 'active' : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.icon && <span>{item.icon}</span>}
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Actions */}
        <div className="navbar-end">
          {/* Theme Toggle */}
          {themeToggle && <div>{themeToggle}</div>}

          {/* User Profile / Dropdown */}
          {userInfo && (
            <div className="navbar-user">
              <div className="navbar-avatar">
                {userInfo.avatar || getAvatarInitials(userInfo.name)}
              </div>
              <div className="navbar-user-info">
                <div className="navbar-user-name">{userInfo.name}</div>
                <div className="navbar-user-role">{userInfo.role}</div>
              </div>

              {/* Dropdown Menu */}
              <ul className="navbar-dropdown">
                {dropdownItems.map((item, index) => (
                  <li key={index}>
                    <button
                      className={`navbar-dropdown-item ${item.isDanger ? 'danger' : ''}`}
                      onClick={item.onClick}
                    >
                      {item.icon && <span>{item.icon}</span>}
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}

                {(dropdownItems.length > 0 && onLogout) && (
                  <div className="navbar-dropdown-divider"></div>
                )}

                {onLogout && (
                  <li>
                    <button
                      className="navbar-dropdown-item danger"
                      onClick={onLogout}
                    >
                      <span>🚪</span>
                      <span>Logout</span>
                    </button>
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
