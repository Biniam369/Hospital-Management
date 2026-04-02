import React, { useState } from 'react';
import ProfileHeader from './ProfileHeader';
import './DashboardLayout.css';

const DashboardLayout = ({ title, tabs = [], activeTab, onTabChange, children }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="dashboard-layout">
      {/* Navigation Bar */}
      <nav className="dashboard-nav">
        {/* Mobile Menu Toggle */}
        <div className="mobile-header">
          {title && <h2 className="mobile-title">{title}</h2>}
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            ☰ Menu
          </button>
        </div>

        <ul className={`dashboard-nav-list ${menuOpen ? 'open' : ''}`}>
          {tabs.map(tab => (
            <li key={tab.id} className="dashboard-nav-item">
              <button
                className={`nav-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => {
                  if (onTabChange) onTabChange(tab.id);
                  setMenuOpen(false);
                }}
              >
                {tab.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Profile Component positioned correctly */}
        <div className="dashboard-profile">
          <ProfileHeader />
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="dashboard-main-content">
        <div className="content-wrapper">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
