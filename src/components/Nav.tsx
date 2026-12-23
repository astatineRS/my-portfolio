'use client';

import { useEffect, useState } from 'react';
import { List, X } from '@phosphor-icons/react';
import { contact } from '@/content';
import { ScrollProgress } from './motion';

const links = [
  { href: '#syinq', label: 'SYINQ' },
  { href: '#freekey', label: 'Freekey' },
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#agents', label: 'Agents' },
  { href: '#record', label: 'Record' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-field/90 backdrop-blur-md">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-page items-center justify-between px-4 sm:px-6 lg:px-10">
        <a href="#top" className="display text-[22px] font-extrabold leading-none tracking-tight text-stock">
          RAUNAK<span className="text-lanyard">.</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-full px-3.5 py-2 text-[15px] font-medium text-mist transition-colors hover:text-stock">
                {l.label}
              </a>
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

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-field-deep px-4 pb-8 pt-4 lg:hidden">
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="display block py-2 text-[40px] font-extrabold leading-none text-stock"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={contact.booking} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">
            Book a call
          </a>
        </div>
      )}
      <ScrollProgress />
    </header>
  );
}
