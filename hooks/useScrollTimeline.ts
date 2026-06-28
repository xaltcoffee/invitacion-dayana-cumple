'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollTimeline(elementId: string, onUpdate: (progress: number) => void) {
  useEffect(() => {
    const trigger = document.getElementById(elementId);
    if (!trigger) return;

    const tl = gsap.to({}, {
      scrollTrigger: {
        trigger,
        start: 'top center',
        end: 'bottom center',
        scrub: true,
        onUpdate: (self) => onUpdate(self.progress),
      },
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [elementId, onUpdate]);
}
