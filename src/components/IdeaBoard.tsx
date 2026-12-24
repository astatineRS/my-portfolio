'use client';

import { useRef, useState } from 'react';
import { Eraser } from '@phosphor-icons/react';
import type { Board } from '@/dots/board';
import Dots from '@/dots/Dots';

/* A board the visitor can draw on. */
export default function IdeaBoard() {
  const board = useRef<Board | null>(null);
  const params = useRef({ quiet: false });
  const [drawn, setDrawn] = useState(false);
  return (
    <div className="relative overflow-hidden rounded-[14px] bg-[#0f1413]">
      <div className="h-[300px] md:h-[400px]">
        <Dots
          scene="invite"
          cols={72}
          colsSmall={60}
          paint
          params={params.current}
          label="A dot board you can draw on with a mouse or finger"
          onReady={(b) => (board.current = b)}
          onPaint={() => {
            params.current.quiet = true;
            setDrawn(true);
          }}
        />
      </div>
      {drawn && (
        <button
          type="button"
          onClick={() => {
            params.current.quiet = false;
            board.current?.wipe();
            setDrawn(false);
          }}
          className="btn-primary absolute bottom-4 right-4 !py-2.5 text-[14px]"
        >
          <Eraser size={17} aria-hidden="true" /> Clear
        </button>
      )}
    </div>
  );
}
