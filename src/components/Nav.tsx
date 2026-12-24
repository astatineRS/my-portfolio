'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { List, X } from '@phosphor-icons/react';
import { contact, pages } from '@/content';
import { dur, ease } from '@/timing';
import { ScrollProgress } from './motion';

const links = [
  { href: pages.syinq.path, label: pages.syinq.label },
  { href: pages.work.path, label: pages.work.label },
  { href: '/#services', label: 'Services' },
  { href: pages.about.path, label: pages.about.label },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const active = usePathname();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    const wide = window.matchMedia('(min-width: 1024px)');
    const onWide = () => wide.matches && setOpen(false);
    wide.addEventListener('change', onWide);
    document.body.style.overflow = 'hidden';
    return () => {
      wide.removeEventListener('change', onWide);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-field/90 backdrop-blur-md">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-page items-center justify-between px-4 sm:px-6 lg:px-10">
        <Link href="/" className="display text-[22px] font-semibold leading-none tracking-tight text-stock py-2.5">
          RAUNAK<span className="text-lanyard">.</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={active === l.href ? 'page' : undefined}
                className={`relative block rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors duration-200 hover:text-stock ${active === l.href ? 'text-stock' : 'text-mist'}`}
              >
                {active === l.href && (
                  <motion.span
                    layoutId="nav-active"
                    aria-hidden="true"
                    transition={{ duration: reduce ? 0 : dur.base, ease }}
                    className="absolute inset-0 -z-[1] rounded-full bg-field-raise"
                  />
                )}
                {l.label}
              </Link>
            </li>
          ))}
          <li className="ml-2">
            <a href={contact.booking} target="_blank" rel="noopener noreferrer" className="btn-primary !py-2 text-[15px]">
              Book a call
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="-mr-2 rounded-full p-2 text-stock lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={26} /> : <List size={26} />}
        </button>
      </nav>

      <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0, y: reduce ? 0 : -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduce ? 0 : -8 }}
          transition={{ duration: dur.quick, ease }}
          className="border-t border-line bg-field-deep px-4 pb-8 pt-4 lg:hidden">
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="display block py-2 text-[40px] font-semibold leading-none text-stock"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={contact.booking} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">
            Book a call
          </a>
        </motion.div>
      )}
      </AnimatePresence>
      <ScrollProgress />
    </header>
  );
}
