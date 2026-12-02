'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { useLoop } from './useLoop';

/* The same SYINQ ride card, toggling between its wireframe and the shipped UI. */
export default function WireToUi() {
  const { ref, tick, reduce } = useLoop<HTMLDivElement>(2800);
  const ui = reduce || tick % 2 === 1;

  return (
    <div ref={ref} className="flex h-[340px] flex-col items-center justify-center">
      <div className="relative w-full max-w-[300px]">
        <AnimatePresence mode="wait" initial={false}>
          {ui ? (
            <motion.div
              key="ui"
              initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
              transition={{ duration: 0.5 }}
              className="rounded-[18px] bg-white p-4 text-[#0b1b3a] shadow-[0_24px_40px_-24px_rgba(0,0,0,0.8)]"
            >
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-semibold text-[#5b6b85]">Tomorrow&apos;s rides</p>
                <span className="rounded-full bg-[#e8f0ff] px-2 py-0.5 text-[11px] font-semibold text-[#1d5cff]">Sat, Mar 2</span>
              </div>
              <div className="mt-3 rounded-[12px] border border-[#e3e9f3] p-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-9 w-9 overflow-hidden rounded-full">
                    <Image src="/raunak.jpg" alt="" fill sizes="36px" className="object-cover object-[50%_25%]" />
                  </div>
                  <div>
                    <p className="text-[15px] font-bold">8:30 AM</p>
                    <p className="text-[12px] text-[#5b6b85]">Home to Bennett University</p>
                  </div>
                </div>
                <div className="mt-3 flex gap-2 text-[11px] font-semibold">
                  <span className="rounded-full bg-[#f2f5fa] px-2 py-1">Host</span>
                  <span className="rounded-full bg-[#f2f5fa] px-2 py-1">3 seats</span>
                  <span className="rounded-full bg-[#e6f8ee] px-2 py-1 text-[#118a4e]">Matching on</span>
                </div>
              </div>
              <div className="mt-3 rounded-full bg-[#1d5cff] py-2.5 text-center text-[13px] font-bold text-white">Find a pool</div>
            </motion.div>
          ) : (
            <motion.div
              key="wire"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="rounded-[18px] p-4 shadow-[inset_0_0_0_1.5px_rgba(228,233,227,0.35)]"
              style={{ backgroundImage: 'linear-gradient(rgba(228,233,227,0.04) 1px, transparent 1px)', backgroundSize: '100% 12px' }}
            >
              <div className="flex justify-between">
                <span className="h-3 w-24 rounded bg-stock/25" />
                <span className="h-3 w-14 rounded-full bg-stock/25" />
              </div>
              <div className="mt-3 rounded-[12px] p-3 shadow-[inset_0_0_0_1.5px_rgba(228,233,227,0.25)]">
                <div className="flex items-center gap-3">
                  <span className="h-9 w-9 rounded-full border-[1.5px] border-dashed border-stock/40" />
                  <div className="space-y-1.5">
                    <span className="block h-3.5 w-16 rounded bg-stock/35" />
                    <span className="block h-2.5 w-32 rounded bg-stock/20" />
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  <span className="h-5 w-12 rounded-full bg-stock/20" />
                  <span className="h-5 w-14 rounded-full bg-stock/20" />
                  <span className="h-5 w-20 rounded-full bg-stock/20" />
                </div>
              </div>
              <div className="mt-3 h-9 rounded-full border-[1.5px] border-dashed border-stock/40" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <p className="data mt-5 text-[12px] text-mist">{ui ? 'Shipped UI' : 'Wireframe'}</p>
    </div>
  );
}
