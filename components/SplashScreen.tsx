
import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Stage 1: Initial dark glow
    const t1 = setTimeout(() => setStage(1), 500);
    // Stage 2: Logo Reveal
    const t2 = setTimeout(() => setStage(2), 1200);
    // Stage 3: Tagline & Final Shine
    const t3 = setTimeout(() => setStage(3), 2200);
    // Stage 4: Exit
    const t4 = setTimeout(() => {
      setStage(4);
      setTimeout(onComplete, 800);
    }, 4500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <div className={`fixed inset-0 z-[1000] flex items-center justify-center bg-slate-950 transition-opacity duration-1000 ${stage === 4 ? 'opacity-0' : 'opacity-100'}`}>
      {/* Cinematic Background Particles/Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_transparent_0%,_#020617_70%)]" />
      </div>

      <div className="relative z-10 text-center">
        {/* Animated Brand Name */}
        <div className="flex flex-col items-center">
          <div className={`overflow-hidden transition-all duration-1000 ${stage >= 1 ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
             <div className="flex items-center gap-3">
                <div className={`w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(249,115,22,0.4)] transition-transform duration-1000 ${stage >= 2 ? 'scale-100 rotate-0' : 'scale-0 -rotate-45'}`}>
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                   </svg>
                </div>
                <h1 className={`text-6xl md:text-7xl font-black tracking-tighter text-white transition-all duration-1000 ${stage >= 2 ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  <span className="text-orange-500">Nexus</span>Market
                </h1>
             </div>
          </div>
          
          {/* Subtext/Tagline */}
          <p className={`mt-4 text-slate-400 font-medium tracking-[0.3em] uppercase text-xs transition-all duration-1000 ${stage >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
            Intelligence in Every Choice
          </p>

          {/* Loading Indicator */}
          <div className="mt-12 w-48 h-[2px] bg-slate-800 rounded-full overflow-hidden relative">
            <div 
              className="absolute inset-y-0 left-0 bg-orange-500 shadow-[0_0_10px_#f97316] transition-all duration-[3500ms] ease-out"
              style={{ width: stage === 4 ? '100%' : '0%' }}
            />
          </div>
        </div>
      </div>

      {/* Lighting Flare Overlay */}
      <div className={`absolute inset-0 pointer-events-none bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 translate-x-[-100%] transition-transform duration-[2000ms] ${stage >= 2 ? 'translate-x-[200%]' : ''}`} />
    </div>
  );
};

export default SplashScreen;
