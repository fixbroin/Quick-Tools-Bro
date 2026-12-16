'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

interface ScrollToTopProps {
  threshold?: number; // Scroll offset threshold to show the button
}

export default function ScrollToTop({ threshold = 240 }: ScrollToTopProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent =
        scrollableHeight > 0
          ? Math.min(100, Math.max(0, Math.round((scrollTop / scrollableHeight) * 100)))
          : 0;

      setScrollPercent(percent);
      setIsVisible(scrollTop > threshold);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [threshold]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  // Circular SVG ring math
  const size = 52;
  const strokeWidth = 3.5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (scrollPercent / 100) * circumference;

  return (
    <div className="fixed right-5 bottom-20 md:right-6 md:bottom-6 z-40 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <button
        type="button"
        onClick={scrollToTop}
        aria-label={`Scroll to top (${scrollPercent}% scrolled)`}
        className="group relative flex h-[52px] w-[52px] items-center justify-center rounded-full bg-background/95 shadow-lg backdrop-blur-md transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        {/* Circular Scroll Progress Ring */}
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="absolute inset-0 -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-primary/15"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className="text-primary transition-[stroke-dashoffset] duration-150 ease-out"
          />
        </svg>

        {/* Up Arrow + Live Scroll Percentage Inside Button */}
        <span className="relative z-10 flex flex-col items-center justify-center leading-none">
          <ArrowUp className="h-3.5 w-3.5 text-primary transition-transform duration-200 group-hover:-translate-y-0.5" />
          <span className="mt-0.5 text-[10px] font-extrabold tabular-nums text-foreground">
            {scrollPercent}%
          </span>
        </span>

        {/* Hover Tooltip */}
        <span className="pointer-events-none absolute right-1/2 bottom-full mb-2 translate-x-1/2 whitespace-nowrap rounded border border-slate-800 bg-slate-950 px-2.5 py-1 text-[10px] font-bold tracking-wide text-slate-50 opacity-0 shadow-xl transition-opacity duration-200 group-hover:opacity-100">
          Back to Top • {scrollPercent}%
        </span>
      </button>
    </div>
  );
}
