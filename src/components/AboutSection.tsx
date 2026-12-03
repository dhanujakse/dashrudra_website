import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './AboutSection.css';

gsap.registerPlugin(ScrollTrigger);

const PRINCIPLES = [
  {
    title: 'Built around your existing workflows',
    text: 'We study how orders, enquiries, and approvals actually move through your business before writing a single line of automation.',
  },
  {
    title: 'Practical without large technical teams',
    text: 'Small businesses should not need an internal IT department to benefit from clear, dependable software and automated routines.',
  },
  {
    title: 'Transparent, human partnerships',
    text: 'Clear timelines, plain language, and realistic expectations — so you always know what is being built and why it helps.',
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.about__reveal', {
          y: 26,
          opacity: 0,
          duration: 0.72,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        });

        gsap.from('.about__compare-panel', {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.about__compare-panel',
            start: 'top 82%',
            once: true,
          },
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="about">
      <div className="container about__layout">
        <div className="about__story">
          <h2 className="about__heading about__reveal">
            Technology should work for your business. Not the other way around.
          </h2>

          <p className="about__lead about__reveal">
            Most small businesses don&apos;t struggle because of a lack of effort — they lose hours
            to disconnected spreadsheets, manual customer follow-ups, and repetitive administrative
            work.
          </p>

          <p className="about__body about__reveal">
            DashRudhra exists to make practical automation accessible to growing businesses without
            requiring large technical teams or complicated software rollouts. We focus on removing
            day-to-day friction so owners and staff can spend their energy on customers and craft.
          </p>

          <div className="about__principles">
            {PRINCIPLES.map((item) => (
              <div key={item.title} className="about__principle about__reveal">
                <h3 className="about__principle-title">{item.title}</h3>
                <p className="about__principle-text">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="about__compare-panel" aria-label="Operational contrast illustration">
          <div className="about__compare-block about__compare-block--before">
            <div className="about__compare-head">
              <span className="about__state-label">Disconnected Daily Routine</span>
            </div>
            <ul className="about__flow-list">
              <li>Enquiries arrive across separate emails and messages</li>
              <li>Staff copy order details manually between spreadsheets</li>
              <li>Customer status updates wait on someone remembering to reply</li>
            </ul>
          </div>

          <div className="about__connector" aria-hidden="true">
            <span className="about__connector-line" />
            <span className="about__connector-badge">With DashRudhra</span>
            <span className="about__connector-line" />
          </div>

          <div className="about__compare-block about__compare-block--after">
            <div className="about__compare-head">
              <span className="about__state-label about__state-label--active">
                Structured Practical Flow
              </span>
            </div>
            <ul className="about__flow-list about__flow-list--active">
              <li>Every request is captured, validated, and routed automatically</li>
              <li>Operational tools stay synchronized without duplicate typing</li>
              <li>Clear customer updates and staff handoffs run on schedule</li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
