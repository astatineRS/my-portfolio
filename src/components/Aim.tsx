'use client';

import { useEffect, useRef, useState } from 'react';
import Crosshair from './bits/Crosshair';

/* A crosshair that locks on to and measures what is under a mouse. Touch screens skip it. */
export default function Aim({ children, target, className = '' }: { children: React.ReactNode; target?: string; className?: string }) {
  const area = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState(false);
  useEffect(() => setMouse(window.matchMedia('(hover: hover) and (pointer: fine)').matches), []);
  return (
    <div ref={area} className={`relative isolate ${className}`}>
      {children}
      {mouse && <Crosshair containerRef={area} color="#f1f4ee" fade={0.7} gap={14} targetSelector={target} style={{ zIndex: 5 }} />}
    </div>
  );
}
