'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { Mail, MapPin } from 'lucide-react';
import { FaYoutube, FaTwitter, FaInstagram, FaGithub } from 'react-icons/fa';

const Hero = () => {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Intro animation
      gsap.from('.hero-text-item', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power4.out',
      });

      gsap.from(imageRef.current, {
        x: 100,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out',
      });

      // Continuous glow pulse
      gsap.to('.glow-overlay', {
        opacity: 0.8,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={heroRef}
      id="home" 
      className="relative min-h-screen flex items-center pt-24 overflow-hidden"
    >
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-accent/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div ref={textRef} className="z-10">
          <div className="hero-text-item mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-semibold tracking-wider text-accent uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Available for Collaboration
          </div>
          
          <h1 className="hero-text-item text-6xl md:text-8xl font-bold leading-tight mb-6">
            Jonathan <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">
              Morrison
            </span>
          </h1>
          
          <p className="hero-text-item text-xl md:text-2xl text-text-secondary mb-8 max-w-lg leading-relaxed">
            Tech Content Creator • YouTuber • Digital Creator. 
            <span className="block mt-2 font-light">
              Focused on technology, reviews, and engaging digital content.
            </span>
          </p>

          <div className="hero-text-item flex flex-wrap gap-4 mb-10">
            <div className="flex items-center gap-2 text-sm text-text-secondary glass px-4 py-2 rounded-xl">
              <Mail size={16} className="text-accent" />
              hello@jonathanm.com
            </div>
            <div className="flex items-center gap-2 text-sm text-text-secondary glass px-4 py-2 rounded-xl">
              <MapPin size={16} className="text-accent" />
              Los Angeles, CA
            </div>
          </div>

          <div className="hero-text-item flex items-center gap-6">
            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-3 bg-accent text-black font-bold py-4 px-8 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 accent-glow"
            >
              <FaYoutube size={20} />
              Watch on YouTube
              <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
            </a>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative z-10 flex justify-center md:justify-end">
          <div 
            ref={imageRef}
            className="relative w-full max-w-[500px] aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl group"
          >
            <Image
              src="/images/jonathan-morrison.jpg"
              alt="Jonathan Morrison"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              priority
            />
            {/* Cinematic Glow Overlays */}
            <div className="glow-overlay absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
            <div className="absolute inset-x-0 bottom-0 py-8 px-8 bg-gradient-to-t from-black/80 to-transparent">
              <div className="text-sm font-semibold tracking-widest text-accent uppercase mb-1">
                Visual Storyteller
              </div>
              <div className="text-white/60 text-xs italic">
                Crafting cinematic tech experiences
              </div>
            </div>
            
            {/* Backlight Glow Effect */}
            <div className="absolute -inset-2 bg-accent/20 blur-2xl -z-10 group-hover:bg-accent/40 transition-colors duration-500 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
