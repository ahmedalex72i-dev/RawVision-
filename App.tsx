import React, { useEffect, useState, useRef } from 'react';
import { PROJECTS } from './constants.ts';
import ProjectCard from './components/ProjectCard.tsx';
import ContactSection from './components/ContactSection.tsx';
import Logo from './components/Logo.tsx';
import { 
  Camera, 
  Video, 
  Monitor, 
  Lightbulb, 
  MousePointer2, 
  Sparkles, 
  ChevronDown, 
  Instagram, 
  Facebook, 
  MessageCircle, 
  Phone,
  ArrowRight
} from 'lucide-react';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [projectsVisible, setProjectsVisible] = useState(false);
  const projectsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setProjectsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (projectsRef.current) {
      observer.observe(projectsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const facebookUrl = "https://www.facebook.com/share/1CHUP8zHjM/";
  const instagramUrl = "https://www.instagram.com/rawvision.exe?igsh=Z3J4NnBmcmttZGll";
  const contactPhone = "01060932788";

  return (
    <div className="min-h-screen selection:bg-purple-500/30 bg-[#02040a] text-slate-200 scroll-smooth" dir="ltr">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'glass py-4 border-b border-white/10 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center">
            <h1 className="text-2xl font-black tracking-tighter uppercase italic">
              Raw<span className="text-purple-500">Vision</span>
            </h1>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-wider text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Home</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            <a 
              href="#contact" 
              className="px-6 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-slate-200 transition-all font-black shadow-lg active:scale-95"
            >
              Start Project
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-40 pb-20 overflow-hidden min-h-[95vh] flex items-center">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-[-1]">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20" />
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-600/5 rounded-full blur-[180px] animate-pulse" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[150px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(138,108,255,0.03)_0%,_transparent_70%)]" />
        </div>

        <div className="container mx-auto px-6 text-center">
          {/* THE MAIN LOGO */}
          <div className="flex justify-center mb-8">
            <div className="hover:scale-105 transition-transform duration-700">
              <Logo size="lg" />
            </div>
          </div>

          {/* Definition Sentence */}
          <div className="mb-12">
            <p className="text-xl md:text-3xl font-bold text-white tracking-wide mb-4 uppercase">
              Websites • Creative Ideas • Paid Ads • Photography & Montage
            </p>
            <div className="h-0.5 w-32 bg-gradient-to-r from-transparent via-purple-500 to-transparent mx-auto opacity-50" />
          </div>
          
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass border border-white/10 text-slate-300 text-xs sm:text-sm font-bold mb-10 animate-bounce tracking-wide">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span>Digital Creativity Without Limits</span>
          </div>
          
          <h2 className="text-5xl md:text-8xl font-black mb-10 leading-none tracking-tighter uppercase">
            We Are <span className="gradient-text">RawVision</span><br />
            <span className="text-white/90">Beyond the Ordinary</span>
          </h2>

          {/* Hero Buttons */}
          <div className="flex flex-wrap justify-center gap-6 mb-16">
            <a 
              href="#projects" 
              className="px-10 py-5 rounded-2xl bg-indigo-600 text-white font-black uppercase tracking-widest text-sm hover:bg-indigo-700 transition-all shadow-[0_20px_40px_rgba(79,70,229,0.3)] hover:-translate-y-1 active:scale-95 flex items-center gap-3 group"
            >
              Explore Our Work
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-5 rounded-2xl glass border border-white/10 text-white font-black uppercase tracking-widest text-sm hover:bg-white/10 transition-all hover:-translate-y-1 active:scale-95 flex items-center gap-3"
            >
              <Instagram className="w-5 h-5 text-pink-500" />
              Follow on Instagram
            </a>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 text-slate-400 text-sm font-bold uppercase tracking-widest mb-16 opacity-60">
            <span className="flex items-center gap-2 px-5 py-2.5 bg-slate-900/40 backdrop-blur-md rounded-2xl border border-white/5">
              <Monitor className="w-4 h-4 text-indigo-400" />
              Websites
            </span>
            <span className="flex items-center gap-2 px-5 py-2.5 bg-slate-900/40 backdrop-blur-md rounded-2xl border border-white/5">
              <Lightbulb className="w-4 h-4 text-yellow-400" />
              Ideas
            </span>
            <span className="flex items-center gap-2 px-5 py-2.5 bg-slate-900/40 backdrop-blur-md rounded-2xl border border-white/5">
              <MousePointer2 className="w-4 h-4 text-green-400" />
              Ads
            </span>
            <span className="flex items-center gap-2 px-5 py-2.5 bg-slate-900/40 backdrop-blur-md rounded-2xl border border-white/5">
              <Camera className="w-4 h-4 text-pink-400" />
              Photo
            </span>
            <span className="flex items-center gap-2 px-5 py-2.5 bg-slate-900/40 backdrop-blur-md rounded-2xl border border-white/5">
              <Video className="w-4 h-4 text-red-400" />
              Montage
            </span>
          </div>

          <a 
            href="#projects" 
            className="inline-flex flex-col items-center gap-3 text-slate-500 hover:text-white transition-colors group"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-black opacity-60 group-hover:opacity-100">Scroll Down</span>
            <ChevronDown className="w-6 h-6 animate-bounce" />
          </a>
        </div>
      </header>

      {/* Projects Grid */}
      <main id="projects" ref={projectsRef} className="container mx-auto px-6 py-24 relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Project <span className="text-indigo-500">Showcase</span></h2>
            <p className="text-slate-400 text-lg md:text-xl leading-relaxed">
              Where bold concepts meet technical excellence. Delivering high-impact visual stories for ambitious brands.
            </p>
          </div>
          <div className="flex gap-3">
            <div className="h-2 w-24 bg-purple-500 rounded-full shadow-[0_0_20px_rgba(168,85,247,0.6)]" />
            <div className="h-2 w-16 bg-slate-800 rounded-full" />
            <div className="h-2 w-10 bg-slate-800 rounded-full" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {PROJECTS.map((project, index) => (
            <div 
              key={project.id} 
              className={projectsVisible ? "animate-fade-in-up" : "opacity-0"} 
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </main>

      {/* Interactive Contact Section */}
      <ContactSection />

      {/* Footer */}
      <footer className="bg-[#02040a] border-t border-white/5 pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
            <div className="flex flex-col gap-8">
              <div className="flex items-center justify-start">
                <h3 className="text-3xl font-black italic uppercase">
                  Raw<span className="text-purple-500">Vision</span>
                </h3>
              </div>
              <p className="text-slate-400 leading-relaxed text-lg">
                Crafting premium digital experiences. We blend cinematic art with modern technology to elevate your brand presence.
              </p>
            </div>
            
            <div className="flex flex-col gap-8 md:items-end">
              <h4 className="text-sm font-black text-white uppercase tracking-[0.2em] opacity-60">Social Media</h4>
              <div className="flex gap-5">
                <a 
                  href={instagramUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-14 h-14 rounded-2xl glass border border-white/10 flex items-center justify-center hover:bg-gradient-to-tr from-purple-600 to-pink-600 transition-all group shadow-lg hover:-translate-y-1 active:scale-90"
                >
                  <Instagram className="w-7 h-7 group-hover:scale-110 group-hover:animate-wiggle transition-transform" />
                </a>
                <a 
                  href={facebookUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-14 h-14 rounded-2xl glass border border-white/10 flex items-center justify-center hover:bg-blue-600 transition-all group shadow-lg hover:-translate-y-1 active:scale-90"
                >
                  <Facebook className="w-7 h-7 group-hover:scale-110 group-hover:animate-wiggle transition-transform" />
                </a>
              </div>
              <p className="text-slate-400 text-lg">Available for collaborations worldwide.</p>
              <a 
                href={`tel:${contactPhone}`}
                className="inline-block text-center bg-indigo-600 hover:bg-indigo-700 text-white font-black py-4 px-10 rounded-2xl transition-all shadow-2xl shadow-indigo-500/40 active:scale-95 border border-indigo-400/20 uppercase tracking-widest text-sm"
              >
                Let's Talk Business
              </a>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-600 text-sm font-bold uppercase tracking-widest">
            <p>© {new Date().getFullYear()} RAWVISION EXE. All Rights Reserved.</p>
            <p>Designed by Creators</p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fade-in-up {
          from { 
            opacity: 0; 
            transform: translateY(40px) scale(0.95);
            filter: blur(10px);
          }
          to { 
            opacity: 1; 
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 1s cubic-bezier(0.25, 1, 0.5, 1) both;
        }
        @keyframes wiggle {
          0%, 100% { transform: scale(1.1) rotate(0deg); }
          25% { transform: scale(1.1) rotate(-8deg); }
          75% { transform: scale(1.1) rotate(8deg); }
        }
        .group-hover\\:animate-wiggle {
          animation: wiggle 0.4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default App;