import { useState } from 'react';
import AdminDashboard from './AdminDashboard.jsx';
import AdminTools from './AdminTools.jsx';
import styles from './Menubody.module.css';

const MenuIcon = ({ name }) => {
  const icons = {
    dashboard: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    fanControl: (
      <>
        <circle cx="12" cy="12" r="2" />
        <path d="M12 10c-1.7-4.8.4-7 2.6-7 2.8 0 3.9 3.5 1.6 6.1" />
        <path d="M14 12.8c4.8 1.5 5.7 4.2 4.2 6-1.9 2.2-5.4.9-6.4-2.1" />
        <path d="M10.2 13.7c-3.1 3.9-6.1 3.8-7.3 1.8-1.5-2.5 1.2-5.2 4.6-4.5" />
      </>
    ),
    sensorCalibration: (
      <>
        <path d="M4 20V10M9 20V6M14 20v-7M19 20V4" />
        <path d="M3 20h18" />
      </>
    ),
    monitoring: (
      <>
        <path d="M3 12h4l2.2-5 4 10 2.4-5H21" />
      </>
    ),
    security: (
      <>
        <path d="M12 3 5 6v5c0 4.8 2.9 8.1 7 10 4.1-1.9 7-5.2 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    adminManagement: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-4 2.7-6 6-6s6 2 6 6" />
        <circle cx="17" cy="9" r="2" />
        <path d="M16 15c3 0 5 1.8 5 5" />
      </>
    ),
    system: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-2.6V20a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L7.6 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H6v-2.6h.2a1.7 1.7 0 0 0 1.6-1A1.7 1.7 0 0 0 7.5 8l-.1-.1L9.2 6l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6V4.6h2.6v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v2.6H21a1.7 1.7 0 0 0-1.6 1Z" />
      </>
    ),
  };

  return (
    <svg className={styles.menuIcon} viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {icons[name]}
      </g>
    </svg>
  );
};

// Owns the admin navigation and displays either the dashboard or the selected tool page.
const Menubody = () => {
  const [activeItem, setActiveItem] = useState('dashboard');
  const [menuOpen, setMenuOpen] = useState(true);

  const menuItems = [
    ['dashboard', 'Dashboard'],
    ['fanControl', 'Fan Control'],
    ['sensorCalibration', 'Sensor Calibration'],
    ['monitoring', 'Monitoring'],
    ['security', 'Security'],
    ['adminManagement', 'Admin Management'],
    ['system', 'System'],
  ];

  return (
    <div className={`${styles.menubody} ${menuOpen ? styles.menuOpen : styles.menuClosed}`}>
      <button
        type="button"
        className={styles.menuToggle}
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? 'Hide menu' : 'Show menu'}
        aria-expanded={menuOpen}
      >
        <span />
        <span />
        <span />
      </button>
      <nav className={styles.menuRail} aria-label="Quick menu">
        {menuItems.map(([className, label]) => (
          <button
            type="button"
            className={`${styles.railButton} ${activeItem === className ? styles.railActive : ''}`}
            key={className}
            onClick={() => {
              setActiveItem(className);
            }}
            aria-label={label}
            title={label}
          >
            <MenuIcon name={className} />
          </button>
        ))}
      </nav>
      {menuOpen && (
        <button
          type="button"
          className={styles.menuScrim}
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        />
      )}
      <main className={styles.dashboardArea}>
        {/* The tools component receives the selected page while the dashboard is the default view. */}
        {activeItem === 'dashboard'
          ? <AdminDashboard />
          : <AdminTools page={activeItem} />}
      </main>
      <div className={styles.menu}>
        <div className={styles.footer} />
        <div className={styles.aeroTree}>Aero Tree®</div>
        <i className={styles.helloAdmin}>Hello Admin</i>
        <div className={styles.menuitems}>
          {menuItems.map(([className, label]) => (
            <button
              type="button"
              className={`${styles[className]} ${activeItem === className ? styles.active : ''}`}
              key={className}
              onClick={() => {
                setActiveItem(className);
                if (window.matchMedia('(max-width: 760px)').matches) {
                  setMenuOpen(false);
                }
              }}
              aria-pressed={activeItem === className}
            >
              <MenuIcon name={className} />
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={styles.debugDisplay}
          onClick={() => window.location.assign('/display.html')}
        >
          Debug Display
        </button>
        <button
          type="button"
          className={styles.logout}
          onClick={() => window.location.assign('/admin-login.html')}
        >
          Log Out
        </button>
      </div>
    </div>
  );
};

export default Menubody;
