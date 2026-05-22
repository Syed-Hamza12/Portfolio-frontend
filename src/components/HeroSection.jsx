import React, { useEffect, useState } from 'react';
import { api } from '../api/client';
import { Download, TerminalSquare } from 'lucide-react';

export default function HeroSection() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api.getProfile().then(res => setProfile(res.data)).catch(console.error);
  }, []);

  const handleDownloadResume = async () => {
    try {
      const response = await api.getResume();
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'resume.pdf');
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Resume download failed:', error);
    }
  };

  if (!profile) return <div className="h-96 flex items-center justify-center animate-pulse text-blue-500 text-lg font-mono">Loading Profile...</div>;

  return (
    <section className="relative pt-32 pb-16 px-4 max-w-7xl mx-auto w-full flex flex-col-reverse md:flex-row items-center gap-12 animate-slide-up">
      {/* Injecting Clean CSS Animation for the Circuit Traces */}
      <style>{`
        @keyframes circuitDraw {
          0% {
            stroke-dashoffset: 160;
            opacity: 0;
          }
          15% {
            opacity: 0.8;
          }
          50% {
            stroke-dashoffset: 0;
            opacity: 1;
            filter: drop-shadow(0 0 8px rgba(59, 130, 246, 0.7));
          }
          75% {
            opacity: 0.8;
          }
          90%, 100% {
            stroke-dashoffset: 0;
            opacity: 0;
          }
        }
        .circuit-line {
          stroke-dasharray: 160;
          stroke-dashoffset: 160;
          animation: circuitDraw 6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
      `}</style>

      {/* Abstract background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] -z-10"></div>
      
      <div className="flex-1 text-center md:text-left space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-mono mb-4">
          <TerminalSquare size={16} /> SYSTEM_ONLINE
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
          {profile.name}
        </h1>
        <h2 className="text-2xl md:text-3xl text-blue-400 font-medium font-mono">
          &gt; {profile.title}_
        </h2>
        <p className="text-lg text-gray-400 max-w-2xl leading-relaxed">
          {profile.tagline}
        </p>
        
        <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <button onClick={handleDownloadResume} className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-dark px-6 py-3 rounded-lg font-semibold transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]">
            <Download size={20} />
            Download Resume
          </button>
        </div>
      </div>

      <div className="flex-1 flex justify-center md:justify-end relative">
        
        {/* Profile Image Parent Container (Serving as the absolute baseline center anchor) */}
        <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-dark border border-white/10 p-2 relative z-10">
          
          {/* --- PERFECTLY ANCHORED 360° SPREAD CIRCUIT UNDERLAY --- */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160%] h-[160%] pointer-events-none -z-10">
            <svg className="w-full h-full" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
              
              {/* Origin base calculation paths shoot symmetrically from the center (150, 150) */}
              
              {/* 1. TOP-CENTER TRACE */}
              <path d="M 150 100 L 150 35 L 125 15" stroke="#3b82f6" strokeWidth="1.2" strokeLinecap="round" className="circuit-line" style={{ animationDelay: '0s' }} />
              <circle cx="125" cy="15" r="2.5" fill="#3b82f6" className="circuit-line" style={{ animationDelay: '0s' }} />
              
              {/* 2. TOP-RIGHT TRACE */}
              <path d="M 185 115 L 235 65 L 270 65" stroke="#3b82f6" strokeWidth="1.2" strokeLinecap="round" className="circuit-line" style={{ animationDelay: '0.6s' }} />
              <circle cx="270" cy="65" r="2.5" fill="#3b82f6" className="circuit-line" style={{ animationDelay: '0.6s' }} />
              
              {/* 3. RIGHT-CENTER TRACE */}
              <path d="M 200 150 L 260 150 L 285 170" stroke="#3b82f6" strokeWidth="1.2" strokeLinecap="round" className="circuit-line" style={{ animationDelay: '1.2s' }} />
              <circle cx="285" cy="170" r="2.5" fill="#3b82f6" className="circuit-line" style={{ animationDelay: '1.2s' }} />
              
              {/* 4. BOTTOM-RIGHT TRACE */}
              <path d="M 185 185 L 235 235 L 235 270" stroke="#3b82f6" strokeWidth="1.2" strokeLinecap="round" className="circuit-line" style={{ animationDelay: '1.8s' }} />
              <circle cx="235" cy="270" r="2.5" fill="#3b82f6" className="circuit-line" style={{ animationDelay: '1.8s' }} />
              
              {/* 5. BOTTOM-CENTER TRACE */}
              <path d="M 150 200 L 150 260 L 175 280" stroke="#3b82f6" strokeWidth="1.2" strokeLinecap="round" className="circuit-line" style={{ animationDelay: '2.4s' }} />
              <circle cx="175" cy="280" r="2.5" fill="#3b82f6" className="circuit-line" style={{ animationDelay: '2.4s' }} />

              {/* 6. BOTTOM-LEFT TRACE */}
              <path d="M 115 185 L 65 235 L 20 235" stroke="#3b82f6" strokeWidth="1.2" strokeLinecap="round" className="circuit-line" style={{ animationDelay: '3.0s' }} />
              <circle cx="20" cy="235" r="2.5" fill="#3b82f6" className="circuit-line" style={{ animationDelay: '3.0s' }} />
              
              {/* 7. LEFT-CENTER TRACE */}
              <path d="M 100 150 L 40 150 L 15 125" stroke="#3b82f6" strokeWidth="1.2" strokeLinecap="round" className="circuit-line" style={{ animationDelay: '3.6s' }} />
              <circle cx="15" cy="125" r="2.5" fill="#3b82f6" className="circuit-line" style={{ animationDelay: '3.6s' }} />
              
              {/* 8. TOP-LEFT TRACE */}
              <path d="M 115 115 L 65 65 L 65 25" stroke="#3b82f6" strokeWidth="1.2" strokeLinecap="round" className="circuit-line" style={{ animationDelay: '4.2s' }} />
              <circle cx="65" cy="25" r="2.5" fill="#3b82f6" className="circuit-line" style={{ animationDelay: '4.2s' }} />

            </svg>
          </div>
          {/* --- END OF CIRCUIT ANIMATION --- */}

          {/* Dashed outer spin frame */}
          <div className="absolute inset-0 rounded-full border-2 border-blue-500/30 border-dashed animate-[spin_20s_linear_infinite]"></div>
          
          {profile.profile_image ? (
            <img src={profile.profile_image} alt={profile.name} className="w-full h-full object-cover rounded-full hover:grayscale-0 transition-all duration-500" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-900 to-black rounded-full flex items-center justify-center text-blue-500 text-6xl font-bold font-mono">
              AI
            </div>
          )}
        </div>

      </div>
    </section>
  );
}