'use client';

import { useEffect, useState } from 'react';
import { mentors } from '@/content';
import LiquidDrag from './bits/LiquidDrag';

/* The Freekey characters. Drag, swipe or use the arrows to move between them. */
export default function MentorDrag() {
  // Canvas text needs the real font name, not a CSS variable.
  const [font, setFont] = useState('system-ui, sans-serif');
  useEffect(() => {
    const name = getComputedStyle(document.body).getPropertyValue('--font-display').trim();
    if (name) setFont(name);
  }, []);
  return (
    <div className="h-[300px] sm:h-[380px]">
      <LiquidDrag items={mentors} fontFamily={font} fontWeight={700} ariaLabel="Freekey mentor characters" className="rounded-[14px]" style={{ aspectRatio: 'auto' }} />
    </div>
  );
}
