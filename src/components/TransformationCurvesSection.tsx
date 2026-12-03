import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './TransformationCurvesSection.css';

gsap.registerPlugin(ScrollTrigger);

export function TransformationCurvesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const manualCurve = section.querySelector('.curves__line--manual') as SVGPathElement | null;
        const growthCurve = section.querySelector('.curves__line--growth') as SVGPathElement | null;

        if (manualCurve && growthCurve) {
          const manualLen = manualCurve.getTotalLength();
          const growthLen = growthCurve.getTotalLength();

          gsap.set(manualCurve, { strokeDasharray: manualLen, strokeDashoffset: manualLen });
          gsap.set(growthCurve, { strokeDasharray: growthLen, strokeDashoffset: growthLen });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: '.curves__card',
              start: 'top 76%',
              end: 'bottom 68%',
              scrub: 0.7,
            },
          });

          tl.to(
            manualCurve,
            {
              strokeDashoffset: 0,
              duration: 1,
              ease: 'none',
            },
            0
          )
            .to(
              growthCurve,
              {
                strokeDashoffset: 0,
                duration: 1,
                ease: 'none',
              },
              0
            )
            .from(
              '.curves__milestone',
              {
                scale: 0.85,
                opacity: 0,
                duration: 0.4,
                stagger: 0.15,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
              },
              0.4
            );
        }
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="impact-curves" ref={sectionRef} className="curves">
      <div className="container curves__layout">
        <div className="curves__copy">
          <h2 className="curves__heading">
            Less time managing work. More time growing your business.
          </h2>
          <p className="curves__subtext">
            When repetitive coordination no longer depends on manual copy-pasting, two shifts happen
            together: daily busywork steadily drops, and your team regains hours for customers,
            planning, and steady business growth.
          </p>

          <div className="curves__legend">
            <div className="curves__legend-item">
              <span className="curves__swatch curves__swatch--coral" aria-hidden="true" />
              <div>
                <h3 className="curves__legend-title">Manual workload</h3>
                <p className="curves__legend-desc">
                  Repetitive data entry, follow-up reminders, and tool switching decrease as
                  workflows connect.
                </p>
              </div>
            </div>

            <div className="curves__legend-item">
              <span className="curves__swatch curves__swatch--moss" aria-hidden="true" />
              <div>
                <h3 className="curves__legend-title">Time saved &amp; room to grow</h3>
                <p className="curves__legend-desc">
                  Capacity opens up for customer care, fulfillment quality, and thoughtful business
                  expansion.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="curves__card"
          aria-label="Conceptual dual-curve diagram showing manual workload decreasing as time saved and growth capacity increase"
        >
          <div className="curves__card-head">
            <span className="curves__card-title">Operational shift over adoption</span>
            <span className="curves__card-tag">Conceptual Model</span>
          </div>

          <div className="curves__chart-wrap">
            <svg
              className="curves__svg"
              viewBox="0 0 640 340"
              role="img"
              aria-label="Two opposite-direction curves: manual workload sloping down and time saved plus growth potential rising up"
            >
              {/* Soft horizontal guide lines */}
              <line x1="36" y1="68" x2="604" y2="68" stroke="var(--border-ivory)" strokeDasharray="4 6" />
              <line x1="36" y1="166" x2="604" y2="166" stroke="var(--border-ivory)" strokeDasharray="4 6" />
              <line x1="36" y1="264" x2="604" y2="264" stroke="var(--border-ivory)" strokeDasharray="4 6" />

              {/* Soft organic fills beneath curves */}
              <path
                d="M 48 84 C 195 88, 285 168, 360 202 C 445 240, 520 258, 592 268 L 592 288 L 48 288 Z"
                fill="rgba(240, 118, 101, 0.12)"
              />
              <path
                d="M 48 258 C 175 246, 265 184, 345 142 C 435 96, 515 72, 592 58 L 592 288 L 48 288 Z"
                fill="rgba(191, 224, 162, 0.28)"
              />

              {/* Curve 1: Manual workload decreasing */}
              <path
                className="curves__line curves__line--manual"
                d="M 48 84 C 195 88, 285 168, 360 202 C 445 240, 520 258, 592 268"
                fill="none"
                stroke="var(--accent-coral)"
                strokeWidth="4.5"
                strokeLinecap="round"
              />

              {/* Curve 2: Time saved & growth potential increasing */}
              <path
                className="curves__line curves__line--growth"
                d="M 48 258 C 175 246, 265 184, 345 142 C 435 96, 515 72, 592 58"
                fill="none"
                stroke="var(--surface-moss-dark)"
                strokeWidth="4.5"
                strokeLinecap="round"
              />

              {/* Endpoints */}
              <g className="curves__milestone">
                <circle cx="48" cy="84" r="7" fill="var(--accent-coral)" stroke="var(--surface-ivory)" strokeWidth="2.5" />
                <circle cx="592" cy="268" r="7" fill="var(--accent-coral)" stroke="var(--surface-ivory)" strokeWidth="2.5" />
                <circle cx="48" cy="258" r="7" fill="var(--surface-moss-dark)" stroke="var(--surface-ivory)" strokeWidth="2.5" />
                <circle cx="592" cy="58" r="8" fill="var(--surface-moss-dark)" stroke="var(--accent-matcha)" strokeWidth="3" />
              </g>

              {/* Axis captions */}
              <text x="48" y="316" fill="var(--muted)" fontSize="12" fontFamily="var(--font-body)">
                Manual starting routine
              </text>
              <text
                x="592"
                y="316"
                textAnchor="end"
                fill="var(--ink)"
                fontSize="12"
                fontWeight="600"
                fontFamily="var(--font-body)"
              >
                Connected operations
              </text>
            </svg>
          </div>

          <div className="curves__outcomes">
            <div className="curves__outcome-pill curves__outcome-pill--coral">
              Manual Workload ↓
            </div>
            <div className="curves__outcome-pill curves__outcome-pill--matcha">
              Time Saved &amp; Growth Capacity ↑
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
