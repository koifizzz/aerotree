import { useEffect, useState } from 'react';
import styles from './AdminDashboard.module.css';

const INITIAL_UPTIME_SECONDS = 12 * 24 * 60 * 60;

const formatUptime = (totalSeconds) => {
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return `${days} days, ${[hours, minutes, seconds]
    .map((value) => String(value).padStart(2, '0'))
    .join(':')}`;
};

const randomTemperature = () => Number((37 + Math.random() * 8).toFixed(1));
const randomFanSpeed = () => Math.floor(800 + Math.random() * 1001);

const AdminDashboard = () => {
  const [uptimeSeconds, setUptimeSeconds] = useState(INITIAL_UPTIME_SECONDS);
  const [temperature, setTemperature] = useState(randomTemperature);
  const [fanSpeed, setFanSpeed] = useState(1200);

  useEffect(() => {
    const uptimeTimer = setInterval(() => {
      setUptimeSeconds((seconds) => seconds + 1);
    }, 1000);
    const temperatureTimer = setInterval(() => {
      setTemperature(randomTemperature());
      setFanSpeed(randomFanSpeed());
    }, 5000);

    return () => {
      clearInterval(uptimeTimer);
      clearInterval(temperatureTimer);
    };
  }, []);

  return (
    <div className={`${styles.admindashboard} dashboardShadowCanvas`}>
      <div className={`${styles.deviceinfo} dashboardShadowCard`}>
        <div className={`${styles.footer} dashboardShadowSurface`} />
        <div className={`${styles.deviceModel} dashboardShadowRow`}>
          <span className={styles.rowLabel}>Device Model</span>
          <span className={styles.rowValue}>AT-200</span>
        </div>
        <div className={`${styles.serialNumber} dashboardShadowRow`}>
          <span className={styles.rowLabel}>Serial Number</span>
          <span className={styles.rowValue}>AT-2026-0081</span>
        </div>
        <div className={`${styles.macAddress} dashboardShadowRow`}>
          <span className={styles.rowLabel}>MAC Address</span>
          <span className={styles.rowValue}>A4:5E:60:19:2B:7C</span>
        </div>
        <div className={`${styles.softwareVersion} dashboardShadowRow`}>
          <span className={styles.rowLabel}>Software Version</span>
          <span className={styles.rowValue}>v1.4.2</span>
        </div>
        <div className={`${styles.manufacturer} dashboardShadowRow`}>
          <span className={styles.rowLabel}>Manufacturer</span>
          <span className={styles.rowValue}>AeroTree</span>
        </div>
        <b className={`${styles.deviceInformation} dashboardShadowText`}>Device Information</b>
      </div>
      <div className={`${styles.deviceinfo2} dashboardShadowCard`}>
        <div className={`${styles.footer2} dashboardShadowSurface`} />
        <div className={`${styles.systemUptime} dashboardShadowRow`}>
          <span className={styles.rowLabel}>System Uptime</span>
          <span className={styles.rowValue}>{formatUptime(uptimeSeconds)}</span>
        </div>
        <div className={`${styles.overallTemperature} dashboardShadowRow`}>
          <span className={styles.rowLabel}>Overall Temperature</span>
          <span className={styles.rowValue}>{temperature.toFixed(1)}°C</span>
        </div>
        <div className={`${styles.fanSpeed} dashboardShadowRow`}>
          <span className={styles.rowLabel}>Fan Speed</span>
          <span className={styles.rowValue}>{fanSpeed.toLocaleString()} RPM</span>
        </div>
        <div className={`${styles.currentStatus} dashboardShadowRow`}>
          <span className={styles.rowLabel}>Current Status</span>
          <span className={styles.rowValue}>Operational</span>
        </div>
        <b className={`${styles.deviceStatus} dashboardShadowText`}>Device Status</b>
      </div>
      <a
        className={styles.backgroundCredit}
        href="https://www.vecteezy.com/png/42726231-nature-green-tree-plants-rectangle-frame-3d-rendering-file"
        target="_blank"
        rel="noreferrer"
      >
      </a>
    </div>
  );
};

export default AdminDashboard;
