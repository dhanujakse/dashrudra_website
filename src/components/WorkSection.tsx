import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS } from '../data/projects';
import './WorkSection.css';

gsap.registerPlugin(ScrollTrigger);

export function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.work__case', {
          y: 28,
          opacity: 0,
          duration: 0.8,
          stagger: 0.16,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="work">
      <div className="container">
        <div className="work__header">
          <h2 className="work__heading">Selected client work built around real operations.</h2>
          <p className="work__intro">
            When client applications are private, we share the operational problem and workflow
            architecture cleanly — without exposing confidential business information or inventing
            unverified metrics.
          </p>
        </div>

        <div className="work__list">
          {PROJECTS.map((project) => (
            <article key={project.id} className="work__case">
              <div className="work__details">
                <div className="work__meta-row">
                  <span className="work__status">
                    <span className="work__status-dot" aria-hidden="true" />
                    {project.status}
                  </span>
                  <span className="work__category">{project.category}</span>
                </div>

                <h3 className="work__title">{project.name}</h3>
                <p className="work__privacy">
                  <Lock size={14} aria-hidden="true" />
                  <span>{project.visibilityNote}</span>
                </p>

                <dl className="work__specs">
                  <div className="work__spec-block">
                    <dt>The challenge</dt>
                    <dd>{project.problem}</dd>
                  </div>
                  <div className="work__spec-block">
                    <dt>What DashRudhra is building</dt>
                    <dd>{project.built}</dd>
                  </div>
                  <div className="work__spec-block">
                    <dt>How it improves the workflow</dt>
                    <dd>{project.workflowImprovement}</dd>
                  </div>
                </dl>

                <div className="work__cta-row">
                  <Link to="/contact" className="btn btn-secondary">
                    <span>Discuss a similar workflow</span>
                    <span className="btn-secondary-bar" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="work__visual">
                {project.visualType === 'product-screenshot' && project.screenshotSrc ? (
                  <figure className="work__figure">
                    <div className="work__figure-head">
                      <span>Product Screenshot</span>
                    </div>
                    <img
                      src={project.screenshotSrc}
                      alt={`${project.name} interface screenshot`}
                      className="work__screenshot"
                    />
                  </figure>
                ) : (
                  <div
                    className="work__mockup"
                    aria-label="Conceptual workflow illustration for private client project"
                  >
                    <div className="work__mockup-top">
                      <span className="work__mockup-label">
                        Conceptual Illustration · Private Client Build
                      </span>
                      <span className="work__mockup-state">{project.status}</span>
                    </div>

                    <div className="work__mockup-canvas">
                      {project.workflowNodes.map((node, index) => (
                        <div key={node.stage} className="work__node">
                          <div className="work__node-head">
                            <span className="work__node-step">Stage 0{index + 1}</span>
                            <span className={`work__node-pill work__node-pill--${node.state}`}>
                              {node.state === 'automated'
                                ? 'Automated'
                                : node.state === 'synced'
                                  ? 'Synced'
                                  : 'Human Review'}
                            </span>
                          </div>
                          <h4 className="work__node-title">{node.stage}</h4>
                          <p className="work__node-detail">{node.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
