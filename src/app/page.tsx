import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Tools from '@/components/Tools';
import Experience from '@/components/Experience';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative bg-background min-h-screen text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      
      {/* Container for subsequent sections */}
      <div className="relative z-10 space-y-32 pb-32">
        <About />
        <Skills />
        <Tools />
        <Experience />
      </div>
      
      <Footer />
      
      {/* Overall Page Glows (Fixed) */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px]" />
      </div>
    </main>
  );
}
