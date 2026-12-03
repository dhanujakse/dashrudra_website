import { useEffect, useRef, useState } from 'react';
import { Mail, FileText, BellRing, Table2, ArrowRight, Check } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './WorkflowStorySection.css';

gsap.registerPlugin(ScrollTrigger);

const SCATTERED_ITEMS = [
  {
    id: 'mail',
    icon: Mail,
    beforeTitle: 'Scattered customer enquiries',
    beforeMeta: 'Inbox · WhatsApp · Web form',
    afterTitle: 'Unified enquiry intake',
    afterMeta: 'Captured & sorted automatically',
    tone: 'coral',
    initialTransform: { x: -18, y: -14, rotation: -5 },
  },
  {
    id: 'docs',
    icon: FileText,
    beforeTitle: 'Manual documents & invoices',
    beforeMeta: 'Re-typed across PDFs',
    afterTitle: 'Structured document flow',
    afterMeta: 'Details validated once',
    tone: 'yellow',
    initialTransform: { x: 16, y: 12, rotation: 4 },
  },
  {
    id: 'sheet',
    icon: Table2,
    beforeTitle: 'Disconnected spreadsheets',
    beforeMeta: 'Duplicate copy-paste updates',
    afterTitle: 'Synced operational records',
    afterMeta: 'Every tool updated together',
    tone: 'cyan',
    initialTransform: { x: -14, y: 14, rotation: 3.5 },
  },
  {
    id: 'alerts',
    icon: BellRing,
    beforeTitle: 'Repetitive follow-up reminders',
    beforeMeta: 'Easy to miss during busy hours',
    afterTitle: 'Timely customer updates',
    afterMeta: 'Clear drafts ready for review',
    tone: 'matcha',
    initialTransform: { x: 18, y: -10, rotation: -4 },
  },
];

export function WorkflowStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [organizedView, setOrganizedView] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference) and (min-width: 900px)', () => {
      const ctx = gsap.context(() => {
        const cards = gsap.utils.toArray<HTMLElement>('.story-card');

        cards.forEach((card, index) => {
          const item = SCATTERED_ITEMS[index];
          gsap.set(card, {
            x: item.initialTransform.x,
            y: item.initialTransform.y,
            rotation: item.initialTransform.rotation,
          });
        });

        const pathEl = section.querySelector('.story-board__svg-path') as SVGPathElement | null;
        if (pathEl) {
          const len = pathEl.getTotalLength();
          gsap.set(pathEl, { strokeDasharray: len, strokeDashoffset: len });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: '.story-board',
              start: 'top 72%',
              end: 'bottom 58%',
              scrub: 0.75,
              onUpdate: (self) => {
                setOrganizedView(self.progress > 0.55);
              },
            },
          });

          tl.to(
            cards,
            {
              x: 0,
              y: 0,
              rotation: 0,
              duration: 1,
              stagger: 0.08,
              ease: 'power2.out',
            },
            0
          ).to(
            pathEl,
            {
              strokeDashoffset: 0,
              duration: 1,
              ease: 'none',
            },
            0.15
          );
        }
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="workflow-story" ref={sectionRef} className="story">
      <div className="container">
        <div className="story__header">
          <div className="story__headline-wrap">
            <h2 className="story__heading">From scattered tasks to one connected routine.</h2>
            <p className="story__subtext">
              DashRudhra connects your intake, documents, tools, and follow-ups so everyday small
              business busywork settles into a clear automated workflow.
            </p>
          </div>

          <div className="story__toggle-group" role="group" aria-label="Workflow state toggle">
            <button
              type="button"
              className={`story__pill ${!organizedView ? 'is-active' : ''}`}
              onClick={() => setOrganizedView(false)}
            >
              Before automation
            </button>
            <button
              type="button"
              className={`story__pill ${organizedView ? 'is-active' : ''}`}
              onClick={() => setOrganizedView(true)}
            >
              Connected by DashRudhra
            </button>
          </div>
        </div>

        <div className={`story-board ${organizedView ? 'is-organized' : ''}`}>
          <div className="story-board__hub">
            <img
              src="/logo.png"
              alt="DashRudhra"
              className="story-board__hub-logo"
              width={26}
              height={26}
              draggable={false}
            />
            <span>
              {organizedView
                ? 'Orchestrated by DashRudhra Automation'
                : 'Manual routines before DashRudhra connects them'}
            </span>
          </div>

          <svg
            className="story-board__connector"
            viewBox="0 0 1120 120"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 110 60 C 290 12, 430 108, 560 60 C 690 12, 830 108, 1010 60"
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
            <path
              className="story-board__svg-path"
              d="M 110 60 C 290 12, 430 108, 560 60 C 690 12, 830 108, 1010 60"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          <div className="story-board__grid">
            {SCATTERED_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <article key={item.id} className={`story-card story-card--${item.tone}`}>
                  <div className="story-card__top">
                    <span className="story-card__icon">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="story-card__step">
                      {organizedView ? (
                        <>
                          <Check size={13} aria-hidden="true" />
                          <span>Step 0{idx + 1}</span>
                        </>
                      ) : (
                        <span>Manual step</span>
                      )}
                    </span>
                  </div>

                  <h3 className="story-card__title">
                    {organizedView ? item.afterTitle : item.beforeTitle}
                  </h3>
                  <p className="story-card__meta">
                    {organizedView ? item.afterMeta : item.beforeMeta}
                  </p>

                  {idx < SCATTERED_ITEMS.length - 1 && (
                    <span className="story-card__arrow" aria-hidden="true">
                      <ArrowRight size={15} />
                    </span>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
