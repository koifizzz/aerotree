import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { QRCodeSVG } from 'qrcode.react';
import styles from './Display.module.css';

const SLIDE_DURATION_MS = 8000;

// Inline SVG keeps the display's logo self-contained and styleable with the page stylesheet.
const BrandLogo = () => (
  <svg className={styles.brandLogo} viewBox="0 0 120 140" role="img" aria-label="Aero Tree logo">
    <defs>
      <linearGradient id="silverFrame" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#E2E8F0" />
        <stop offset="45%" stopColor="#CBD5E1" />
        <stop offset="75%" stopColor="#94A3B8" />
        <stop offset="100%" stopColor="#E2E8F0" />
      </linearGradient>
      <linearGradient id="tealLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#047857" />
      </linearGradient>
      <linearGradient id="limeLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#A3E635" />
        <stop offset="100%" stopColor="#4D7C0F" />
      </linearGradient>
      <filter id="greenGlow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="3.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <path
      d="M60 8 C96 34, 106 94, 60 132 C14 94, 24 34, 60 8 Z"
      fill="none"
      stroke="url(#silverFrame)"
      strokeWidth="6.5"
      strokeLinejoin="round"
    />
    <path
      d="M60 13 C92 37, 101 92, 60 127 C19 92, 28 37, 60 13 Z"
      fill="none"
      stroke="#64748B"
      strokeWidth="1"
      opacity="0.45"
    />
    <path d="M56 96 C32 90, 26 62, 34 42 C50 45, 57 62, 56 96 Z" fill="url(#tealLeaf)" />
    <path d="M64 96 C90 88, 96 54, 86 33 C68 38, 62 58, 64 96 Z" fill="url(#limeLeaf)" />
    <path d="M60 44 L60 112" stroke="#CBD5E1" strokeWidth="6.5" strokeLinecap="round" />
    <path d="M60 72 L43 58" stroke="#E2E8F0" strokeWidth="5.5" strokeLinecap="round" />
    <path d="M60 64 L79 49" stroke="#E2E8F0" strokeWidth="5.5" strokeLinecap="round" />
    <path
      d="M60 88 L60 112"
      stroke="#22C55E"
      strokeWidth="4.5"
      strokeLinecap="round"
      filter="url(#greenGlow)"
      className={styles.stemGlow}
    />
  </svg>
);

// Display content is currently hardcoded demo data rather than live sensor or weather readings.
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

  // Advance the slide automatically and clear the timer when this display unmounts.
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
            <BrandLogo />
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
        <p>Please rotate the display to portrait orientation.</p>
      </div>
    </>
  );
};

createRoot(document.getElementById('root')).render(<OutdoorDisplay />);
