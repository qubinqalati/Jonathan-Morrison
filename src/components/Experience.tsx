'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const experienceData = [
  {
    title: 'YouTube Content Creator',
    date: '2010 - Present',
    description: 'Developed a leading tech YouTube channel, creating highly engaging cinematic tech reviews and lifestyle content for millions of viewers.'
  },
  {
    title: 'Video Editor & Producer',
    date: 'Full Career',
    description: 'Expertise in high-end video production, focusing on visual aesthetics, pacing, and storytelling to deliver premium digital experiences.'
  },
  {
    title: 'Tech Influencer & Reviewer',
    date: 'Ongoing',
    description: 'Collaborating with major global tech brands to showcase innovation and provide deep technical insights to a global audience.'
  }
];

const Experience = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.experience-item', {
        scrollTrigger: {
          trigger: '.experience-item',
          start: 'top 85%',
          toggleActions: 'play reverse play reverse',
        },
        x: -30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="container mx-auto px-6 py-20 pb-40">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-accent mb-4">
            Journey
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold">
            Career <span className="text-accent italic">Timeline</span>
          </h3>
        </div>

        <div className="relative border-l border-white/10 ml-4 md:ml-8 space-y-12 pb-8">
          {experienceData.map((item, index) => (
            <div key={index} className="experience-item relative pl-8 md:pl-12">
              {/* Timeline Dot */}
              <div className="absolute left-[-5px] top-2 w-[11px] h-[11px] bg-accent rounded-full shadow-[0_0_10px_rgba(255,122,0,0.8)]" />
              
              <div className="glass p-6 md:p-8 rounded-2xl hover:bg-white/5 transition-colors duration-300 border-white/5">
                <span className="text-xs font-bold text-accent tracking-widest uppercase mb-2 block">
                  {item.date}
                </span>
                <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
                <p className="text-text-secondary leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
