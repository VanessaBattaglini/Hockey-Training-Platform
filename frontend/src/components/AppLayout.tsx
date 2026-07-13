/**
 * AppLayout Component
 * Layout principal con Navbar y Sidebar
 */

import React, { useState } from 'react';
import { Navbar } from './Navbar';
import '../styles/AppLayout.css';

interface NavItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

interface AppLayoutProps {
  children: React.ReactNode;
  userName?: string;
  userRole?: string;
  userAvatar?: string;
  navItems?: NavItem[];
  onLogout?: () => void;
  themeToggle?: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({
  children,
  userName = 'Usuario',
  userRole = 'Miembro',
  userAvatar,
  navItems = [],
  onLogout,
  themeToggle,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const dropdownItems = [
    { label: 'Mi Perfil', icon: '👤' },
    { label: 'Configuración', icon: '⚙️' },
  ];

  return (
    <div className="app-layout">
      {/* Navbar */}
      <Navbar
        brand="Hockey Training"
        brandIcon="🏒"
        items={navItems}
        userInfo={{
          name: userName,
          role: userRole,
          avatar: userAvatar,
        }}
        dropdownItems={dropdownItems}
        onLogout={onLogout}
        themeToggle={themeToggle}
      />

      <div className="app-container">
        {/* Sidebar */}
        <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
          <nav className="sidebar-nav">
            <ul className="sidebar-menu">
              {navItems.map((item, index) => (
                <li key={index} className="sidebar-item">
                  <a href={item.href} className="sidebar-link">
                    {item.icon && <span className="sidebar-icon">{item.icon}</span>}
                    <span className="sidebar-label">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          {children}
        </main>
      </div>

      {/* Sidebar Toggle Button (Mobile) */}
      <button
        className="sidebar-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle sidebar"
      >
        ☰
      </button>
    </div>
  );
};

export default AppLayout;
