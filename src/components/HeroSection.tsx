import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import './HeroSection.css';

export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [phase, setPhase] = useState<'manual' | 'automated'>('automated');

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });

        intro
          .from('.hero__title-line', {
            y: 22,
            opacity: 0,
            duration: 0.72,
            stagger: 0.11,
            clearProps: 'transform,opacity',
          })
          .from(
            '.hero__subtext',
            {
              y: 16,
              opacity: 0,
              duration: 0.6,
              clearProps: 'transform,opacity',
            },
            '-=0.45'
          )
          .from(
            '.hero__actions',
            {
              y: 14,
              opacity: 0,
              duration: 0.55,
              clearProps: 'transform,opacity',
            },
            '-=0.38'
          )
          .from(
            '.hero__viz-card',
            {
              y: 20,
              opacity: 0,
              duration: 0.75,
              clearProps: 'transform,opacity',
            },
            '-=0.55'
          );

        const barTl = gsap.timeline({
          repeat: -1,
          repeatDelay: 2.2,
          defaults: { ease: 'power2.inOut' },
        });

        barTl
          .call(() => setPhase('manual'))
          .set('.hero__bar-fill--manual', { scaleY: 0.86 })
          .set('.hero__bar-fill--capacity', { scaleY: 0.24 })
          .set('.hero__bar-marker--down', { y: -14, opacity: 0.55 })
          .set('.hero__bar-marker--up', { y: 14, opacity: 0.55 })
          .to({}, { duration: 1.1 })
          .call(() => setPhase('automated'))
          .to(
            '.hero__bar-fill--manual',
            {
              scaleY: 0.26,
              duration: 1.9,
            },
            '>'
          )
          .to(
            '.hero__bar-fill--capacity',
            {
              scaleY: 0.88,
              duration: 1.9,
            },
            '<'
          )
          .to(
            '.hero__bar-marker--down',
            {
              y: 10,
              opacity: 1,
              duration: 1.9,
            },
            '<'
          )
          .to(
            '.hero__bar-marker--up',
            {
              y: -10,
              opacity: 1,
              duration: 1.9,
            },
            '<'
          )
          .to({}, { duration: 2.8 });

        tlRef.current = barTl;
      }, root);

      return () => {
        tlRef.current = null;
        ctx.revert();
      };
    });

    return () => mm.revert();
  }, []);

  const scrollToWork = () => {
    const el = document.getElementById('work') || document.getElementById('workflow-story');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handlePhaseSelect = (target: 'manual' | 'automated') => {
    setPhase(target);
    const tl = tlRef.current;
    if (!tl) return;
    if (target === 'manual') {
      tl.pause(0.2);
    } else {
      tl.play(3.0);
    }
  };

  return (
    <section id="home" ref={rootRef} className="hero">
      <div className="hero__bg-media" aria-hidden="true">
        <img src="/hero-bg.jpg" alt="" className="hero__bg-img" />
        <div className="hero__bg-veil" />
        <div className="hero__bg-bottom-fade" />
      </div>

      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 className="hero__title">
            <span className="hero__title-line">Less manual work.</span>
            <span className="hero__title-line">
              <span className="hero__highlight">More room to grow.</span>
            </span>
          </h1>

          <p className="hero__subtext">
            We help small businesses simplify everyday operations through thoughtful automation and
            practical technology.
          </p>

          <div className="hero__actions">
            <Link to="/contact" className="btn btn-primary hero__cta-primary">
              <span className="btn-pulse-dot" aria-hidden="true" />
              <span>Let&apos;s Talk</span>
            </Link>
            <button type="button" className="btn btn-secondary hero__cta-secondary" onClick={scrollToWork}>
              <span>Explore Our Work</span>
              <span className="btn-secondary-bar" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="hero__stage">
          <div
            className="hero__viz-card"
            aria-label="Synchronized comparison showing how DashRudhra reduces manual workload while increasing time saved and business capacity"
          >
            <div className="hero__viz-header">
              <div className="hero__viz-brand">
                <img
                  src="/logo.png"
                  alt="DashRudhra"
                  className="hero__viz-logo"
                  width={30}
                  height={30}
                  draggable={false}
                />
                <span className="hero__viz-title">Operational Balance</span>
              </div>

              <div className="hero__viz-switches" role="group" aria-label="Comparison state">
                <button
                  type="button"
                  className={`hero__viz-switch ${phase === 'manual' ? 'is-active' : ''}`}
                  onClick={() => handlePhaseSelect('manual')}
                >
                  Manual
                </button>
                <button
                  type="button"
                  className={`hero__viz-switch ${phase === 'automated' ? 'is-active' : ''}`}
                  onClick={() => handlePhaseSelect('automated')}
                >
                  With DashRudhra
                </button>
              </div>
            </div>

            <div className="hero__bars-stage">
              <div className="hero__bar-column">
                <div className="hero__bar-head">
                  <span className="hero__bar-name">Manual workload</span>
                  <span className="hero__bar-marker hero__bar-marker--down" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path
                        d="M7 2v10M3.5 8.5 7 12l3.5-3.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>

                <div className="hero__bar-track">
                  <div className="hero__bar-grid-lines" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div
                    className={`hero__bar-fill hero__bar-fill--manual ${phase === 'manual' ? 'is-high' : 'is-low'}`}
                  />
                </div>

                <p className="hero__bar-caption">
                  {phase === 'manual'
                    ? 'High repetitive handoffs & checks'
                    : 'Reduced routine data entry'}
                </p>
              </div>

              <div className="hero__catalyst" aria-label="Powered by DashRudhra">
                <span className="hero__catalyst-line" aria-hidden="true" />
                <div className="hero__catalyst-badge">
                  <img
                    src="/logo.png"
                    alt=""
                    className="hero__catalyst-logo"
                    width={32}
                    height={32}
                    draggable={false}
                  />
                  <span className="hero__catalyst-name">DashRudhra</span>
                  <span className="hero__catalyst-role">Automation</span>
                </div>
                <span className="hero__catalyst-line" aria-hidden="true" />
              </div>

              <div className="hero__bar-column">
                <div className="hero__bar-head">
                  <span className="hero__bar-name">Time saved &amp; capacity</span>
                  <span className="hero__bar-marker hero__bar-marker--up" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path
                        d="M7 12V2M3.5 5.5 7 2l3.5 3.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>

                <div className="hero__bar-track">
                  <div className="hero__bar-grid-lines" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div
                    className={`hero__bar-fill hero__bar-fill--capacity ${phase === 'automated' ? 'is-high' : 'is-low'}`}
                  />
                </div>

                <p className="hero__bar-caption">
                  {phase === 'manual'
                    ? 'Time tied up in coordination'
                    : 'Expanded room to serve & grow'}
                </p>
              </div>
            </div>

            <div className="hero__viz-footer">
              <span>Built by DashRudhra to turn daily manual friction into capacity</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
