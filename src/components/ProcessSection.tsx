import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ProcessSection.css';

gsap.registerPlugin(ScrollTrigger);

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Understand the business and its current challenges.',
    detail:
      'We start by listening to how work actually happens day to day — where enquiries arrive, how tasks are handed off, and where manual bottlenecks slow your team down.',
    tone: 'matcha',
  },
  {
    step: '02',
    title: 'Plan the solution around real workflows.',
    detail:
      'We identify the repetitive steps worth simplifying first and map out a clear, practical architecture that fits the tools your team already relies on.',
    tone: 'yellow',
  },
  {
    step: '03',
    title: 'Build the system with precision and care.',
    detail:
      'We build dependable automations, integrations, or focused business applications shaped around your exact operational requirements.',
    tone: 'cyan',
  },
  {
    step: '04',
    title: 'Deliver, refine, and support the working solution.',
    detail:
      'Every workflow is tested against real edge cases and refined with your feedback so the entire chain works reliably as your business grows.',
    tone: 'moss',
  },
];

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [linkedCount, setLinkedCount] = useState(4);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      setLinkedCount(1);

      const ctx = gsap.context(() => {
        const links = gsap.utils.toArray<SVGPathElement>('.chain-svg__active-link');
        const clasps = gsap.utils.toArray<SVGCircleElement>('.chain-svg__clasp');
        const groups = gsap.utils.toArray<SVGGElement>('.chain-svg__link-group');

        links.forEach((path) => {
          const len = path.getTotalLength();
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        });

        gsap.set(clasps, { scale: 0, transformOrigin: 'center center' });

        // Start links slightly separated so locking together is visibly clear
        groups.forEach((group, idx) => {
          gsap.set(group, { y: idx * 10 - 14 });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '.process__grid',
            start: 'top 68%',
            end: 'bottom 70%',
            scrub: 0.65,
            onUpdate: (self) => {
              const p = self.progress;
              if (p >= 0.8) setLinkedCount(4);
              else if (p >= 0.54) setLinkedCount(3);
              else if (p >= 0.28) setLinkedCount(2);
              else if (p >= 0.05) setLinkedCount(1);
              else setLinkedCount(0);
            },
          },
        });

        groups.forEach((group, idx) => {
          const startAt = idx * 0.23;
          const linkPath = links[idx];
          tl.to(
            group,
            {
              y: 0,
              duration: 0.24,
              ease: 'power2.out',
            },
            startAt
          );
          if (linkPath) {
            tl.to(
              linkPath,
              {
                strokeDashoffset: 0,
                duration: 0.24,
                ease: 'none',
              },
              startAt
            );
          }
          if (idx > 0 && clasps[idx - 1]) {
            tl.to(
              clasps[idx - 1],
              {
                scale: 1,
                duration: 0.12,
                ease: 'back.out(2)',
              },
              startAt + 0.06
            );
          }
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="how-we-work" ref={sectionRef} className="process">
      <div className="container">
        <div className="process__header">
          <h2 className="process__heading">
            Four connected links from problem to working system.
          </h2>
          <p className="process__copy">
            Each stage locks into the next so the final solution is dependable, practical, and built
            around how your business actually operates.
          </p>
        </div>

        <div className="process__grid">
          <div className="process__chain-stage">
            <div className="process__chain-card">
              <div className="process__chain-top">
                <span className="process__chain-label">Connected Process Chain</span>
                <span className="process__chain-count">
                  {linkedCount}/4 linked
                </span>
              </div>

              <svg
                className="chain-svg"
                viewBox="0 0 260 460"
                role="img"
                aria-label="Architectural four-link interlocking chain representing the four connected stages of DashRudhra's process"
              >
                {/* Link 1 */}
                <g className="chain-svg__link-group">
                  <rect
                    x="56"
                    y="24"
                    width="148"
                    height="82"
                    rx="41"
                    fill="none"
                    stroke="rgba(15, 28, 23, 0.16)"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                  <path
                    className="chain-svg__active-link"
                    d="M 97 24 H 163 A 41 41 0 0 1 204 65 A 41 41 0 0 1 163 106 H 97 A 41 41 0 0 1 56 65 A 41 41 0 0 1 97 24 Z"
                    fill="rgba(191, 224, 162, 0.25)"
                    stroke="#295c44"
                    strokeWidth="4.5"
                  />
                  <text x="130" y="70" textAnchor="middle" className="chain-svg__num">
                    01 · Understand
                  </text>
                </g>

                {/* Link 2 (interlocked vertically/offset) */}
                <g className="chain-svg__link-group">
                  <rect
                    x="56"
                    y="124"
                    width="148"
                    height="82"
                    rx="41"
                    fill="none"
                    stroke="rgba(15, 28, 23, 0.16)"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                  <path
                    className="chain-svg__active-link"
                    d="M 97 124 H 163 A 41 41 0 0 1 204 165 A 41 41 0 0 1 163 206 H 97 A 41 41 0 0 1 56 165 A 41 41 0 0 1 97 124 Z"
                    fill="rgba(244, 215, 120, 0.28)"
                    stroke="#0f1c17"
                    strokeWidth="4.5"
                  />
                  <text x="130" y="170" textAnchor="middle" className="chain-svg__num">
                    02 · Plan
                  </text>
                </g>

                {/* Link 3 */}
                <g className="chain-svg__link-group">
                  <rect
                    x="56"
                    y="224"
                    width="148"
                    height="82"
                    rx="41"
                    fill="none"
                    stroke="rgba(15, 28, 23, 0.16)"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                  <path
                    className="chain-svg__active-link"
                    d="M 97 224 H 163 A 41 41 0 0 1 204 265 A 41 41 0 0 1 163 306 H 97 A 41 41 0 0 1 56 265 A 41 41 0 0 1 97 224 Z"
                    fill="rgba(124, 207, 224, 0.25)"
                    stroke="#295c44"
                    strokeWidth="4.5"
                  />
                  <text x="130" y="270" textAnchor="middle" className="chain-svg__num">
                    03 · Build
                  </text>
                </g>

                {/* Link 4 */}
                <g className="chain-svg__link-group">
                  <rect
                    x="56"
                    y="324"
                    width="148"
                    height="82"
                    rx="41"
                    fill="none"
                    stroke="rgba(15, 28, 23, 0.16)"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                  <path
                    className="chain-svg__active-link"
                    d="M 97 324 H 163 A 41 41 0 0 1 204 365 A 41 41 0 0 1 163 406 H 97 A 41 41 0 0 1 56 365 A 41 41 0 0 1 97 324 Z"
                    fill="rgba(191, 224, 162, 0.34)"
                    stroke="#0f1c17"
                    strokeWidth="4.5"
                  />
                  <text x="130" y="370" textAnchor="middle" className="chain-svg__num">
                    04 · Deliver
                  </text>
                </g>

                {/* Architectural interlocking bridge clasps */}
                <g className="chain-svg__bridges">
                  <line x1="130" y1="96" x2="130" y2="134" stroke="#0f1c17" strokeWidth="3" strokeLinecap="round" />
                  <circle className="chain-svg__clasp" cx="130" cy="115" r="8" fill="#f4d778" stroke="#0f1c17" strokeWidth="2.5" />

                  <line x1="130" y1="196" x2="130" y2="234" stroke="#0f1c17" strokeWidth="3" strokeLinecap="round" />
                  <circle className="chain-svg__clasp" cx="130" cy="215" r="8" fill="#7ccfe0" stroke="#0f1c17" strokeWidth="2.5" />

                  <line x1="130" y1="296" x2="130" y2="334" stroke="#0f1c17" strokeWidth="3" strokeLinecap="round" />
                  <circle className="chain-svg__clasp" cx="130" cy="315" r="8" fill="#bfe0a2" stroke="#0f1c17" strokeWidth="2.5" />
                </g>
              </svg>
            </div>
          </div>

          <ol className="process__steps">
            {PROCESS_STEPS.map((item, idx) => {
              const isLinked = idx < linkedCount;
              return (
                <li
                  key={item.step}
                  className={`process__step process__step--${item.tone} ${isLinked ? 'is-linked' : ''}`}
                >
                  <div className="process__step-top">
                    <span className="process__step-badge">Link {item.step}</span>
                    <span className="process__step-state">
                      {isLinked ? 'Connected' : 'Pending link'}
                    </span>
                  </div>
                  <h3 className="process__step-title">{item.title}</h3>
                  <p className="process__step-detail">{item.detail}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
