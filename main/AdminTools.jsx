import { useEffect, useState } from 'react';
import styles from './AdminTools.module.css';

const MAX_CONFIG_FILE_SIZE = 1024 * 1024;
const OPERATING_PROFILES = ['Quiet', 'Balanced', 'Performance'];
const FAN_PROFILES = ['Manual', ...OPERATING_PROFILES];
const LEGACY_V3_FAN_PROFILES = ['Automatic', ...FAN_PROFILES];
const FAN_CURVE_CO2_LEVELS = [400, 600, 800, 1000, 1200];
const LEGACY_FAN_CURVE_TEMPERATURES = [20, 30, 40, 50, 60];
const PROFILE_SPEEDS = {
  Quiet: 900,
  Balanced: 1200,
  Performance: 1600,
};
const DEFAULT_FAN_CURVE = [
  { co2Ppm: 400, speedRpm: 800 },
  { co2Ppm: 600, speedRpm: 1000 },
  { co2Ppm: 800, speedRpm: 1250 },
  { co2Ppm: 1000, speedRpm: 1550 },
  { co2Ppm: 1200, speedRpm: 1800 },
];
// Shared demo configuration used by the admin tools; it is not persisted to a device or server.
const DEFAULT_DEVICE_CONFIG = {
  schemaVersion: 6,
  fanControl: {
    profile: 'Balanced',
    speedRpm: 1200,
    curve: DEFAULT_FAN_CURVE,
  },
  sensorCalibration: {
    temperatureOffset: 0,
    humidityOffset: 0,
    pm10Offset: 0,
    pm25Offset: 0,
  },
  system: {
    notificationsEnabled: true,
  },
};
// Synthetic sensor ranges and history metadata used to render the monitoring charts.
const MONITORED_SENSORS = [
  {
    key: 'temperature',
    title: 'Temperature Display',
    unit: '°C',
    readingMin: 37,
    readingMax: 45,
    chartMin: 35,
    chartMax: 45,
    decimals: 1,
    seed: 1.1,
  },
  {
    key: 'humidity',
    title: 'Humidity Display',
    unit: '%',
    readingMin: 35,
    readingMax: 75,
    chartMin: 0,
    chartMax: 100,
    decimals: 1,
    seed: 2.3,
  },
  {
    key: 'pm10',
    title: 'PM 10 Display',
    unit: 'µg/m³',
    readingMin: 5,
    readingMax: 85,
    chartMin: 0,
    chartMax: 100,
    decimals: 1,
    seed: 3.7,
  },
  {
    key: 'pm25',
    title: 'PM 2.5 Display',
    unit: 'µg/m³',
    readingMin: 2,
    readingMax: 40,
    chartMin: 0,
    chartMax: 50,
    decimals: 1,
    seed: 4.9,
  },
  {
    key: 'co2',
    title: 'CO₂ Display',
    unit: 'ppm',
    readingMin: 400,
    readingMax: 1000,
    chartMin: 350,
    chartMax: 1200,
    decimals: 0,
    seed: 5.7,
  },
];
const HISTORY_MONTHS = [
  { id: 'sensor-history-october-2026', name: 'October', days: 31, seed: 0.45 },
  { id: 'sensor-history-november-2026', name: 'November', days: 30, seed: 1.35 },
];

const createDailyReadings = (sensor, month) => (
  Array.from({ length: month.days }, (_, index) => {
    const day = index + 1;
    const wave = (
      Math.sin(day * 0.61 + sensor.seed + month.seed) * 0.54
      + Math.cos(day * 0.27 + sensor.seed * 2 + month.seed) * 0.28
      + Math.sin(day * 0.13 + month.seed) * 0.18
    );
    const normalized = (wave + 1) / 2;
    const value = sensor.readingMin + normalized * (sensor.readingMax - sensor.readingMin);
    return Number(value.toFixed(sensor.decimals));
  })
);

const isRecord = (value) => (
  value !== null
  && typeof value === 'object'
  && !Array.isArray(value)
);

const isValidFanSettingsWithCurve = (value, xAxisProperty, xAxisLevels) => (
  isRecord(value)
  && FAN_PROFILES.includes(value.profile)
  && Number.isInteger(value.speedRpm)
  && value.speedRpm >= 800
  && value.speedRpm <= 1800
  && (value.profile === 'Manual' || value.speedRpm === PROFILE_SPEEDS[value.profile])
  && Array.isArray(value.curve)
  && value.curve.length === xAxisLevels.length
  && value.curve.every((point, index) => (
    isRecord(point)
    && point[xAxisProperty] === xAxisLevels[index]
    && Number.isInteger(point.speedRpm)
    && point.speedRpm >= 800
    && point.speedRpm <= 1800
    && point.speedRpm % 50 === 0
    && (index === 0 || point.speedRpm >= value.curve[index - 1].speedRpm)
  ))
);

const isValidFanSettings = (value) => (
  isValidFanSettingsWithCurve(value, 'co2Ppm', FAN_CURVE_CO2_LEVELS)
);

const isValidV5FanSettings = (value) => (
  isValidFanSettingsWithCurve(value, 'temperatureC', LEGACY_FAN_CURVE_TEMPERATURES)
);

const isValidLegacyFanSettings = (value) => (
  isRecord(value)
  && ['automatic', 'manual'].includes(value.mode)
  && Number.isInteger(value.speedRpm)
  && value.speedRpm >= 800
  && value.speedRpm <= 1800
);

const isValidV3FanSettings = (value) => (
  isRecord(value)
  && LEGACY_V3_FAN_PROFILES.includes(value.profile)
  && Number.isInteger(value.speedRpm)
  && value.speedRpm >= 800
  && value.speedRpm <= 1800
);

const isValidSensorCalibration = (value) => (
  isRecord(value)
  && Number.isFinite(value.temperatureOffset)
  && value.temperatureOffset >= -20
  && value.temperatureOffset <= 20
  && Number.isFinite(value.humidityOffset)
  && value.humidityOffset >= -50
  && value.humidityOffset <= 50
  && Number.isFinite(value.pm10Offset)
  && value.pm10Offset >= -500
  && value.pm10Offset <= 500
  && Number.isFinite(value.pm25Offset)
  && value.pm25Offset >= -500
  && value.pm25Offset <= 500
);

const isValidLegacySensorCalibration = (value) => (
  isRecord(value)
  && Number.isFinite(value.temperatureOffset)
  && value.temperatureOffset >= -20
  && value.temperatureOffset <= 20
  && Number.isFinite(value.fanSpeedOffset)
  && value.fanSpeedOffset >= -500
  && value.fanSpeedOffset <= 500
);

const normalizeLegacySensorCalibration = (value) => ({
  temperatureOffset: value.temperatureOffset,
  humidityOffset: 0,
  pm10Offset: 0,
  pm25Offset: 0,
});

const isValidDeviceConfig = (value) => (
  isRecord(value)
  && value.schemaVersion === 6
  && isValidFanSettings(value.fanControl)
  && isValidSensorCalibration(value.sensorCalibration)
  && isRecord(value.system)
  && typeof value.system.notificationsEnabled === 'boolean'
);

const convertLegacyFanCurve = (fanControl) => ({
  ...fanControl,
  curve: fanControl.curve.map((point, index) => ({
    co2Ppm: FAN_CURVE_CO2_LEVELS[index],
    speedRpm: point.speedRpm,
  })),
});

// Accepts current and older exported schemas, converting supported legacy configs to schema version 6.
const normalizeDeviceConfig = (value) => {
  if (isValidDeviceConfig(value)) {
    return value;
  }
  if (
    isRecord(value)
    && value.schemaVersion === 4
    && isValidV5FanSettings(value.fanControl)
    && isValidLegacySensorCalibration(value.sensorCalibration)
    && isRecord(value.system)
    && typeof value.system.notificationsEnabled === 'boolean'
  ) {
    return {
      schemaVersion: 6,
      fanControl: convertLegacyFanCurve(value.fanControl),
      sensorCalibration: normalizeLegacySensorCalibration(value.sensorCalibration),
      system: value.system,
    };
  }
  if (
    isRecord(value)
    && value.schemaVersion === 5
    && isValidV5FanSettings(value.fanControl)
    && isValidSensorCalibration(value.sensorCalibration)
    && isRecord(value.system)
    && typeof value.system.notificationsEnabled === 'boolean'
  ) {
    return {
      schemaVersion: 6,
      fanControl: convertLegacyFanCurve(value.fanControl),
      sensorCalibration: value.sensorCalibration,
      system: value.system,
    };
  }
  if (
    isRecord(value)
    && value.schemaVersion === 3
    && isValidV3FanSettings(value.fanControl)
    && isValidLegacySensorCalibration(value.sensorCalibration)
    && isRecord(value.system)
    && typeof value.system.notificationsEnabled === 'boolean'
  ) {
    const profile = value.fanControl.profile === 'Automatic'
      ? 'Balanced'
      : value.fanControl.profile;
    return {
      schemaVersion: 6,
      fanControl: {
        profile,
        speedRpm: profile === 'Manual'
          ? value.fanControl.speedRpm
          : PROFILE_SPEEDS[profile],
        curve: DEFAULT_FAN_CURVE,
      },
      sensorCalibration: normalizeLegacySensorCalibration(value.sensorCalibration),
      system: value.system,
    };
  }

  if (
    !isRecord(value)
    || ![1, 2].includes(value.schemaVersion)
    || !isValidLegacyFanSettings(value.fanControl)
    || !isValidLegacySensorCalibration(value.sensorCalibration)
    || !isRecord(value.system)
    || typeof value.system.notificationsEnabled !== 'boolean'
  ) {
    return null;
  }

  const legacyProfile = value.schemaVersion === 1
    ? value.system.profile
    : value.fanControl.profile;
  if (!OPERATING_PROFILES.includes(legacyProfile)) return null;

  return {
    schemaVersion: 6,
    fanControl: {
      profile: value.fanControl.mode === 'manual' ? 'Manual' : legacyProfile,
      speedRpm: value.fanControl.mode === 'manual'
        ? value.fanControl.speedRpm
        : PROFILE_SPEEDS[legacyProfile],
      curve: DEFAULT_FAN_CURVE,
    },
    sensorCalibration: normalizeLegacySensorCalibration(value.sensorCalibration),
    system: {
      notificationsEnabled: value.system.notificationsEnabled,
    },
  };
};

const ToolPage = ({ title, description, gridClassName = '', children }) => (
  <section className={styles.page}>
    <header className={styles.pageHeader}>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </header>
    <div className={`${styles.panelGrid} ${gridClassName}`}>{children}</div>
  </section>
);

const Panel = ({ title, children }) => (
  <section className={styles.panel}>
    <h2 className={styles.panelTitle}>{title}</h2>
    <div className={styles.panelBody}>{children}</div>
  </section>
);

// Fan profile choices and curve edits update the shared in-memory configuration.
const FanControl = ({ config, onConfigChange }) => {
  const { profile, speedRpm, curve } = config.fanControl;
  const [showAdvanced, setShowAdvanced] = useState(false);
  const selectProfile = (nextProfile) => {
    onConfigChange('fanControl', {
      profile: nextProfile,
      ...(nextProfile === 'Manual' ? {} : { speedRpm: PROFILE_SPEEDS[nextProfile] }),
    });
  };
  const updateCurvePoint = (index, nextSpeed) => {
    const minimum = index === 0 ? 800 : curve[index - 1].speedRpm;
    const maximum = index === curve.length - 1 ? 1800 : curve[index + 1].speedRpm;
    const speed = Math.min(maximum, Math.max(minimum, nextSpeed));
    onConfigChange('fanControl', {
      curve: curve.map((point, pointIndex) => (
        pointIndex === index ? { ...point, speedRpm: speed } : point
      )),
    });
  };
  const updateCurvePointFromPointer = (event, index) => {
    if ((event.buttons & 1) === 0) return;
    const svg = event.currentTarget.ownerSVGElement;
    const screenMatrix = svg?.getScreenCTM();
    if (!svg || !screenMatrix) return;

    const pointerPosition = svg.createSVGPoint();
    pointerPosition.x = event.clientX;
    pointerPosition.y = event.clientY;
    const chartPosition = pointerPosition.matrixTransform(screenMatrix.inverse());
    const speed = 800 + ((212 - chartPosition.y) / 164) * 1000;
    updateCurvePoint(index, Math.round(speed / 50) * 50);
  };
  const adjustCurvePointFromKeyboard = (event, index, currentSpeed, minimum, maximum) => {
    let nextSpeed = currentSpeed;
    if (event.key === 'ArrowUp' || event.key === 'ArrowRight') nextSpeed += 50;
    else if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') nextSpeed -= 50;
    else if (event.key === 'Home') nextSpeed = minimum;
    else if (event.key === 'End') nextSpeed = maximum;
    else return;

    event.preventDefault();
    updateCurvePoint(index, Math.min(maximum, Math.max(minimum, nextSpeed)));
  };
  const chartPoints = curve.map((point, index) => ({
    x: 72 + index * 92,
    y: 212 - ((point.speedRpm - 800) / 1000) * 164,
  }));
  const chartLine = chartPoints.map(({ x, y }) => `${x},${y}`).join(' ');

  return (
    <ToolPage
      title="Fan Control"
      description="Choose an automatic fan profile or switch to manual speed control."
    >
      <Panel title="Fan Settings">
        <label className={styles.fieldLabel} htmlFor="fan-profile">Operating profile</label>
        <select
          id="fan-profile"
          className={styles.input}
          value={profile}
          onChange={(event) => selectProfile(event.target.value)}
        >
          <optgroup label="Automatic profiles">
            {OPERATING_PROFILES.map((option) => <option key={option}>{option}</option>)}
          </optgroup>
          <option>Manual</option>
        </select>
        <label className={styles.fieldLabel} htmlFor="fan-speed">
          Fan speed <strong>{speedRpm.toLocaleString()} RPM</strong>
        </label>
        <input
          id="fan-speed"
          className={styles.range}
          type="range"
          min="800"
          max="1800"
          step="50"
          value={speedRpm}
          disabled={profile !== 'Manual' || showAdvanced}
          onChange={(event) => onConfigChange('fanControl', { speedRpm: Number(event.target.value) })}
        />
        <p className={styles.helpText}>
          {profile !== 'Manual'
            ? 'The selected automatic profile manages fan speed.'
            : showAdvanced
              ? 'Advanced fan curve controls are active. Close Advanced to adjust the direct speed setpoint.'
              : 'Manual speed setpoint is active.'}
        </p>
        {profile === 'Manual' && (
          <>
            <button
              className={styles.secondaryButton}
              type="button"
              aria-expanded={showAdvanced}
              aria-controls="manual-fan-curve"
              onClick={() => setShowAdvanced((visible) => !visible)}
            >
              {showAdvanced ? 'Hide Advanced' : 'Advanced'}
            </button>
            {showAdvanced && (
              <section className={styles.advancedPanel} id="manual-fan-curve">
                <h3>Manual Fan Curve</h3>
                <p className={styles.helpText}>
                  Drag a dot to adjust its RPM. The curve stays non-decreasing; use arrow keys when a dot is focused.
                </p>
                <svg
                  className={styles.curveChart}
                  viewBox="0 0 500 270"
                  role="img"
                  aria-labelledby="fan-curve-title"
                >
                  <title id="fan-curve-title">Fan speed by CO₂ concentration</title>
                  <text className={styles.chartAxis} x="72" y="26">RPM</text>
                  {[800, 1000, 1200, 1400, 1600, 1800].map((rpm) => {
                    const y = 212 - ((rpm - 800) / 1000) * 164;
                    return (
                      <g key={rpm}>
                        <line className={styles.chartGrid} x1="72" y1={y} x2="440" y2={y} />
                        <text className={styles.chartLabel} x="62" y={y + 4} textAnchor="end">
                          {rpm}
                        </text>
                      </g>
                    );
                  })}
                  <polyline className={styles.chartCurve} points={chartLine} />
                  {chartPoints.map(({ x, y }, index) => (
                    <g key={curve[index].co2Ppm}>
                      <text className={styles.chartPointValue} x={x} y={y - 12} textAnchor="middle">
                        {curve[index].speedRpm}
                      </text>
                      <circle
                        className={styles.chartPoint}
                        cx={x}
                        cy={y}
                        r="8"
                        role="slider"
                        tabIndex="0"
                        aria-label={`Fan speed at ${curve[index].co2Ppm} ppm CO₂`}
                        aria-valuemin={index === 0 ? 800 : curve[index - 1].speedRpm}
                        aria-valuemax={index === curve.length - 1 ? 1800 : curve[index + 1].speedRpm}
                        aria-valuenow={curve[index].speedRpm}
                        aria-orientation="vertical"
                        onPointerDown={(event) => event.currentTarget.setPointerCapture(event.pointerId)}
                        onPointerMove={(event) => updateCurvePointFromPointer(event, index)}
                        onKeyDown={(event) => adjustCurvePointFromKeyboard(
                          event,
                          index,
                          curve[index].speedRpm,
                          index === 0 ? 800 : curve[index - 1].speedRpm,
                          index === curve.length - 1 ? 1800 : curve[index + 1].speedRpm,
                        )}
                      />
                      <text className={styles.chartLabel} x={x} y="235" textAnchor="middle">
                        {curve[index].co2Ppm}
                      </text>
                    </g>
                  ))}
                  <text className={styles.chartAxis} x="256" y="260" textAnchor="middle">
                    CO₂ (ppm)
                  </text>
                </svg>
              </section>
            )}
          </>
        )}
      </Panel>
    </ToolPage>
  );
};

const CALIBRATION_SENSORS = [
  { key: 'temperatureOffset', title: 'Temperature', unit: '°C', min: -20, max: 20 },
  { key: 'humidityOffset', title: 'Humidity', unit: '%', min: -50, max: 50 },
  { key: 'pm10Offset', title: 'PM 10', unit: 'µg/m³', min: -500, max: 500 },
  { key: 'pm25Offset', title: 'PM 2.5', unit: 'µg/m³', min: -500, max: 500 },
];

const SensorCalibration = ({ config, onConfigChange }) => {
  const [results, setResults] = useState({});
  const [draftOffsets, setDraftOffsets] = useState(config.sensorCalibration);

  useEffect(() => {
    setDraftOffsets(config.sensorCalibration);
  }, [config.sensorCalibration]);

  const updateOffset = (sensor, inputValue) => {
    const value = Number(inputValue);
    if (!Number.isFinite(value)) return;
    setDraftOffsets((current) => ({
      ...current,
      [sensor.key]: Math.min(sensor.max, Math.max(sensor.min, value)),
    }));
  };

  const runCalibration = (sensor) => {
    const offset = draftOffsets[sensor.key];
    // This updates demo UI state only; no physical sensor receives the offset.
    onConfigChange('sensorCalibration', { [sensor.key]: offset });
    setResults((current) => ({
      ...current,
      [sensor.key]: `${sensor.title} calibration applied with a ${offset.toFixed(1)} ${sensor.unit} offset.`,
    }));
  };

  return (
    <ToolPage
      title="Sensor Calibration"
      description="Set and apply calibration offsets for each monitored sensor."
      gridClassName={styles.sensorGrid}
    >
      {CALIBRATION_SENSORS.map((sensor) => (
        <Panel title={`${sensor.title} Calibration`} key={sensor.key}>
          <label className={styles.fieldLabel} htmlFor={`calibration-${sensor.key}`}>
            Calibration offset <strong>{draftOffsets[sensor.key].toFixed(1)} {sensor.unit}</strong>
          </label>
          <input
            id={`calibration-${sensor.key}`}
            className={styles.input}
            type="number"
            step="0.1"
            min={sensor.min}
            max={sensor.max}
            value={draftOffsets[sensor.key]}
            onChange={(event) => updateOffset(sensor, event.target.value)}
          />
          <button
            className={styles.primaryButton}
            type="button"
            onClick={() => runCalibration(sensor)}
          >
            Apply Calibration
          </button>
          <p className={styles.notice} role="status">
            {results[sensor.key] || 'No calibration applied this session.'}
          </p>
        </Panel>
      ))}
    </ToolPage>
  );
};

// Builds deterministic sample values so the history charts look stable between renders.
const SensorHistoryChart = ({ sensor, month }) => {
  const readings = createDailyReadings(sensor, month);
  const chartWidth = 636;
  const left = 64;
  const bottom = 234;
  const chartHeight = 194;
  const xForDay = (index) => left + (index / (readings.length - 1)) * chartWidth;
  const yForReading = (reading) => (
    bottom - ((reading - sensor.chartMin) / (sensor.chartMax - sensor.chartMin)) * chartHeight
  );
  const points = readings.map((reading, index) => `${xForDay(index)},${yForReading(reading)}`).join(' ');
  const ticks = Array.from({ length: 6 }, (_, index) => (
    sensor.chartMin + ((sensor.chartMax - sensor.chartMin) * index) / 5
  ));
  const minReading = Math.min(...readings);
  const maxReading = Math.max(...readings);

  return (
    <Panel title={sensor.title}>
      <div className={styles.chartSummary}>
        <span>Min: {minReading.toFixed(sensor.decimals)} {sensor.unit}</span>
        <span>Max: {maxReading.toFixed(sensor.decimals)} {sensor.unit}</span>
      </div>
      <svg
        className={styles.historyChart}
        viewBox="0 0 720 292"
        role="img"
        aria-label={`${sensor.title} daily readings for ${month.name} 2026`}
      >
        {ticks.map((tick) => {
          const y = yForReading(tick);
          return (
            <g key={tick}>
              <line className={styles.historyGridLine} x1={left} y1={y} x2={left + chartWidth} y2={y} />
              <text className={styles.historyAxis} x={left - 8} y={y + 4} textAnchor="end">
                {tick.toFixed(0)}
              </text>
            </g>
          );
        })}
        <polyline className={styles.historyLine} points={points} />
        {readings.map((_, index) => {
          const day = index + 1;
          if (day !== 1 && day % 5 !== 0 && day !== month.days) return null;
          return (
            <text
              className={styles.historyAxis}
              x={xForDay(index)}
              y="256"
              textAnchor="middle"
              key={day}
            >
              {day}
            </text>
          );
        })}
        <text className={styles.historyAxis} x="382" y="278" textAnchor="middle">
          Day of month
        </text>
      </svg>
    </Panel>
  );
};

const Monitoring = () => {
  const [selectedMonth, setSelectedMonth] = useState(HISTORY_MONTHS[HISTORY_MONTHS.length - 1].id);
  const activeMonth = HISTORY_MONTHS.find((month) => month.id === selectedMonth);

  return (
    <ToolPage
      title="Monitoring"
      gridClassName={styles.historyMonths}
    >
      <nav className={styles.monthNavigation} aria-label="Sensor history months">
        {HISTORY_MONTHS.map((month) => (
          <button
            className={`${activeMonth === month ? styles.selectedButton : styles.secondaryButton} ${styles.monthNavigationButton}`}
            type="button"
            aria-pressed={activeMonth === month}
            aria-controls={activeMonth === month ? month.id : undefined}
            onClick={() => setSelectedMonth(month.id)}
            key={month.id}
          >
            {month.name} 2026
          </button>
        ))}
      </nav>
      {activeMonth ? (
        <section className={styles.monthSection} id={activeMonth.id}>
          <h2 className={styles.monthTitle}>{activeMonth.name} 2026</h2>
          <div className={styles.sensorHistoryGrid}>
            {MONITORED_SENSORS.map((sensor) => (
              <SensorHistoryChart sensor={sensor} month={activeMonth} key={sensor.key} />
            ))}
          </div>
        </section>
      ) : (
        <p className={styles.monthPrompt} role="status">Choose October or November to view its graphs.</p>
      )}
    </ToolPage>
  );
};

// Security and admin-management controls are frontend demos, not server-side protections or account changes.
const Security = () => {
  const [antiDdosEnabled, setAntiDdosEnabled] = useState(true);
  const [firewallLevel, setFirewallLevel] = useState('Medium');

  return (
    <ToolPage title="Security" description="Configure the demo's Anti-DDoS and firewall controls.">
      <Panel title="Device Protection">
        <label className={styles.checkRow}>
          <input
            type="checkbox"
            checked={antiDdosEnabled}
            onChange={(event) => setAntiDdosEnabled(event.target.checked)}
          />
          Enable Anti-DDoS protection
        </label>
        <label className={styles.fieldLabel} htmlFor="firewall-level">Firewall level</label>
        <select
          id="firewall-level"
          className={styles.input}
          value={firewallLevel}
          onChange={(event) => setFirewallLevel(event.target.value)}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </Panel>
    </ToolPage>
  );
};

const AdminManagement = () => {
  const [passwordFields, setPasswordFields] = useState({
    current: '',
    next: '',
    confirmation: '',
  });
  const [passwordError, setPasswordError] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');

  const updatePasswordField = (field, value) => {
    setPasswordFields((currentFields) => ({ ...currentFields, [field]: value }));
    setPasswordError('');
    setPasswordMessage('');
  };

  const submitPasswordChange = (event) => {
    event.preventDefault();
    if (passwordFields.next.length < 8) {
      setPasswordError('The new password must be at least 8 characters long.');
      setPasswordMessage('');
      return;
    }
    if (passwordFields.next !== passwordFields.confirmation) {
      setPasswordError('The new password and confirmation do not match.');
      setPasswordMessage('');
      return;
    }

    setPasswordError('');
    setPasswordMessage(
      'Form validated for this demo only. The current password cannot be verified and no password was changed or saved.',
    );
    setPasswordFields({ current: '', next: '', confirmation: '' });
  };

  return (
    <ToolPage title="Admin Management" description="Manage the current admin password for this demo.">
      <Panel title="Change Password">
        <p className={styles.helpText}>
          Demo form only: this app has no authentication backend, so it cannot verify your current password or save a change.
        </p>
        <form className={styles.form} onSubmit={submitPasswordChange}>
          <label className={styles.fieldLabel} htmlFor="current-admin-password">Current password</label>
          <input
            id="current-admin-password"
            className={styles.input}
            type="password"
            autoComplete="current-password"
            required
            value={passwordFields.current}
            onChange={(event) => updatePasswordField('current', event.target.value)}
          />
          <label className={styles.fieldLabel} htmlFor="new-admin-password">New password</label>
          <input
            id="new-admin-password"
            className={styles.input}
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
            value={passwordFields.next}
            onChange={(event) => updatePasswordField('next', event.target.value)}
          />
          <label className={styles.fieldLabel} htmlFor="confirm-admin-password">Confirm new password</label>
          <input
            id="confirm-admin-password"
            className={styles.input}
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
            value={passwordFields.confirmation}
            onChange={(event) => updatePasswordField('confirmation', event.target.value)}
          />
          <button className={styles.primaryButton} type="submit">Change Password</button>
          {passwordError && <p className={styles.error} role="alert">{passwordError}</p>}
          {passwordMessage && <p className={styles.notice} role="status">{passwordMessage}</p>}
        </form>
      </Panel>
    </ToolPage>
  );
};

const System = ({ config, onConfigChange, onConfigImport }) => {
  const [message, setMessage] = useState('System is ready.');
  const [error, setError] = useState('');

  const exportConfig = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'aerotree-device-config.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setError('');
    setMessage('Configuration downloaded.');
  };

  const importConfig = async (event) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;

    if (file.size > MAX_CONFIG_FILE_SIZE) {
      setError('Configuration file is too large. Maximum size is 1 MB.');
      input.value = '';
      return;
    }

    let fileContent;
    try {
      fileContent = await file.text();
    } catch (readError) {
      const details = readError instanceof Error ? readError.message : String(readError);
      setError(`Could not read the configuration file: ${details}`);
      input.value = '';
      return;
    }

    let importedConfig;
    try {
      importedConfig = normalizeDeviceConfig(JSON.parse(fileContent));
    } catch (parseError) {
      if (!(parseError instanceof SyntaxError)) throw parseError;
      setError('The selected file is not valid JSON.');
      input.value = '';
      return;
    }

    if (!importedConfig) {
      setError('This file is not a supported AeroTree device configuration.');
      input.value = '';
      return;
    }

    onConfigImport(importedConfig);
    setError('');
    setMessage('Configuration uploaded and applied.');
    input.value = '';
  };

  return (
    <ToolPage
      title="System"
      description="Manage system notifications and import or export the device configuration."
    >
      <Panel title="Device Configuration">
        <p className={styles.helpText}>
          Files include the fan profile, speed setpoint and manual curve, sensor calibration, and notifications.
        </p>
        <div className={styles.buttonRow}>
          <button className={styles.primaryButton} type="button" onClick={exportConfig}>
            Download Configuration
          </button>
          <label className={`${styles.secondaryButton} ${styles.fileButton}`} htmlFor="device-config-file">
            Upload Configuration
          </label>
          <input
            id="device-config-file"
            className={styles.srOnly}
            type="file"
            accept=".json,application/json"
            onChange={importConfig}
          />
        </div>
        {error
          ? <p className={styles.error} role="alert">{error}</p>
          : <p className={styles.notice} role="status">{message}</p>}
      </Panel>
      <Panel title="System Settings">
        <label className={styles.checkRow}>
          <input
            type="checkbox"
            checked={config.system.notificationsEnabled}
            onChange={(event) => onConfigChange('system', {
              notificationsEnabled: event.target.checked,
            })}
          />
          Enable system notifications
        </label>
        <div className={styles.buttonRow}>
          <button
            className={styles.primaryButton}
            type="button"
            onClick={() => setMessage('Diagnostics completed: all mock checks passed.')}
          >
            Run Diagnostics
          </button>
          <button
            className={styles.secondaryButton}
            type="button"
            onClick={() => setMessage('Mock system restart completed.')}
          >
            Restart
          </button>
        </div>
      </Panel>
    </ToolPage>
  );
};

const pages = {
  fanControl: FanControl,
  sensorCalibration: SensorCalibration,
  monitoring: Monitoring,
  security: Security,
  adminManagement: AdminManagement,
  system: System,
};

const AdminTools = ({ page }) => {
  const [config, setConfig] = useState(DEFAULT_DEVICE_CONFIG);
  // All tool pages share one config object; updates remain in memory for this page session.
  const updateConfig = (section, changes) => {
    setConfig((currentConfig) => ({
      ...currentConfig,
      [section]: {
        ...currentConfig[section],
        ...changes,
      },
    }));
  };

  return (
    <div className={styles.pageHost}>
      {Object.entries(pages).map(([pageName, Page]) => (
        <div className={styles.pageSlot} key={pageName} hidden={pageName !== page}>
          <Page
            config={config}
            onConfigChange={updateConfig}
            onConfigImport={setConfig}
          />
        </div>
      ))}
    </div>
  );
};

export default AdminTools;
