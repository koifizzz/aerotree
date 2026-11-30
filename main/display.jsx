import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { QRCodeSVG } from 'qrcode.react';
import styles from './Display.module.css';

const SLIDE_DURATION_MS = 8000;

const SLIDES = [
  {
    title: 'Weather',
    eyebrow: 'DAVAO CITY',
    content: (
      <>
        <div className={styles.weatherReading}>
          <strong>29°</strong>
          <span>Partly cloudy</span>
        </div>
        <div className={styles.metricGrid}>
          <div className={styles.metric}>
            <span>Humidity</span>
            <strong>74%</strong>
          </div>
          <div className={styles.metric}>
            <span>Rain probability</span>
            <strong>30%</strong>
          </div>
        </div>
      </>
    ),
  },
  {
    title: '3-Day Forecast',
    eyebrow: 'PLAN AHEAD',
    content: (
      <div className={styles.forecastList}>
        {[
          ['Today', '29–32°C'],
          ['Tomorrow', '28–31°C'],
          ['Friday', '29–32°C'],
        ].map(([day, range]) => (
          <div className={styles.forecastRow} key={day}>
            <span>{day}</span>
            <strong>{range}</strong>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: 'Temperature',
    eyebrow: 'CURRENT CONDITIONS',
    content: (
      <div className={styles.temperatureReading}>
        <strong>29°</strong>
        <span>Degrees Celsius</span>
      </div>
    ),
  },
  {
    title: 'Air Quality',
    eyebrow: 'CLEANER AIR FOR EVERYONE',
    content: (
      <>
        <div className={styles.airReadings}>
          <div className={styles.airReading}>
            <span>CO₂ Level</span>
            <strong>520 <small>ppm</small></strong>
          </div>
          <div className={styles.airReading}>
            <span>PM2.5 Dust</span>
            <strong>12 <small>µg/m³</small></strong>
          </div>
        </div>
        <div className={styles.airStatus}>
          <span>Air Status</span>
          <strong>GOOD</strong>
        </div>
      </>
    ),
  },
];

const OutdoorDisplay = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const learnMoreUrl = new URL('/', window.location.href).toString();
  const activeSlide = SLIDES[activeIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % SLIDES.length);
    }, SLIDE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      <main className={styles.displayApp}>
        <header className={styles.header}>
          <div className={styles.brand}>
            <span className={styles.brandMark} aria-hidden="true">A</span>
            <span>AERO-TREE</span>
          </div>
          <span className={styles.location}>DAVAO CITY</span>
        </header>

        <section
          className={styles.slideFrame}
          aria-label="Outdoor information slideshow"
          aria-live="polite"
        >
          <article className={styles.slideCard} key={activeSlide.title}>
            <p className={styles.eyebrow}>{activeSlide.eyebrow}</p>
            <h1>{activeSlide.title}</h1>
            <div className={styles.slideContent}>{activeSlide.content}</div>
          </article>
        </section>

        <nav className={styles.slideNavigation} aria-label="Choose a display slide">
          {SLIDES.map((slide, index) => (
            <button
              className={`${styles.slideDot} ${index === activeIndex ? styles.slideDotActive : ''}`}
              type="button"
              key={slide.title}
              aria-label={`Show ${slide.title}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </nav>

        <footer className={styles.qrFooter}>
          <QRCodeSVG
            className={styles.qrCode}
            value={learnMoreUrl}
            size={132}
            level="M"
            includeMargin
            bgColor="#ffffff"
            fgColor="#0d3b2c"
            title={`Scan to visit ${learnMoreUrl}`}
          />
          <p>Scan this QR to learn more about Aero Tree</p>
        </footer>
      </main>
      <div className={styles.orientationNotice}>
        <span className={styles.brandMark} aria-hidden="true">A</span>
        <p>Please rotate the display to portrait orientation.</p>
      </div>
    </>
  );
};

createRoot(document.getElementById('root')).render(<OutdoorDisplay />);
