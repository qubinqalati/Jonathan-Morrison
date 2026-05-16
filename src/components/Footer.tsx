import React from 'react';
import { Mail, ArrowUpRight } from 'lucide-react';
import { FaYoutube, FaTwitter, FaInstagram, FaGithub } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="relative pt-20 pb-12 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          {/* Brand Col */}
          <div className="md:col-span-2">
            <div className="text-3xl font-bold tracking-tight text-white mb-6 italic">
              JM<span className="text-accent">.</span>
            </div>
            <p className="text-text-secondary text-lg max-w-sm mb-8 font-light leading-relaxed">
              Pushing the boundaries of tech content through cinematic visual storytelling and meaningful product reviews.
            </p>
            <div className="flex gap-4">
              {[FaYoutube, FaTwitter, FaInstagram, FaGithub].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-12 h-12 glass rounded-full flex items-center justify-center text-white/60 hover:text-accent hover:border-accent/40 transition-all duration-300"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Col 1 */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Skills', 'Work', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-text-secondary hover:text-white transition-colors duration-300 flex items-center group gap-2">
                    {item}
                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Let's Connect</h4>
            <p className="text-text-secondary mb-4 font-light">
              Interested in collaborating or just want to say hi?
            </p>
            <a 
              href="mailto:hello@jonathanm.com" 
              className="text-white font-bold flex items-center gap-2 group hover:text-accent transition-colors underline decoration-accent/30 underline-offset-4"
            >
              <Mail size={18} />
              hello@jonathanm.com
            </a>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-white/40">
          <p>© 2026 Jonathan Morrison. <a href="https://www.houseofnqalati.co.za/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline transition-all">Website design by House Of Nqalati</a></p>
          <div className="flex gap-8">

            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
