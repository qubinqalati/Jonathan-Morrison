'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { Cpu, Camera, Terminal, Layers, Palette, Wand2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const tools = [
  { name: 'Premiere Pro', icon: <Camera size={32} /> },
  { name: 'CapCut', icon: <Layers size={32} /> },
  { name: 'After Effects', icon: <Palette size={32} /> },
  { name: 'Photoshop', icon: <Terminal size={32} /> },
  { name: 'AI Tools', icon: <Wand2 size={32} /> },
];

const Tools = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.tool-item', {
        scrollTrigger: {
          trigger: '.tool-item',
          start: 'top 85%',
          toggleActions: 'play reverse play reverse',
        },
        scale: 0.8,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'back.out(1.7)',
      });
    }, sectionRef);


    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="work" className="container mx-auto px-6 py-20">
      <div className="max-w-5xl mx-auto glass rounded-[2.5rem] p-12 md:p-20 relative overflow-hidden">
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-accent/5 to-transparent pointer-events-none" />
        
        <div className="relative z-10 text-center mb-16">
          <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-accent mb-4">
            Production
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold">
            Software & <span className="text-accent italic">Eco-system</span>
          </h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center">
          {tools.map((tool, index) => (
            <div 
              key={index} 
              className="tool-item group flex flex-col items-center gap-4 transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-20 h-20 glass rounded-2xl flex items-center justify-center text-white/40 group-hover:text-accent group-hover:scale-110 group-hover:border-accent/40 transition-all duration-300">
                {tool.icon}
              </div>
              <span className="text-sm font-medium text-text-secondary group-hover:text-white transition-colors duration-300">
                {tool.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tools;
