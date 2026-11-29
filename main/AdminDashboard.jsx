import styles from './AdminDashboard.module.css';

const AdminDashboard = () => (
  <div className={styles.admindashboard}>
    <div className={styles.deviceinfo}>
      <div className={styles.footer} />
      <div className={styles.deviceModel} />
      <div className={styles.serialNumber} />
      <div className={styles.macAddress} />
      <div className={styles.softwareVersion} />
      <div className={styles.manufacturer} />
      <b className={styles.deviceInformation}>Device Information</b>
    </div>
    <div className={styles.deviceinfo2}>
      <div className={styles.footer} />
      <div className={styles.deviceModel} />
      <div className={styles.serialNumber} />
      <div className={styles.macAddress} />
      <div className={styles.softwareVersion} />
      <div className={styles.manufacturer} />
      <b className={styles.deviceStatus}>Device Status</b>
    </div>
  </div>
);

export default AdminDashboard;
