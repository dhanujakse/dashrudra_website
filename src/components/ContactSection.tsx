import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONFIG } from '../data/siteConfig';
import { ContactForm } from './ContactForm';
import './ContactSection.css';

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.contact-band__inner', {
          y: 26,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="contact-band">
      <div className="container contact-band__inner">
        <div className="contact-band__aside">
          <h2 className="contact-band__heading">
            Tell us what is slowing your business down.
          </h2>
          <p className="contact-band__subtext">
            Whether you have a process that needs simplifying or an idea you want to bring to life,
            we&apos;d love to understand what you&apos;re working on.
          </p>

          <div className="contact-band__expectations">
            <h3 className="contact-band__expect-title">What happens next</h3>
            <ul className="contact-band__expect-list">
              <li>We review your current workflow and bottlenecks carefully.</li>
              <li>We follow up to schedule a focused conversation around practical options.</li>
              <li>No inflated promises — only clear next steps if there is a good fit.</li>
            </ul>
          </div>

          <div className="contact-band__direct">
            <p className="contact-band__direct-line">
              {SITE_CONFIG.contact.verifiedEmail ? (
                <a href={`mailto:${SITE_CONFIG.contact.verifiedEmail}`}>
                  {SITE_CONFIG.contact.verifiedEmail}
                </a>
              ) : (
                SITE_CONFIG.contact.emailPlaceholder
              )}
            </p>
            <p className="contact-band__direct-line">
              {SITE_CONFIG.contact.verifiedPhone || SITE_CONFIG.contact.phonePlaceholder}
            </p>
          </div>
        </div>

        <div className="contact-band__card">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
