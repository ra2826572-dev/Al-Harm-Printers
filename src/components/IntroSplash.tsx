import React from 'react';
import { LOGO_DARK_TRANSPARENT_SRC } from './PrintVisuals';

interface IntroSplashProps {
  phase: 'playing' | 'exiting' | 'done';
  onSkip: () => void;
}

export function IntroSplash({ phase, onSkip }: IntroSplashProps) {
  if (phase === 'done') return null;

  const isExiting = phase === 'exiting';

  return (
    <div
      onClick={onSkip}
      role="presentation"
      className={`fixed inset-0 z-[70] bg-[#051025] text-white flex flex-col items-center justify-center overflow-hidden select-none transition-transform duration-[560ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        isExiting ? '-translate-y-full pointer-events-none' : 'translate-y-0 cursor-pointer'
      }`}
    >
      {/* Subtle halftone dot texture & central golden aura */}
      <div className="absolute inset-0 hero-halftone opacity-55 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(245,184,26,0.16) 0%, rgba(5,16,37,0) 68%)',
        }}
        aria-hidden="true"
      />

      {/* Top CMYK edge accent bar */}
      <div className="absolute top-0 inset-x-0 h-1 grid grid-cols-4" aria-hidden="true">
        <span className="bg-[#00AEEF] intro-cmyk-bar" style={{ animationDelay: '0ms' }} />
        <span className="bg-[#EC008C] intro-cmyk-bar" style={{ animationDelay: '70ms' }} />
        <span className="bg-[#FFF200] intro-cmyk-bar" style={{ animationDelay: '140ms' }} />
        <span className="bg-[#F5B81A] intro-cmyk-bar" style={{ animationDelay: '210ms' }} />
      </div>

      {/* Center emblem & animation */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <div className="intro-logo-in">
          <img
            src={LOGO_DARK_TRANSPARENT_SRC}
            alt="Al Harm Printers"
            className="h-20 sm:h-24 w-auto object-contain drop-shadow-[0_12px_32px_rgba(0,0,0,0.55)]"
          />
        </div>

        {/* 4 CMYK dots */}
        <div className="flex items-center gap-2 mt-5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#00AEEF] intro-dot-pop" style={{ animationDelay: '160ms' }} />
          <span className="w-2.5 h-2.5 rounded-full bg-[#EC008C] intro-dot-pop" style={{ animationDelay: '240ms' }} />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFF200] intro-dot-pop" style={{ animationDelay: '320ms' }} />
          <span className="w-2.5 h-2.5 rounded-full bg-[#F5B81A] intro-dot-pop" style={{ animationDelay: '400ms' }} />
        </div>

        <p className="intro-tag-reveal font-display font-bold text-xs sm:text-sm uppercase tracking-[0.28em] text-[#F5B81A] mt-4">
          Print · Design · Deliver
        </p>

        {/* Sleek registration progress sweep */}
        <div className="w-48 sm:w-56 h-[3px] rounded-full bg-white/10 overflow-hidden mt-5">
          <div className="h-full w-full rounded-full bg-gradient-to-r from-[#00AEEF] via-[#EC008C] to-[#F5B81A] intro-progress-sweep" />
        </div>
      </div>

      {/* Subtle Skip cue */}
      <span className="absolute bottom-6 text-[11px] uppercase tracking-[0.18em] text-slate-400">
        Tap anywhere to continue
      </span>
    </div>
  );
}
