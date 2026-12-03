import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Layers, Cpu, GitBranch, Workflow, MessageSquare, ClipboardList } from 'lucide-react';
import { CAPABILITIES, type CapabilityItem } from '../data/capabilities';
import './CapabilitiesSection.css';

gsap.registerPlugin(ScrollTrigger);

const CARD_TONES = ['matcha', 'yellow', 'cyan', 'coral', 'moss', 'cream', 'moss'] as const;

function CapabilityVisualDiagram({ item }: { item: CapabilityItem }) {
  const diagramRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = diagramRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.cap-anim-node', {
          y: 12,
          opacity: 0,
          duration: 0.42,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });

        const pulse = el.querySelector('.cap-anim-pulse');
        if (pulse) {
          gsap.fromTo(
            pulse,
            { xPercent: -10, opacity: 0.4 },
            {
              xPercent: 210,
              opacity: 1,
              duration: 2.2,
              repeat: -1,
              ease: 'power1.inOut',
            }
          );
        }

        const scan = el.querySelector('.cap-anim-scan');
        if (scan) {
          gsap.fromTo(
            scan,
            { yPercent: 0 },
            {
              yPercent: 180,
              duration: 2.6,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            }
          );
        }
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [item.id]);

  if (item.diagramType === 'software-assembly') {
    return (
      <div ref={diagramRef} className="cap-diagram cap-diagram--assembly">
        <div className="cap-diagram__head">
          <Layers size={15} aria-hidden="true" />
          <span>System Assembly Blueprint</span>
        </div>
        <div className="cap-assembly__layers">
          <div className="cap-anim-node cap-assembly__block cap-assembly__block--ui">
            <span>Team &amp; Client Interface</span>
            <small>Tailored screens</small>
          </div>
          <div className="cap-anim-node cap-assembly__block cap-assembly__block--logic">
            <span>Workflow &amp; Business Rules</span>
            <small>Permissions &amp; routing</small>
          </div>
          <div className="cap-anim-node cap-assembly__block cap-assembly__block--data">
            <span>Structured Data Store</span>
            <small>Single source of truth</small>
          </div>
        </div>
      </div>
    );
  }

  if (item.diagramType === 'cybersecurity') {
    return (
      <div ref={diagramRef} className="cap-diagram cap-diagram--security">
        <div className="cap-diagram__head">
          <ShieldCheck size={15} aria-hidden="true" />
          <span>System Protection Indicators</span>
        </div>
        <div className="cap-security__grid">
          <div className="cap-anim-scan" aria-hidden="true" />
          <div className="cap-anim-node cap-security__item">
            <span className="cap-security__dot" aria-hidden="true" />
            <div>
              <strong>Role Access Control</strong>
              <small>Verified user scopes active</small>
            </div>
          </div>
          <div className="cap-anim-node cap-security__item">
            <span className="cap-security__dot" aria-hidden="true" />
            <div>
              <strong>Encrypted Tool Transit</strong>
              <small>Protected API handshakes</small>
            </div>
          </div>
          <div className="cap-anim-node cap-security__item">
            <span className="cap-security__dot" aria-hidden="true" />
            <div>
              <strong>Continuous Audit Log</strong>
              <small>Every state change recorded</small>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (item.diagramType === 'ai-triage') {
    return (
      <div ref={diagramRef} className="cap-diagram cap-diagram--triage">
        <div className="cap-diagram__head">
          <Cpu size={15} aria-hidden="true" />
          <span>Structured AI Workflow Progression</span>
        </div>
        <div className="cap-triage__flow">
          <div className="cap-anim-node cap-triage__input">Raw enquiry message</div>
          <div className="cap-triage__track" aria-hidden="true">
            <span className="cap-anim-pulse" />
          </div>
          <div className="cap-triage__outputs">
            <span className="cap-anim-node cap-triage__tag">Intent detected</span>
            <span className="cap-anim-node cap-triage__tag">Fields extracted</span>
            <span className="cap-anim-node cap-triage__tag">Staff draft ready</span>
          </div>
        </div>
      </div>
    );
  }

  if (item.diagramType === 'integrations') {
    return (
      <div ref={diagramRef} className="cap-diagram cap-diagram--hub">
        <div className="cap-diagram__head">
          <GitBranch size={15} aria-hidden="true" />
          <span>Connected Business Tools</span>
        </div>
        <div className="cap-hub__grid">
          <span className="cap-anim-node cap-hub__node">Web Forms</span>
          <span className="cap-anim-node cap-hub__core">DashRudhra Bridge</span>
          <span className="cap-anim-node cap-hub__node">Billing &amp; Sheets</span>
        </div>
        <div className="cap-triage__track" aria-hidden="true">
          <span className="cap-anim-pulse" />
        </div>
      </div>
    );
  }

  const FallbackIcon =
    item.diagramType === 'communication'
      ? MessageSquare
      : item.diagramType === 'operations'
        ? ClipboardList
        : Workflow;

  return (
    <div ref={diagramRef} className="cap-diagram cap-diagram--pipeline">
      <div className="cap-diagram__head">
        <FallbackIcon size={15} aria-hidden="true" />
        <span>Connected Process Flow</span>
      </div>
      <div className="cap-pipeline__nodes">
        {item.previewRows.map((row, idx) => (
          <div key={row.label} className="cap-anim-node cap-pipeline__node">
            <span className="cap-pipeline__num">0{idx + 1}</span>
            <span className="cap-pipeline__tag">{row.tag}</span>
          </div>
        ))}
      </div>
      <div className="cap-triage__track" aria-hidden="true">
        <span className="cap-anim-pulse" />
      </div>
    </div>
  );
}

export function CapabilitiesSection() {
  const [activeId, setActiveId] = useState(CAPABILITIES[0].id);
  const sectionRef = useRef<HTMLElement>(null);

  const activeIndex = Math.max(
    0,
    CAPABILITIES.findIndex((item) => item.id === activeId)
  );
  const activeItem = CAPABILITIES[activeIndex] ?? CAPABILITIES[0];
  const activeTone = CARD_TONES[activeIndex % CARD_TONES.length];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.cap__intro', {
          y: 20,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        });

        gsap.from('.cap__workspace', {
          y: 24,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.cap__workspace',
            start: 'top 80%',
            once: true,
          },
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="what-we-do" ref={sectionRef} className="cap">
      <div className="container">
        <div className="cap__intro">
          <h2 className="cap__heading">Practical systems built for everyday business operations.</h2>
          <p className="cap__subtext">
            Explore each capability to see how automated steps, modular software, and security
            safeguards work together.
          </p>
        </div>

        <div className="cap__workspace">
          <div className="cap__list" role="tablist" aria-label="DashRudhra capabilities">
            {CAPABILITIES.map((item, idx) => {
              const isSelected = item.id === activeItem.id;
              const tone = CARD_TONES[idx % CARD_TONES.length];
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`cap-panel-${item.id}`}
                  id={`cap-tab-${item.id}`}
                  className={`cap__item cap__item--${tone} ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setActiveId(item.id)}
                >
                  <div className="cap__item-head">
                    <span className="cap__item-title-wrap">
                      <span className={`cap__swatch cap__swatch--${tone}`} aria-hidden="true" />
                      <span className="cap__item-title">{item.title}</span>
                    </span>
                    <span className="cap__item-indicator" aria-hidden="true" />
                  </div>
                  <p className="cap__item-summary">{item.summary}</p>
                </button>
              );
            })}
          </div>

          <div
            className={`cap__preview cap__preview--${activeTone}`}
            role="tabpanel"
            id={`cap-panel-${activeItem.id}`}
            aria-labelledby={`cap-tab-${activeItem.id}`}
          >
            <div className="cap__preview-bar">
              <span className="cap__preview-title">{activeItem.previewTitle}</span>
              <span className="cap__preview-badge">Interactive View</span>
            </div>

            <div className="cap__preview-body">
              <h3 className="cap__preview-heading">{activeItem.title}</h3>
              <p className="cap__preview-impact">{activeItem.practicalImpact}</p>

              <CapabilityVisualDiagram item={activeItem} />

              <div className="cap__flow-stack">
                {activeItem.previewRows.map((row) => (
                  <div key={row.label} className="cap__flow-row">
                    <div className="cap__flow-meta">
                      <span className="cap__flow-label">{row.label}</span>
                      <span className="cap__flow-tag">{row.tag}</span>
                    </div>
                    <p className="cap__flow-detail">{row.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
