import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { initHexCanvas } from '../../lib/hexCanvas';
import styles from './Hero.module.css';

const HERO_STATES = [
  { img: '/assets/blue.png', label: 'SYSTEM ONLINE', color: 'var(--cyan)' },
  { img: '/assets/greeb.png', label: 'MONITOR ACTIVE', color: 'var(--green)' },
  { img: '/assets/red.png', label: 'ATTACK SIMULATION', color: 'var(--red)' },
  { img: '/assets/purple.png', label: 'SYSTEM STANDBY', color: 'var(--purple)' },
];

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stateIdx, setStateIdx] = useState(0);

  useEffect(() => {
    if (!canvasRef.current) return;
    return initHexCanvas(canvasRef.current);
  }, []);

  useEffect(() => {
    const iv = setInterval(() => {
      setStateIdx(i => (i + 1) % HERO_STATES.length);
    }, 4000);
    return () => clearInterval(iv);
  }, []);

  const activeState = HERO_STATES[stateIdx];

  return (
    <>
      <canvas ref={canvasRef} className={styles.hexBg} />
      <div className="scan" />

      <section className={styles.hero}>
        <div className={styles.grid}>
          {/* Left Column: Text & Content */}
          <div className={styles.left}>
            <div className={styles.eyebrow}>
              <span className="pdot" />
              Team Phoenix
            </div>

            <h1 className={styles.h1}>H.I.V.E.</h1>
            <p className={styles.tag}>Portable Cybersecurity Education Kit</p>
            <p className={styles.desc}>
              A complete cybersecurity classroom inside a transparent acrylic carry-on box. Run live attacks, capture threat intelligence, and analyze event logs in real time — no external internet required.
            </p>

            <div className={styles.cta}>
              <Link to="/products" className="btn-p">Explore Products →</Link>
              <Link to="/siem-demo" className="btn-g">Live SIEM Demo</Link>
            </div>
          </div>

          {/* Right Column: Cyber Console Mockup */}
          <div className={styles.right}>
            <div className={styles.mockupWrapper}>
              {/* Futuristic Cyber Frame Corners */}
              <div className={`${styles.corner} ${styles.tl}`} />
              <div className={`${styles.corner} ${styles.tr}`} />
              <div className={`${styles.corner} ${styles.bl}`} />
              <div className={`${styles.corner} ${styles.br}`} />
              
              {/* Radar Grid overlay */}
              <div className={styles.radarGrid} />
              
              <div className={styles.mockupHeader}>
                <div className={styles.mockupStatus} style={{ color: activeState.color }}>
                  <span className="pdot" style={{ background: activeState.color }} />
                  {activeState.label}
                </div>
                <div className={styles.mockupNodeId}>NODE: HONEYPOT-ALPHA-01</div>
              </div>

              <div className={styles.mockupBody}>
                {HERO_STATES.map((state, i) => (
                  <img
                    key={i}
                    src={state.img}
                    alt={state.label}
                    className={`${styles.mockupImg} ${i === stateIdx ? styles.activeImg : ''}`}
                  />
                ))}
              </div>

              <div className={styles.mockupFooter}>
                <div className={styles.telemetry}>
                  <span>RX: 24.8 Kb/s</span>
                  <span>TX: 12.1 Kb/s</span>
                  <span>CPU: 14.2%</span>
                </div>
                <div className={styles.latency}>LATENCY: 4ms</div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.scrollCue}>
          <div className={styles.scrollLine} />
          Scroll to explore
        </div>
      </section>
    </>
  );
}
