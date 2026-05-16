'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { Video, Edit2, PenTool, Layout, Palette, BookOpen, Share2 } from 'lucide-react';
import { FaYoutube } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const skillData = {
  left: [
    { title: 'Tech Content Creation', icon: <FaYoutube className="text-accent" /> },
    { title: 'Video Production', icon: <Video className="text-accent" /> },
    { title: 'Script Writing', icon: <PenTool className="text-accent" /> },
    { title: 'YouTube Strategy', icon: <Share2 className="text-accent" /> },
  ],
  right: [
    { title: 'Video Editing', icon: <Edit2 className="text-accent" /> },
    { title: 'Motion Graphics', icon: <Layout className="text-accent" /> },
    { title: 'Color Grading', icon: <Palette className="text-accent" /> },
    { title: 'Storytelling', icon: <BookOpen className="text-accent" /> },
  ]
};

const Skills = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.skill-card', {
        scrollTrigger: {
          trigger: '.skill-card',
          start: 'top 80%',
          toggleActions: 'play reverse play reverse',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="container mx-auto px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-accent mb-4">
            Expertise
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-center">
            My Creative <span className="text-accent italic">Toolkit</span>
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            {skillData.left.map((skill, index) => (
              <div 
                key={index}
                className="skill-card glass p-6 rounded-2xl flex items-center gap-6 group hover:translate-x-2 transition-transform duration-300 border-white/5"
              >
                <div className="p-4 rounded-xl bg-white/5 group-hover:bg-accent/20 transition-colors duration-300">
                  {skill.icon}
                </div>
                <div className="text-xl font-semibold">{skill.title}</div>
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {skillData.right.map((skill, index) => (
              <div 
                key={index}
                className="skill-card glass p-6 rounded-2xl flex items-center gap-6 group hover:translate-x-2 transition-transform duration-300 border-white/5"
              >
                <div className="p-4 rounded-xl bg-white/5 group-hover:bg-accent/20 transition-colors duration-300">
                  {skill.icon}
                </div>
                <div className="text-xl font-semibold">{skill.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
