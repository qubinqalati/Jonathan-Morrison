'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-card', {
        scrollTrigger: {
          trigger: '.about-card',
          start: 'top 80%',
          toggleActions: 'play reverse play reverse',
        },
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="container mx-auto px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-accent mb-8 text-center md:text-left">
          About Jonathan
        </h2>
        
        <div className="about-card glass rounded-3xl p-8 md:p-16 border-white/10 relative overflow-hidden group">
          {/* Subtle Background Glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent/10 rounded-full blur-[80px] group-hover:bg-accent/20 transition-colors duration-700" />
          
          <div className="relative z-10">
            <h3 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
              Crafting High-Quality <br />
              <span className="text-accent italic">Visual Experiences</span>
            </h3>
            
            <div className="space-y-6 text-lg md:text-xl text-text-secondary leading-relaxed font-light">
              <p>
                Jonathan Morrison is a renowned tech content creator focused on the intersection of 
                <span className="text-white font-medium"> technology, design, and visual storytelling.</span>
              </p>
              <p>
                My work is defined by high-quality video production that blends aesthetic beauty 
                with deep technical insight, showcasing the latest products and gadgets in a 
                cinematic light.
              </p>
              <div className="pt-8 flex items-center gap-4">
                <div className="w-12 h-[1px] bg-accent" />
                <span className="text-accent font-bold tracking-widest text-xs uppercase">
                  Tech • Aesthetic • Narrative
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
