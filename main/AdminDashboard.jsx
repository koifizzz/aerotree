import { useEffect, useState } from 'react';
import styles from './AdminDashboard.module.css';

const INITIAL_UPTIME_SECONDS = 12 * 24 * 60 * 60;
const BATTERY_PERCENTAGE = 85;
const BATTERY_HEALTH_PERCENTAGE = 98;
const SOLAR_PANEL_VOLTAGE = 18.6;
const SOLAR_PANEL_WATTAGE = 145;
const AC_VOLTAGE = 230;
const AC_WATTAGE = 80;

// Converts the running time counter into a readable days-and-clock format.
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
const randomMossMoisture = () => Number((55 + Math.random() * 25).toFixed(1));
const randomFanSpeed = () => Math.floor(800 + Math.random() * 1001);

// Dashboard readings are demo values; replace these state updates with backend data for real devices.
const AdminDashboard = () => {
  const [uptimeSeconds, setUptimeSeconds] = useState(INITIAL_UPTIME_SECONDS);
  const [temperature, setTemperature] = useState(randomTemperature);
  const [mossMoisture, setMossMoisture] = useState(randomMossMoisture);
  const [fanSpeed, setFanSpeed] = useState(1200);
  const fanSpeedPercentage = Math.round((fanSpeed / 1800) * 100);

  useEffect(() => {
    const uptimeTimer = setInterval(() => {
      setUptimeSeconds((seconds) => seconds + 1);
    }, 1000);
    const temperatureTimer = setInterval(() => {
      setTemperature(randomTemperature());
      setMossMoisture(randomMossMoisture());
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
          <span className={styles.rowValue}>
            {fanSpeed.toLocaleString()} RPM ({fanSpeedPercentage}%)
          </span>
        </div>
        <div className={`${styles.currentStatus} dashboardShadowRow`}>
          <span className={styles.rowLabel}>Current Status</span>
          <span className={styles.rowValue}>Operational</span>
        </div>
        <div className={`${styles.batteryStatus} dashboardShadowRow`}>
          <div className={styles.batteryDetails}>
            <span className={styles.rowLabel}>Battery Level</span>
            <span className={styles.rowValue}>{BATTERY_PERCENTAGE}%</span>
          </div>
          <progress
            className={styles.batteryProgress}
            max="100"
            value={BATTERY_PERCENTAGE}
            aria-label={`Battery level ${BATTERY_PERCENTAGE}%`}
          />
        </div>
        <div className={`${styles.batteryHealth} dashboardShadowRow`}>
          <span className={styles.rowLabel}>Battery Health</span>
          <span className={styles.rowValue}>{BATTERY_HEALTH_PERCENTAGE}%</span>
        </div>
        <div className={`${styles.solarVoltage} dashboardShadowRow`}>
          <span className={styles.rowLabel}>Solar Panel Voltage</span>
          <span className={styles.rowValue}>{SOLAR_PANEL_VOLTAGE} V</span>
        </div>
        <div className={`${styles.solarWattage} dashboardShadowRow`}>
          <span className={styles.rowLabel}>Solar Panel Wattage</span>
          <span className={styles.rowValue}>{SOLAR_PANEL_WATTAGE} W</span>
        </div>
        <div className={`${styles.acVoltage} dashboardShadowRow`}>
          <span className={styles.rowLabel}>AC Voltage</span>
          <span className={styles.rowValue}>{AC_VOLTAGE} V</span>
        </div>
        <div className={`${styles.acWattage} dashboardShadowRow`}>
          <span className={styles.rowLabel}>AC Wattage</span>
          <span className={styles.rowValue}>{AC_WATTAGE} W</span>
        </div>
        <div className={`${styles.hepaFilter} dashboardShadowRow`}>
          <span className={styles.rowLabel}>HEPA Filter</span>
          <span className={styles.rowValue}>Normal</span>
        </div>
        <div className={`${styles.bioreactor} dashboardShadowRow`}>
          <span className={styles.rowLabel}>Bioreactor</span>
          <span className={styles.rowValue}>Active</span>
        </div>
        <div className={`${styles.mossMoisture} dashboardShadowRow`}>
          <span className={styles.rowLabel}>Moss Moisture</span>
          <span className={styles.rowValue}>{mossMoisture.toFixed(1)}%</span>
        </div>
        <div className={`${styles.cloudNetwork} dashboardShadowRow`}>
          <span className={styles.rowLabel}>Cloud Network</span>
          <span className={styles.rowValue}>Online</span>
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
