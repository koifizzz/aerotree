import { useState } from 'react';
import AdminDashboard from './AdminDashboard.jsx';
import AdminTools from './AdminTools.jsx';
import styles from './Menubody.module.css';

const Menubody = () => {
  const [activeItem, setActiveItem] = useState('dashboard');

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
    <div className={styles.menubody}>
      <main className={styles.dashboardArea}>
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
              onClick={() => setActiveItem(className)}
              aria-pressed={activeItem === className}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={styles.logout}
          onClick={() => window.location.assign('/')}
        >
          Log Out
        </button>
      </div>
    </div>
  );
};

export default Menubody;
