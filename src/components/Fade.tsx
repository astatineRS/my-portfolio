/// <reference types="gsap" />
'use client';

import { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FadeContent, { type FadeContentProps } from './bits/FadeContent';

let users = 0;
let watch: ResizeObserver | null = null;

/* Images sharpen into view on scroll. `effect="mist"` is richer but heavy, so keep it to a few images a page. */
export default function Fade(props: FadeContentProps) {
  // Content above can change height after load, so keep the scroll positions fresh.
  useEffect(() => {
    if (!users++) {
      let t = 0;
      watch = new ResizeObserver(() => {
        window.clearTimeout(t);
        t = window.setTimeout(() => ScrollTrigger.refresh(true), 150);
      });
      watch.observe(document.body);
    }
    return () => {
      if (!--users) watch?.disconnect();
    };
  }, []);

  // The tiny starting opacity keeps the image reachable by keyboard and screen readers.
  return <FadeContent effect="focus" duration={1.2} ease="power2.out" threshold={0.1} initialOpacity={0.001} {...props} />;
}
